import { useState } from "react";
import {
  Send,
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  Loader2,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { CONTACT_INFO, buildWhatsAppUrl } from "../../data/contactInfo";
import {
  formatContactNotification,
  dispatchInquiry,
} from "../../services/inquiryService";
import { useLanguage } from "../../hooks/useLanguage";

/**
 * ContactForm - Dedicated General Contact Form
 * Phase 13 / Phase 14: Integrated with Telegram Bot API & Resend Email Serverless Endpoints.
 * - Attempts dual dispatch in parallel.
 * - Shows success if at least one service delivers.
 * - Preserves all entered data and shows honest fallback if both fail.
 * - Prevents duplicate submits with loading state.
 * - Fully translated with i18next (forms namespace).
 */
export default function ContactForm() {
  const { t } = useTranslation("forms");
  const { currentLanguage, getLocalizedPath } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState(null); // 'success' | 'error' | null

  // Validate individual field or entire form
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = t("contact.errors.name_required");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = t("contact.errors.email_required");
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = t("contact.errors.email_invalid");
    }

    const phoneDigits = formData.phone.replace(/[^0-9]/g, "");
    if (!formData.phone.trim()) {
      newErrors.phone = t("contact.errors.phone_required");
    } else if (
      phoneDigits.length < 7 ||
      !/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,16}$/.test(formData.phone.trim())
    ) {
      newErrors.phone = t("contact.errors.phone_invalid");
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      newErrors.subject = t("contact.errors.subject_required");
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = t("contact.errors.message_required");
    }

    if (!formData.privacyAccepted) {
      newErrors.privacyAccepted = t("contact.errors.privacy_required");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear inline error on change
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }

    // Reset status if user resumes editing after an error
    if (submissionState === "error") {
      setSubmissionState(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmissionState(null);

    try {
      const honeypotValue = e.currentTarget?.elements?.honeypot?.value || "";

      // 1. Format payload for dual notification channels
      const notificationPayload = formatContactNotification({
        ...formData,
        language: currentLanguage,
        honeypot: honeypotValue,
      });

      // 2. Dispatch to Telegram and Resend in parallel
      const result = await dispatchInquiry(notificationPayload);

      if (result.success) {
        setSubmissionState("success");
        // Clear form upon confirmed delivery
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          privacyAccepted: false,
        });
      } else {
        // Honest error handling: neither provider could process the message
        setSubmissionState("error");
      }
    } catch {
      // Complete network failure or offline state
      setSubmissionState("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pre-filled direct communication links preserving entered user inputs
  const mailtoBody = encodeURIComponent(
    `Nombre: ${formData.name}\nEmail: ${formData.email}\nTeléfono: ${formData.phone || "No especificado"}\nAsunto: ${formData.subject}\n\nMensaje:\n${formData.message}`,
  );
  const directMailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(formData.subject || `Consulta desde ${CONTACT_INFO.brandName}`)}&body=${mailtoBody}`;

  const whatsappMessage = `Hola ${CONTACT_INFO.brandName}. Mi nombre es ${formData.name || "un viajero"}. Asunto: ${formData.subject || "Consulta"}. Mensaje: ${formData.message || "Deseo más información sobre sus viajes."}`;
  const directWhatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const privacyPath = getLocalizedPath("/privacy-policy");

  return (
    <div className="contact-form-container" id="formulario-contacto">
      <div className="contact-form-card">
        <div className="contact-form-header">
          <span className="contact-form-eyebrow">
            {t("contact.header_eyebrow")}
          </span>
          <h2 className="contact-form-title">{t("contact.header_title")}</h2>
          <p className="contact-form-subtitle">
            {t("contact.header_subtitle")}
          </p>
        </div>

        {/* Feedback / Notification Banners */}
        {submissionState === "success" && (
          <div
            className="contact-form-alert contact-form-alert--success"
            role="status"
          >
            <CheckCircle2
              size={20}
              className="contact-form-alert__icon"
              aria-hidden="true"
            />
            <div className="contact-form-alert__body">
              <h3 className="contact-form-alert__heading">
                {t("contact.success_title")}
              </h3>
              <p className="contact-form-alert__text">
                {t("contact.success_desc")}
              </p>
            </div>
          </div>
        )}

        {submissionState === "error" && (
          <div
            className="contact-form-alert contact-form-alert--warning"
            role="alert"
          >
            <AlertCircle
              size={22}
              className="contact-form-alert__icon"
              aria-hidden="true"
            />
            <div className="contact-form-alert__body">
              <h3 className="contact-form-alert__heading">
                {t("contact.error_title")}
              </h3>
              <p className="contact-form-alert__text">
                {t("contact.error_desc")} {t("contact.error_help")}
              </p>

              <div className="contact-form-alert__actions">
                <a
                  href={directMailtoUrl}
                  className="btn btn-primary btn-sm"
                  aria-label={t("contact.btn_email")}
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>{t("contact.btn_email")}</span>
                </a>
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  aria-label={t("contact.btn_whatsapp")}
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>{t("contact.btn_whatsapp")}</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* The Form */}
        <form onSubmit={handleSubmit} noValidate className="contact-form-grid">
          {/* Honeypot field for anti-spam bots */}
          <div style={{ display: "none" }} aria-hidden="true">
            <label htmlFor="contact-honeypot">No rellenar</label>
            <input
              type="text"
              id="contact-honeypot"
              name="honeypot"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* Row 1: Nombre & Email */}
          <div className="contact-form-row contact-form-row--two-col">
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                {t("contact.field_name")}{" "}
                <span className="form-required">*</span>
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t("contact.field_name_placeholder")}
                disabled={isSubmitting}
                className={`form-input ${errors.name ? "form-input--error" : ""}`}
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "contact-name-error" : undefined
                }
              />
              {errors.name && (
                <span
                  id="contact-name-error"
                  className="form-error-text"
                  role="alert"
                >
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                {t("contact.field_email")}{" "}
                <span className="form-required">*</span>
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t("contact.field_email_placeholder")}
                disabled={isSubmitting}
                className={`form-input ${errors.email ? "form-input--error" : ""}`}
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "contact-email-error" : undefined
                }
              />
              {errors.email && (
                <span
                  id="contact-email-error"
                  className="form-error-text"
                  role="alert"
                >
                  {errors.email}
                </span>
              )}
            </div>
          </div>

          {/* Row 2: Teléfono & Asunto */}
          <div className="contact-form-row contact-form-row--two-col">
            <div className="form-group">
              <label htmlFor="contact-phone" className="form-label">
                {t("contact.field_phone")}{" "}
                <span className="form-required">*</span>
              </label>
              <input
                type="tel"
                id="contact-phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder={t("contact.field_phone_placeholder")}
                disabled={isSubmitting}
                className={`form-input ${errors.phone ? "form-input--error" : ""}`}
                aria-required="true"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? "contact-phone-error" : undefined
                }
              />
              {errors.phone && (
                <span
                  id="contact-phone-error"
                  className="form-error-text"
                  role="alert"
                >
                  {errors.phone}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject" className="form-label">
                {t("contact.field_subject")}{" "}
                <span className="form-required">*</span>
              </label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder={t("contact.field_subject_placeholder")}
                disabled={isSubmitting}
                className={`form-input ${errors.subject ? "form-input--error" : ""}`}
                aria-required="true"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={
                  errors.subject ? "contact-subject-error" : undefined
                }
              />
              {errors.subject && (
                <span
                  id="contact-subject-error"
                  className="form-error-text"
                  role="alert"
                >
                  {errors.subject}
                </span>
              )}
            </div>
          </div>

          {/* Row 3: Mensaje */}
          <div className="form-group">
            <label htmlFor="contact-message" className="form-label">
              {t("contact.field_message")}{" "}
              <span className="form-required">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder={t("contact.field_message_placeholder")}
              disabled={isSubmitting}
              className={`form-textarea ${errors.message ? "form-textarea--error" : ""}`}
              aria-required="true"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "contact-message-error" : undefined
              }
            />
            {errors.message && (
              <span
                id="contact-message-error"
                className="form-error-text"
                role="alert"
              >
                {errors.message}
              </span>
            )}
          </div>

          {/* Row 4: Privacy Policy Consent Checkbox */}
          <div className="form-group form-group--checkbox">
            <label htmlFor="contact-privacy" className="form-checkbox-label">
              <input
                type="checkbox"
                id="contact-privacy"
                name="privacyAccepted"
                checked={formData.privacyAccepted}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setFormData((prev) => ({
                    ...prev,
                    privacyAccepted: checked,
                  }));
                  if (errors.privacyAccepted) {
                    setErrors((prev) => {
                      const updated = { ...prev };
                      delete updated.privacyAccepted;
                      return updated;
                    });
                  }
                }}
                disabled={isSubmitting}
                className={`form-checkbox ${errors.privacyAccepted ? "form-checkbox--error" : ""}`}
                aria-required="true"
                aria-invalid={Boolean(errors.privacyAccepted)}
                aria-describedby={
                  errors.privacyAccepted ? "contact-privacy-error" : undefined
                }
              />
              <span className="form-checkbox-text">
                {t("contact.privacy_agree")}{" "}
                <a
                  href={privacyPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="form-link-legal"
                >
                  {t("contact.privacy_link")}
                </a>{" "}
                {t("contact.privacy_suffix")}{" "}
                <span className="form-required">*</span>
              </span>
            </label>
            {errors.privacyAccepted && (
              <span
                id="contact-privacy-error"
                className="form-error-text"
                role="alert"
              >
                {errors.privacyAccepted}
              </span>
            )}
          </div>

          {/* Submit Button */}
          <div className="contact-form-actions">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary btn-lg contact-form-submit-btn"
            >
              {isSubmitting ? (
                <>
                  <Loader2
                    size={18}
                    className="animate-spin"
                    aria-hidden="true"
                  />
                  <span>{t("contact.submitting_btn")}</span>
                </>
              ) : (
                <>
                  <Send size={18} aria-hidden="true" />
                  <span>{t("contact.submit_btn")}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
