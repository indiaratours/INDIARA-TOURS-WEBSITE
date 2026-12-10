/**
 * Vercel Serverless Function: send-email
 * Endpoint: /api/send-email
 *
 * Sends transactional notifications via Resend API:
 * 1. Admin notification email (to EMAIL_TO)
 * 2. User confirmation email (to validated user email, localized ES/EN/DE/FR)
 *
 * Both emails are dispatched independently via Promise.allSettled so one failure
 * never blocks the other. Uses RESEND_API_KEY, EMAIL_TO, EMAIL_FROM.
 */
import {
  buildAdminNotificationEmail,
  buildUserConfirmationEmail,
  isValidEmail,
  sanitizeBodyText,
  sanitizeHeaderValue,
  validateAndNormalizeSubmission
} from './_lib/emailTemplates.js';

const RESEND_API_URL = 'https://api.resend.com/emails';
const DEDUP_TTL_MS = 5 * 60 * 1000;
const DEDUP_MAX_ENTRIES = 500;
const recentSubmissions = new Map();

/**
 * Prune expired entries and enforce bounded map size for warm serverless instances.
 */
function getCachedSubmission(submissionId) {
  if (!submissionId) return null;
  const entry = recentSubmissions.get(submissionId);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > DEDUP_TTL_MS) {
    recentSubmissions.delete(submissionId);
    return null;
  }
  return entry.response;
}

function cacheSubmission(submissionId, response) {
  if (!submissionId) return;
  const now = Date.now();
  if (recentSubmissions.size >= DEDUP_MAX_ENTRIES) {
    for (const [key, val] of recentSubmissions.entries()) {
      if (now - val.timestamp > DEDUP_TTL_MS) {
        recentSubmissions.delete(key);
      }
    }
    if (recentSubmissions.size >= DEDUP_MAX_ENTRIES) {
      const oldestKey = recentSubmissions.keys().next().value;
      if (oldestKey) recentSubmissions.delete(oldestKey);
    }
  }
  recentSubmissions.set(submissionId, { timestamp: now, response });
}

/**
 * Send a single email via Resend REST API and verify provider acceptance.
 */
