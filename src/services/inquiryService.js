/**
 * Indiara Tours - Inquiry & Notification Dispatch Service
 * Handles dual delivery to Telegram Bot and Resend Email API (Admin + User Confirmation).
 *
 * Rules:
 * - Attempts Telegram and Email APIs in parallel.
 * - Delivery succeeds if AT LEAST ONE admin channel (Telegram or Admin Email) accepts the payload.
 * - Never claims success if both admin channels fail.
 * - Sends structured form data + website language so the server can send
 *   independent Admin Notification and localized User Confirmation emails.
 */
import { CONTACT_INFO } from '../data/contactInfo.js';

const DOMAIN_HOST = CONTACT_INFO.domain.replace(/^https?:\/\//, '');
const BRAND_UPPER = CONTACT_INFO.brandName.toUpperCase();

function createSubmissionId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Format payload for General Contact Form
 */
export const formatContactNotification = ({
  name,
  email,
  phone,
  subject,
  message,
  language = 'es',
  honeypot = ''
}) => {
  const timestamp = new Date().toLocaleString('es-ES', { timeZone: 'UTC' });

  const telegramText = [
    `📬 <b>NUEVA CONSULTA DE CONTACTO · ${BRAND_UPPER}</b>`,
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    `👤 <b>Nombre:</b> ${escapeHtml(name)}`,
    `📧 <b>Correo:</b> ${escapeHtml(email)}`,
    `📱 <b>Teléfono/WhatsApp:</b> ${escapeHtml(phone || 'No especificado')}`,
    `📌 <b>Asunto:</b> ${escapeHtml(subject)}`,
    `🌐 <b>Idioma:</b> ${escapeHtml(language)}`,
    '',
    '💬 <b>Mensaje:</b>',
    escapeHtml(message),
    '',
    `🕒 <i>Enviado el ${timestamp} UTC desde ${DOMAIN_HOST}</i>`
  ].join('\n');

  const emailPayload = {
    formType: 'contact',
    language,
    honeypot,
    data: {
      name: String(name || '').trim(),
      email: String(email || '').trim(),
      phone: String(phone || '').trim(),
      subject: String(subject || '').trim(),
      message: String(message || '').trim()
    }
  };

  return {
    telegramText,
    honeypot,
    emailPayload
  };
};

/**
 * Format payload for Tour Inquiry Form
 */
export const formatTourInquiryNotification = ({
  tourTitle,
  tourSlug,
  fullName,
  email,
  phone,
  nationality,
  travellers,
  travelDate,
  message,
  language = 'es',
  honeypot = ''
}) => {
  const timestamp = new Date().toLocaleString('es-ES', { timeZone: 'UTC' });

  const telegramText = [
    `🏛️ <b>NUEVA SOLICITUD DE TOUR · ${BRAND_UPPER}</b>`,
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    `🗺️ <b>Itinerario:</b> ${escapeHtml(tourTitle)}`,
    `👤 <b>Viajero:</b> ${escapeHtml(fullName)}`,
    `📧 <b>Correo:</b> ${escapeHtml(email)}`,
    `📱 <b>Teléfono/WhatsApp:</b> ${escapeHtml(phone || 'No especificado')}`,
    `🌍 <b>Nacionalidad:</b> ${escapeHtml(nationality || 'No especificada')}`,
    `👥 <b>Número de Viajeros:</b> ${escapeHtml(String(travellers))}`,
    `📅 <b>Fecha Seleccionada:</b> ${escapeHtml(travelDate || 'Flexible / Por definir')}`,
    `🌐 <b>Idioma:</b> ${escapeHtml(language)}`,
    tourSlug ? `🔗 <b>Ruta:</b> /packages/${escapeHtml(tourSlug)}` : '',
    '',
    '💬 <b>Comentarios / Peticiones:</b>',
    escapeHtml(message || 'Sin comentarios adicionales.'),
    '',
    `🕒 <i>Enviado el ${timestamp} UTC desde ${DOMAIN_HOST}</i>`
  ]
    .filter(Boolean)
    .join('\n');

  const emailPayload = {
    formType: 'tour-inquiry',
    language,
    honeypot,
    data: {
      tourTitle: String(tourTitle || '').trim(),
      tourSlug: String(tourSlug || '').trim(),
      fullName: String(fullName || '').trim(),
      email: String(email || '').trim(),
      phone: String(phone || '').trim(),
      nationality: String(nationality || '').trim(),
      travellers: travellers !== undefined && travellers !== null ? String(travellers).trim() : '',
      travelDate: String(travelDate || '').trim(),
      message: String(message || '').trim()
    }
  };

  return {
    telegramText,
    honeypot,
    emailPayload
  };
};

/**
 * Dispatch inquiry to both Telegram and Resend Email APIs in parallel.
 * At least one admin notification channel (Telegram or Admin Email) must succeed.
 * Both fail -> overall failure (preserves user form data).
 */
export const dispatchInquiry = async ({
  telegramText,
  emailPayload,
  emailSubject,
  emailText,
  replyTo,
  honeypot = ''
}) => {
  const submissionId = createSubmissionId();

  const emailRequestBody = emailPayload
    ? { ...emailPayload, submissionId }
    : { subject: emailSubject, text: emailText, replyTo, honeypot, submissionId };

  const results = await Promise.allSettled([
    // Provider 1: Telegram
    fetch('/api/send-telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: telegramText, honeypot })
    }).then(async (res) => {
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success !== true) {
        throw new Error(data.error || `Telegram responded with ${res.status}`);
      }
      return data;
    }),

    // Provider 2: Resend Email (Admin Notification + User Confirmation)
    fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(emailRequestBody)
    }).then(async (res) => {
      const data = await res.json().catch(() => ({}));
      return { ok: res.ok, status: res.status, data };
    })
  ]);

  const telegramSuccess = results[0].status === 'fulfilled' && results[0].value?.success === true;

  const emailOutcome = results[1].status === 'fulfilled' ? results[1].value : null;
  const emailData = emailOutcome?.data || {};
  const adminEmailSuccess = emailPayload
    ? Boolean(emailData?.adminEmail?.sent)
    : Boolean(emailOutcome?.ok && emailData?.success === true);
  const userEmailSuccess = emailPayload
    ? Boolean(emailData?.userEmail?.sent)
    : false;

  const anyAdminSuccess = telegramSuccess || adminEmailSuccess;

  const emailError = results[1].status === 'rejected'
    ? results[1].reason?.message
    : (!adminEmailSuccess ? (emailData?.error || `Email responded with ${emailOutcome?.status}`) : null);

  return {
    success: anyAdminSuccess,
    bothFailed: !anyAdminSuccess,
    telegramSuccess,
    emailSuccess: adminEmailSuccess,
    adminEmailSuccess,
    userEmailSuccess,
    telegramError: results[0].status === 'rejected'
      ? results[0].reason?.message
      : (!telegramSuccess ? results[0].value?.error : null),
    emailError
  };
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
