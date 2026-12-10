/**
 * Vercel Serverless Function: send-telegram
 * Endpoint: /api/send-telegram
 *
 * Dispatches instant notifications to Telegram via the Telegram Bot API.
 * Uses environment variables: TELEGRAM_TOKEN, TELEGRAM_CHAT_ID.
 */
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
    const { text, honeypot } = req.body || {};

    // 2. Anti-spam honeypot check (discard silently if filled)
    if (honeypot && String(honeypot).trim().length > 0) {
      return res.status(200).json({
        success: true,
        message: 'Notification acknowledged.'
      });
    }

    // 3. Server-side validation of text input
    if (!text || typeof text !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'El campo "text" es obligatorio y debe ser una cadena de texto.'
      });
    }

    const trimmedText = text.trim();
    if (trimmedText.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'El mensaje no puede estar vacío.'
      });
    }

    if (trimmedText.length > 4000) {
      return res.status(400).json({
        success: false,
        error: 'El mensaje excede el límite máximo de 4000 caracteres permitido por Telegram.'
      });
    }

    // 4. Secure environment variables check (supports standard and fallback naming)
    const token =
      process.env.TELEGRAM_TOKEN ||
      process.env.TELEGRAM_BOT_TOKEN ||
      process.env.VITE_TELEGRAM_TOKEN ||
      process.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId =
      process.env.TELEGRAM_CHAT_ID ||
      process.env.VITE_TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      // Do not expose secret names or tokens in the response
      return res.status(503).json({
        success: false,
        error: 'El servicio de notificaciones de Telegram no está configurado en este servidor.'
      });
    }

    // 5. Send message via Telegram Bot API
    const telegramApiUrl = `https://api.telegram.org/bot${token}/sendMessage`;

    const telegramResponse = await fetch(telegramApiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: trimmedText,
        parse_mode: 'HTML',
        disable_web_page_preview: true
      })
    });

    const telegramData = await telegramResponse.json().catch(() => ({}));

    if (!telegramResponse.ok || !telegramData.ok) {
      // Retry without HTML parse_mode in case of unescaped markup
      const fallbackResponse = await fetch(telegramApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: trimmedText,
          disable_web_page_preview: true
        })
      });

      const fallbackData = await fallbackResponse.json().catch(() => ({}));

      if (!fallbackResponse.ok || !fallbackData.ok) {
        return res.status(502).json({
          success: false,
          error: 'Error al comunicar con la API de Telegram.'
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Notificación enviada a Telegram con éxito.'
    });
  } catch {
    return res.status(500).json({
      success: false,
      error: 'Error interno en el servidor de notificaciones.'
    });
  }
}