async function sendViaResend({ apiKey, from, to, subject, html, text, replyTo, idempotencyKey }) {
  const payload = {
    from,
    to: [to],
    subject: sanitizeHeaderValue(subject, 200),
    text
  };

  if (html) {
    payload.html = html;
  }
  if (replyTo && isValidEmail(replyTo)) {
    payload.reply_to = sanitizeHeaderValue(replyTo, 254);
  }

  const headers = {
    'Authorization': `Bearer ${apiKey}`,
    'Content-Type': 'application/json'
  };
  if (idempotencyKey) {
    headers['Idempotency-Key'] = sanitizeHeaderValue(idempotencyKey, 128);
  }

  const response = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data?.id) {
    const providerCode = response.status;
    throw new Error(`Resend rejected email (status ${providerCode})`);
  }

  return { sent: true, id: data.id };
}

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 1. Enforce POST method only
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({
      success: false,
      error: 'Method not allowed. Use POST.'
    });
  }

  try {
    const body = req.body || {};
    const { honeypot, submissionId } = body;

    // 2. Anti-spam honeypot check (discard silently if filled)
    if (honeypot && String(honeypot).trim().length > 0) {
      return res.status(200).json({
        success: true,
        message: 'Notification acknowledged.'
      });
    }

    // 3. Deduplicate repeated identical submissionId requests
    const cleanSubmissionId = typeof submissionId === 'string'
      ? sanitizeHeaderValue(submissionId, 100)
      : '';

    if (cleanSubmissionId) {
      const cached = getCachedSubmission(cleanSubmissionId);
      if (cached) {
        return res.status(cached.status).json({
          ...cached.body,
          deduplicated: true
        });
      }
    }

    // 4. Secure environment variables check
    const apiKey = process.env.RESEND_API_KEY || process.env.VITE_RESEND_API_KEY;
    const emailTo = process.env.EMAIL_TO || process.env.VITE_EMAIL_TO;
    const emailFrom = process.env.EMAIL_FROM || process.env.VITE_EMAIL_FROM;

    if (!apiKey || !emailTo || !emailFrom) {
      return res.status(503).json({
        success: false,
        error: 'Email service is not configured on this server.'
      });
    }

    // 5. Handle structured dual-email form submissions
    if (body.formType) {
      const validation = validateAndNormalizeSubmission(body);
      if (!validation.valid) {
        return res.status(400).json({
          success: false,
          error: validation.error
        });
      }

      const normalized = validation.normalized;
      const adminEmailContent = buildAdminNotificationEmail(normalized);
      const userEmailContent = buildUserConfirmationEmail(normalized);
      const userRecipient = normalized.data.email;

      // Attempt both emails independently in parallel
      const [adminOutcome, userOutcome] = await Promise.allSettled([
        sendViaResend({
          apiKey,
          from: emailFrom,
          to: emailTo,
          subject: adminEmailContent.subject,
          html: adminEmailContent.html,
          text: adminEmailContent.text,
          replyTo: adminEmailContent.replyTo,
          idempotencyKey: cleanSubmissionId ? `${cleanSubmissionId}:admin` : undefined
        }),
        sendViaResend({
          apiKey,
          from: emailFrom,
          to: userRecipient,
          subject: userEmailContent.subject,
          html: userEmailContent.html,
          text: userEmailContent.text,
          idempotencyKey: cleanSubmissionId ? `${cleanSubmissionId}:user` : undefined
        })
      ]);

      const adminSent = adminOutcome.status === 'fulfilled' && adminOutcome.value?.sent === true;
      const userSent = userOutcome.status === 'fulfilled' && userOutcome.value?.sent === true;

      if (!adminSent) {
        console.error(
          `[send-email] Admin notification failed for ${normalized.formType}:`,
          adminOutcome.status === 'rejected' ? adminOutcome.reason?.message : 'Unknown error'
        );
      }
      if (!userSent) {
        console.error(
          `[send-email] User confirmation failed for ${normalized.formType}:`,
          userOutcome.status === 'rejected' ? userOutcome.reason?.message : 'Unknown error'
        );
      }

      const adminEmail = adminSent
        ? { sent: true, id: adminOutcome.value.id }
        : { sent: false };
      const userEmail = userSent
        ? { sent: true, id: userOutcome.value.id }
        : { sent: false };

      const partialFailure = adminSent !== userSent;
      const statusCode = adminSent ? 200 : 502;
      const responseBody = {
        success: adminSent,
        partialFailure,
        adminEmail,
        userEmail,
        message: adminSent
          ? 'Inquiry processed.'
          : 'Unable to deliver admin notification email.'
      };

      if (cleanSubmissionId && adminSent) {
        cacheSubmission(cleanSubmissionId, { status: statusCode, body: responseBody });
      }

      return res.status(statusCode).json(responseBody);
    }

    // 6. Legacy fallback for direct { subject, text, replyTo } calls
    const { subject, text, replyTo } = body;

    if (!subject || typeof subject !== 'string' || subject.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Subject is required.'
      });
    }

    if (subject.trim().length > 200) {
      return res.status(400).json({
        success: false,
        error: 'Subject must not exceed 200 characters.'
      });
    }

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Email text body is required.'
      });
    }

    if (text.trim().length > 10000) {
      return res.status(400).json({
        success: false,
        error: 'Email text body exceeds 10,000 characters.'
      });
    }

    let validatedReplyTo;
    if (replyTo !== undefined && replyTo !== null && String(replyTo).trim().length > 0) {
      if (typeof replyTo !== 'string' || !isValidEmail(replyTo)) {
        return res.status(400).json({
          success: false,
          error: 'replyTo must be a valid email address.'
        });
      }
      validatedReplyTo = sanitizeHeaderValue(replyTo, 254);
    }

    const result = await sendViaResend({
      apiKey,
      from: emailFrom,
      to: emailTo,
      subject: sanitizeHeaderValue(subject, 200),
      text: sanitizeBodyText(text, 10000),
      replyTo: validatedReplyTo,
      idempotencyKey: cleanSubmissionId ? `${cleanSubmissionId}:legacy` : undefined
    });

    return res.status(200).json({
      success: true,
      message: 'Email sent successfully.',
      id: result.id
    });
  } catch (err) {
    console.error('[send-email] Internal error:', err?.message || 'Unexpected error');
    return res.status(500).json({
      success: false,
      error: 'Internal email server error.'
    });
  }
}
