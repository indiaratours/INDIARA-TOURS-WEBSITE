/**
 * Server-side Email Templates, Validation & Sanitization for Indiara Tours.
 * Kept strictly in api/_lib/ so no template or email logic runs in the browser bundle.
 */

const BRAND_NAME = 'Indiara Tours';
const BRAND_UPPER = 'INDIARA TOURS';
const BRAND_DOMAIN = 'https://www.indiaratours.com';
const PUBLIC_CONTACT_EMAIL = 'indiaratours@gmail.com';
const PUBLIC_WHATSAPP = '+91 9630382854';
const BRAND_LOCATION = 'Khajuraho, Madhya Pradesh, India';

const SUPPORTED_LANGUAGES = ['es', 'en', 'de', 'fr'];

const LANGUAGE_LABELS = {
  es: 'Español (es)',
  en: 'English (en)',
  de: 'Deutsch (de)',
  fr: 'Français (fr)'
};

const EMAIL_REGEX = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/;

/**
 * Strip CR, LF, and control characters to prevent email header injection.
 */
export function sanitizeHeaderValue(value, maxLength = 200) {
  if (value === undefined || value === null) return '';
  return String(value)
    // eslint-disable-next-line no-control-regex
    .replace(/[\r\n\x00-\x1F\x7F]+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalize multi-line text while removing dangerous control characters (preserving \n).
 */
export function sanitizeBodyText(value, maxLength = 10000) {
  if (value === undefined || value === null) return '';
  return String(value)
    // eslint-disable-next-line no-control-regex
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim()
    .slice(0, maxLength);
}

/**
 * Escape HTML special characters for safe HTML email rendering.
 */
export function escapeHtml(str) {
  if (str === undefined || str === null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Validate an email address strictly (no header injection, no whitespace, valid structure).
 */
export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  // eslint-disable-next-line no-control-regex
  if (/[\r\n\x00-\x1F\x7F\s]/.test(trimmed)) return false;
  return EMAIL_REGEX.test(trimmed);
}

/**
 * Normalize website language code to one of: es, en, de, fr.
 */
export function normalizeLanguage(lang) {
  if (typeof lang !== 'string') return 'es';
  const base = lang.trim().toLowerCase().split(/[-_]/)[0];
  return SUPPORTED_LANGUAGES.includes(base) ? base : 'es';
}

/**
 * Validate and normalize structured form submissions for Contact and Tour Inquiry forms.
 */
export function validateAndNormalizeSubmission(payload) {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, error: 'Invalid request payload.' };
  }

  const { formType, language, data } = payload;

  if (formType !== 'contact' && formType !== 'tour-inquiry') {
    return { valid: false, error: 'Unsupported form type.' };
  }

  if (!data || typeof data !== 'object') {
    return { valid: false, error: 'Form data is required.' };
  }

  const normalizedLang = normalizeLanguage(language);
  const now = new Date();
  const submittedAtUtc = `${now.toISOString().replace('T', ' ').slice(0, 19)} UTC`;

  if (formType === 'contact') {
    const name = sanitizeHeaderValue(data.name, 150);
    const email = sanitizeHeaderValue(data.email, 254);
    const phone = sanitizeHeaderValue(data.phone, 50);
    const subject = sanitizeHeaderValue(data.subject, 200);
    const message = sanitizeBodyText(data.message, 10000);

    if (!name || name.length < 2) {
      return { valid: false, error: 'A valid name is required.' };
    }
    if (!isValidEmail(email)) {
      return { valid: false, error: 'A valid email address is required.' };
    }
    if (!message || message.length < 2) {
      return { valid: false, error: 'Message content is required.' };
    }

    return {
      valid: true,
      normalized: {
        formType,
        language: normalizedLang,
        submittedAt: submittedAtUtc,
        data: { name, email, phone, subject, message }
      }
    };
  }

  // Tour Inquiry Form
  const fullName = sanitizeHeaderValue(data.fullName || data.name, 150);
  const email = sanitizeHeaderValue(data.email, 254);
  const phone = sanitizeHeaderValue(data.phone, 50);
  const nationality = sanitizeHeaderValue(data.nationality, 100);
  const tourTitle = sanitizeHeaderValue(data.tourTitle, 250);
  const tourSlug = sanitizeHeaderValue(data.tourSlug, 200).replace(/[^a-zA-Z0-9-_/]/g, '');
  const travelDate = sanitizeHeaderValue(data.travelDate, 50);
  const travellers = sanitizeHeaderValue(data.travellers, 20);
  const message = sanitizeBodyText(data.message, 10000);

  if (!fullName || fullName.length < 2) {
    return { valid: false, error: 'A valid full name is required.' };
  }
  if (!isValidEmail(email)) {
    return { valid: false, error: 'A valid email address is required.' };
  }
  if (!phone) {
    return { valid: false, error: 'Phone number is required.' };
  }
  if (!nationality) {
    return { valid: false, error: 'Nationality is required.' };
  }
  if (!tourTitle) {
    return { valid: false, error: 'Tour name is required.' };
  }

  return {
    valid: true,
    normalized: {
      formType,
      language: normalizedLang,
      submittedAt: submittedAtUtc,
      data: {
        fullName,
        email,
        phone,
        nationality,
        tourTitle,
        tourSlug,
        travelDate,
        travellers,
        message
      }
    }
  };
}

/**
 * Localized copy for User Confirmation Emails (ES, EN, DE, FR).
 */
const USER_CONFIRMATION_COPY = {
  es: {
    contactSubject: `Hemos recibido tu consulta — ${BRAND_NAME}`,
    tourSubject: `Hemos recibido tu solicitud de viaje — ${BRAND_NAME}`,
    eyebrow: 'CONFIRMACIÓN DE RECEPCIÓN',
    greeting: (name) => `Hola ${name},`,
    thankYou: `Gracias por ponerte en contacto con ${BRAND_NAME}.`,
    contactConfirm: 'Te confirmamos que hemos recibido tu mensaje correctamente.',
    tourConfirm: (tourTitle) =>
      `Te confirmamos que hemos recibido correctamente tu solicitud de información para el itinerario "${tourTitle}".`,
    tourConfirmGeneric: 'Te confirmamos que hemos recibido correctamente tu solicitud de itinerario.',
    reviewMessage:
      'Nuestro equipo de especialistas en viajes privados por la India revisará tu solicitud con atención y te responderá lo antes posible.',
    summaryLabel: 'Resumen de tu solicitud',
    tourLabel: 'Itinerario seleccionado',
    subjectLabel: 'Asunto',
    closing: 'Con nuestros mejores deseos,',
    teamSignature: `El equipo de ${BRAND_NAME}`,
    footerNote:
      'Este es un correo automático de confirmación. Si necesitas añadir algún detalle adicional, puedes escribirnos a'
  },
  en: {
    contactSubject: `We have received your message — ${BRAND_NAME}`,
    tourSubject: `We have received your tour inquiry — ${BRAND_NAME}`,
    eyebrow: 'CONFIRMATION OF RECEIPT',
    greeting: (name) => `Hello ${name},`,
    thankYou: `Thank you for contacting ${BRAND_NAME}.`,
    contactConfirm: 'We confirm that your message has been received successfully.',
    tourConfirm: (tourTitle) =>
      `We confirm that we have successfully received your tour inquiry for "${tourTitle}".`,
    tourConfirmGeneric: 'We confirm that your tour inquiry has been received successfully.',
    reviewMessage:
      'Our team of private India travel specialists will carefully review your request and respond to you as soon as possible.',
    summaryLabel: 'Summary of your request',
    tourLabel: 'Selected tour / package',
    subjectLabel: 'Subject',
    closing: 'Warm regards,',
    teamSignature: `The ${BRAND_NAME} Team`,
    footerNote:
      'This is an automated confirmation email. If you need to share any additional details, you can reach us at'
  },
  de: {
    contactSubject: `Wir haben Ihre Anfrage erhalten — ${BRAND_NAME}`,
    tourSubject: `Wir haben Ihre Reiseanfrage erhalten — ${BRAND_NAME}`,
    eyebrow: 'EINGANGSBESTÄTIGUNG',
    greeting: (name) => `Hallo ${name},`,
    thankYou: `vielen Dank für Ihre Kontaktaufnahme mit ${BRAND_NAME}.`,
    contactConfirm: 'Hiermit bestätigen wir, dass Ihre Nachricht erfolgreich bei uns eingegangen ist.',
    tourConfirm: (tourTitle) =>
      `Hiermit bestätigen wir, dass Ihre Reiseanfrage für „${tourTitle}“ erfolgreich bei uns eingegangen ist.`,
    tourConfirmGeneric: 'Hiermit bestätigen wir, dass Ihre Reiseanfrage erfolgreich bei uns eingegangen ist.',
    reviewMessage:
      'Unser Team aus Spezialisten für private Indien-Reisen wird Ihr Anliegen sorgfältig prüfen und sich so schnell wie möglich bei Ihnen melden.',
    summaryLabel: 'Zusammenfassung Ihrer Anfrage',
    tourLabel: 'Ausgewählte Reise',
    subjectLabel: 'Betreff',
    closing: 'Mit freundlichen Grüßen,',
    teamSignature: `Ihr Team von ${BRAND_NAME}`,
    footerNote:
      'Dies ist eine automatische Eingangsbestätigung. Wenn Sie weitere Details ergänzen möchten, erreichen Sie uns unter'
  },
  fr: {
    contactSubject: `Nous avons bien reçu votre message — ${BRAND_NAME}`,
    tourSubject: `Nous avons bien reçu votre demande de voyage — ${BRAND_NAME}`,
    eyebrow: 'CONFIRMATION DE RÉCEPTION',
    greeting: (name) => `Bonjour ${name},`,
    thankYou: `Merci d'avoir contacté ${BRAND_NAME}.`,
    contactConfirm: 'Nous vous confirmons que votre message a bien été reçu.',
    tourConfirm: (tourTitle) =>
      `Nous vous confirmons que votre demande d'information pour l'itinéraire « ${tourTitle} » a bien été reçue.`,
    tourConfirmGeneric: 'Nous vous confirmons que votre demande de voyage a bien été reçue.',
    reviewMessage:
      'Notre équipe de spécialistes des voyages privés en Inde étudiera votre demande avec attention et vous répondra dans les plus brefs délais.',
    summaryLabel: 'Récapitulatif de votre demande',
    tourLabel: 'Itinéraire sélectionné',
    subjectLabel: 'Objet',
    closing: 'Bien cordialement,',
    teamSignature: `L'équipe ${BRAND_NAME}`,
    footerNote:
      'Ceci est un e-mail de confirmation automatique. Si vous souhaitez ajouter des précisions, vous pouvez nous écrire à'
  }
};

/**
 * Wrap email body content in a clean, responsive, INDIARA TOURS branded HTML shell.
 */
function wrapBrandedHtml({ lang = 'es', eyebrow, title, bodyHtml, footerHtml }) {
  return `<!DOCTYPE html>
<html lang="${escapeHtml(lang)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#EFE3D6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#4B1A33;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#EFE3D6;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#FBF6EF;border:1px solid #E3D3BF;border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background-color:#3A1428;padding:28px 32px;text-align:center;border-bottom:3px solid #C8963E;">
              <div style="font-size:11px;letter-spacing:2.4px;text-transform:uppercase;color:#D9A75A;margin-bottom:8px;">
                ${escapeHtml(eyebrow)}
              </div>
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:26px;letter-spacing:1.5px;color:#FBF6EF;font-weight:500;">
                ${BRAND_UPPER}
              </div>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:32px 32px 24px 32px;font-size:15px;line-height:1.65;color:#4B1A33;">
              ${bodyHtml}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color:#EFE3D6;padding:20px 32px;border-top:1px solid #E3D3BF;font-size:12px;line-height:1.6;color:#5E3A4B;text-align:center;">
              ${footerHtml}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Build the User Confirmation Email (localized ES, EN, DE, FR).
 * Never exposes internal admin email addresses, tokens, or server details.
 */
export function buildUserConfirmationEmail({ formType, language, data }) {
  const lang = normalizeLanguage(language);
  const copy = USER_CONFIRMATION_COPY[lang];
  const isTour = formType === 'tour-inquiry';
  const recipientName = isTour ? data.fullName : data.name;

  const subject = sanitizeHeaderValue(
    isTour ? copy.tourSubject : copy.contactSubject,
    200
  );

  const confirmLine = isTour
    ? (data.tourTitle ? copy.tourConfirm(data.tourTitle) : copy.tourConfirmGeneric)
    : copy.contactConfirm;

  const detailLabel = isTour ? copy.tourLabel : copy.subjectLabel;
  const detailValue = isTour ? data.tourTitle : data.subject;

  const summaryBlockHtml = detailValue
    ? `<div style="margin:20px 0;padding:16px 20px;background-color:#EFE3D6;border-left:3px solid #C8963E;border-radius:6px;">
         <div style="font-size:11px;text-transform:uppercase;letter-spacing:1.2px;color:#8A6A2E;margin-bottom:4px;">
           ${escapeHtml(copy.summaryLabel)}
         </div>
         <div style="font-size:14px;color:#4B1A33;">
           <strong>${escapeHtml(detailLabel)}:</strong> ${escapeHtml(detailValue)}
         </div>
       </div>`
    : '';

  const bodyHtml = `
    <p style="margin:0 0 16px 0;font-size:16px;font-weight:500;color:#4B1A33;">
      ${escapeHtml(copy.greeting(recipientName))}
    </p>
    <p style="margin:0 0 14px 0;color:#4B1A33;">
      ${escapeHtml(copy.thankYou)} ${escapeHtml(confirmLine)}
    </p>
    ${summaryBlockHtml}
    <p style="margin:0 0 22px 0;color:#5E3A4B;">
      ${escapeHtml(copy.reviewMessage)}
    </p>
    <p style="margin:0;color:#4B1A33;">
      ${escapeHtml(copy.closing)}<br />
      <strong style="color:#4B1A33;">${escapeHtml(copy.teamSignature)}</strong>
    </p>
  `;

  const footerHtml = `
    <p style="margin:0 0 8px 0;">
      ${escapeHtml(copy.footerNote)}
      <a href="mailto:${PUBLIC_CONTACT_EMAIL}" style="color:#4B1A33;text-decoration:underline;">${PUBLIC_CONTACT_EMAIL}</a>.
    </p>
    <p style="margin:0;color:#8A6A2E;">
      <a href="${BRAND_DOMAIN}" style="color:#8A6A2E;text-decoration:none;">www.indiaratours.com</a>
      &nbsp;·&nbsp; WhatsApp: ${PUBLIC_WHATSAPP}
      &nbsp;·&nbsp; ${BRAND_LOCATION}
    </p>
  `;

  const html = wrapBrandedHtml({
    lang,
    eyebrow: copy.eyebrow,
    title: subject,
    bodyHtml,
    footerHtml
  });

  const textLines = [
    copy.greeting(recipientName),
    '',
    `${copy.thankYou} ${confirmLine}`,
    detailValue ? `\n${detailLabel}: ${detailValue}` : '',
    '',
    copy.reviewMessage,
    '',
    copy.closing,
    copy.teamSignature,
    '',
    '---',
    `${copy.footerNote} ${PUBLIC_CONTACT_EMAIL}.`,
    `${BRAND_DOMAIN} | WhatsApp: ${PUBLIC_WHATSAPP} | ${BRAND_LOCATION}`
  ].filter((line) => line !== undefined);

  return {
    subject,
    html,
    text: textLines.join('\n').replace(/\n{3,}/g, '\n\n').trim()
  };
}

/**
 * Render a clean key-value table row for the Admin Notification HTML email.
 */
function renderAdminRow(label, value, isMultiline = false) {
  const displayValue = value && String(value).trim().length > 0
    ? (isMultiline
      ? escapeHtml(value).replace(/\n/g, '<br />')
      : escapeHtml(value))
    : '<span style="color:#8A6A2E;font-style:italic;">Not provided</span>';

  return `
    <tr>
      <td style="padding:10px 12px;border-bottom:1px solid #E3D3BF;width:36%;font-size:13px;font-weight:600;color:#5E3A4B;vertical-align:top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:10px 12px;border-bottom:1px solid #E3D3BF;font-size:14px;color:#4B1A33;vertical-align:top;">
        ${displayValue}
      </td>
    </tr>
  `;
}

/**
 * Build the Admin Notification Email containing all submitted details,
 * submission date/time, and selected website language.
 */
export function buildAdminNotificationEmail({ formType, language, submittedAt, data }) {
  const lang = normalizeLanguage(language);
  const langLabel = LANGUAGE_LABELS[lang] || lang;

  if (formType === 'contact') {
    const subjectSuffix = data.subject || data.name;
    const subject = sanitizeHeaderValue(
      `[${BRAND_NAME}] Contact Form: ${subjectSuffix}`,
      200
    );

    const rowsHtml = [
      renderAdminRow('Form Type', 'Contact Form'),
      renderAdminRow('Name', data.name),
      renderAdminRow('Email Address', data.email),
      renderAdminRow('Phone Number', data.phone || 'Not provided'),
      renderAdminRow('Subject', data.subject || 'Not provided'),
      renderAdminRow('Message', data.message, true),
      renderAdminRow('Submission Date & Time', submittedAt),
      renderAdminRow('Website Language', langLabel)
    ].join('');

    const bodyHtml = `
      <p style="margin:0 0 16px 0;font-size:15px;color:#4B1A33;">
        A new <strong>Contact Form</strong> submission has been received from <strong>www.indiaratours.com</strong>.
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#FFFFFF;border:1px solid #E3D3BF;border-radius:8px;border-collapse:collapse;">
        ${rowsHtml}
      </table>
    `;

    const html = wrapBrandedHtml({
      lang: 'en',
      eyebrow: 'ADMIN NOTIFICATION · CONTACT FORM',
      title: subject,
      bodyHtml,
      footerHtml: `<p style="margin:0;">Reply directly to this email to respond to ${escapeHtml(data.name)} (${escapeHtml(data.email)}).</p>`
    });

    const text = [
      `NEW CONTACT FORM SUBMISSION - ${BRAND_UPPER}`,
      '========================================',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || 'Not provided'}`,
      `Subject: ${data.subject || 'Not provided'}`,
      '',
      'Message:',
      data.message,
      '',
      '========================================',
      `Submission Date & Time: ${submittedAt}`,
      `Selected Website Language: ${langLabel}`,
      `Source: ${BRAND_DOMAIN}`
    ].join('\n');

    return {
      subject,
      html,
      text,
      replyTo: data.email
    };
  }

  // Tour Inquiry Form
  const subject = sanitizeHeaderValue(
    `[${BRAND_NAME}] Tour Inquiry: ${data.tourTitle}`,
    200
  );

  const tourUrl = data.tourSlug
    ? `${BRAND_DOMAIN}/packages/${data.tourSlug}`
    : '';

  const rowsHtml = [
    renderAdminRow('Form Type', 'Tour Inquiry Form'),
    renderAdminRow('Selected Tour / Package', data.tourTitle),
    tourUrl ? renderAdminRow('Tour Link', tourUrl) : '',
    renderAdminRow('Name', data.fullName),
    renderAdminRow('Email Address', data.email),
    renderAdminRow('Phone Number', data.phone),
    renderAdminRow('Nationality', data.nationality),
    renderAdminRow('Travel Date', data.travelDate || 'Flexible / Not provided'),
    renderAdminRow('Number of Travellers', data.travellers || 'Not provided'),
    renderAdminRow('Additional Message / Requirements', data.message || 'No additional comments.', true),
    renderAdminRow('Submission Date & Time', submittedAt),
    renderAdminRow('Website Language', langLabel)
  ]
    .filter(Boolean)
    .join('');

  const bodyHtml = `
    <p style="margin:0 0 16px 0;font-size:15px;color:#4B1A33;">
      A new <strong>Tour Inquiry</strong> has been submitted on <strong>www.indiaratours.com</strong>.
    </p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#FFFFFF;border:1px solid #E3D3BF;border-radius:8px;border-collapse:collapse;">
      ${rowsHtml}
    </table>
  `;

  const html = wrapBrandedHtml({
    lang: 'en',
    eyebrow: 'ADMIN NOTIFICATION · TOUR INQUIRY',
    title: subject,
    bodyHtml,
    footerHtml: `<p style="margin:0;">Reply directly to this email to respond to ${escapeHtml(data.fullName)} (${escapeHtml(data.email)}).</p>`
  });

  const text = [
    `NEW TOUR INQUIRY SUBMISSION - ${BRAND_UPPER}`,
    '============================================',
    `Selected Tour / Package: ${data.tourTitle}`,
    tourUrl ? `Tour Link: ${tourUrl}` : '',
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Nationality: ${data.nationality}`,
    `Travel Date: ${data.travelDate || 'Flexible / Not provided'}`,
    `Number of Travellers: ${data.travellers || 'Not provided'}`,
    '',
    'Additional Message / Requirements:',
    data.message || 'No additional comments.',
    '',
    '============================================',
    `Submission Date & Time: ${submittedAt}`,
    `Selected Website Language: ${langLabel}`,
    `Source: ${BRAND_DOMAIN}`
  ]
    .filter(Boolean)
    .join('\n');

  return {
    subject,
    html,
    text,
    replyTo: data.email
  };
}
