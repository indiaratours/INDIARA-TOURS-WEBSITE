import { useState } from "react";
import {
  Send,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  Mail,
  Sparkles,
  Loader2,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../hooks/useLanguage";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { CONTACT_INFO, buildWhatsAppUrl } from "../../data/contactInfo";
import {
  formatTourInquiryNotification,
  dispatchInquiry,
} from "../../services/inquiryService";

/**
 * Individual Tour Detail - Reusable Tour Inquiry Form Component
 * Priority Fixes:
 * - Phone / WhatsApp is a required field with validation.
 * - Required Nationality input.
 * - Calendar date-picker for approximate travel date (remains optional).
 * - Mandatory Privacy Policy consent checkbox (unchecked by default) with new tab link.
 * - Dual dispatch to Telegram and Resend in parallel with honest fallback.
 */
export default function TourInquiryForm({ tour }) {
  const { t } = useTranslation(["forms", "tours"]);
  const { currentLanguage, getLocalizedPath } = useLanguage();

  const [formData, setFormData] = useState({
    tourTitle: tour?.title || "",
    tourSlug: tour?.slug || "",
    fullName: "",
    email: "",
    phone: "",
    nationality: "",
    travellers: "2",
    travelDate: "",
    message: "",
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear field-specific error as user interacts
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (submissionStatus === "error") {
      setSubmissionStatus(null);
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = t("inquiry.errors.fullname_required", {
        ns: "forms",
      });
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = t("inquiry.errors.fullname_min", { ns: "forms" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = t("inquiry.errors.email_required", { ns: "forms" });
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = t("inquiry.errors.email_invalid", { ns: "forms" });
    }

    const phoneDigits = formData.phone.replace(/[^0-9]/g, "");
    if (!formData.phone.trim()) {
      newErrors.phone = t("inquiry.errors.phone_required", { ns: "forms" });
    } else if (
      phoneDigits.length < 7 ||
      !/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,16}$/.test(formData.phone.trim())
    ) {
      newErrors.phone = t("inquiry.errors.phone_invalid", { ns: "forms" });
    }

    if (!formData.nationality.trim()) {
      newErrors.nationality = t("inquiry.errors.nationality_required", {
        ns: "forms",
      });
    } else if (formData.nationality.trim().length < 2) {
      newErrors.nationality = t("inquiry.errors.nationality_min", {
        ns: "forms",
      });
    }

    const travNum = parseInt(formData.travellers, 10);
    if (!formData.travellers || isNaN(travNum) || travNum < 1) {
      newErrors.travellers = t("inquiry.errors.travellers_required", {
        ns: "forms",
      });
    }

    if (!formData.privacyAccepted) {
      newErrors.privacyAccepted = t("inquiry.errors.privacy_required", {
        ns: "forms",
      });
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      const honeypotValue = e.currentTarget?.elements?.honeypot?.value || "";

      // 1. Format payload for dual notifications
      const notificationPayload = formatTourInquiryNotification({
        ...formData,
        tourTitle: tour?.title || formData.tourTitle,
        tourSlug: tour?.slug || formData.tourSlug,
        language: currentLanguage,
        honeypot: honeypotValue,
      });

      // 2. Dispatch to Telegram and Resend in parallel
      const result = await dispatchInquiry(notificationPayload);

      if (result.success) {
        setSubmissionStatus("success");
        // Clear sensitive traveler inputs while maintaining tour title
        setFormData((prev) => ({
          ...prev,
          fullName: "",
          email: "",
          phone: "",
          nationality: "",
          travellers: "2",
          travelDate: "",
          message: "",
          privacyAccepted: false,
        }));
      } else {
        // Honest error handling: neither provider could process the message
        setSubmissionStatus("error");
      }
    } catch {
      // Complete network failure or offline state
      setSubmissionStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pre-generate WhatsApp message link for traveler convenience
  const whatsappText = `Hola ${CONTACT_INFO.brandName}. Me gustaría solicitar información sobre el itinerario "${tour?.title || "Itinerario"}".\nNombre: ${formData.fullName || "Viajero"}\nNacionalidad: ${formData.nationality || "No especificada"}\nViajeros: ${formData.travellers || "2"} personas\nFecha: ${formData.travelDate || "Flexible / Por definir"}.`;
  const whatsappUrl = buildWhatsAppUrl(whatsappText);

  const mailtoBody = encodeURIComponent(
    `Itinerario: ${tour?.title}\nNombre: ${formData.fullName}\nEmail: ${formData.email}\nTeléfono: ${formData.phone}\nNacionalidad: ${formData.nationality}\nViajeros: ${formData.travellers}\nFecha deseada: ${formData.travelDate || "Flexible / Por definir"}\n\nComentarios:\n${formData.message || "Sin comentarios adicionales"}`,
  );
  const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(`Solicitud de Itinerario: ${tour?.title}`)}&body=${mailtoBody}`;

  // Get current date string in YYYY-MM-DD for min date attribute
  const todayStr = new Date().toISOString().split("T")[0];

  const privacyPath = getLocalizedPath("/privacy-policy");

  return (
    <section
      id="tour-inquiry-form"
      className="tour-inquiry"
      aria-labelledby="tour-inquiry-heading"
    >
      <Container size="lg">
        <div className="tour-inquiry__wrapper">
          <div className="tour-inquiry__header">
            <div className="tour-inquiry__pill">
              <Sparkles size={14} className="text-accent" aria-hidden="true" />
              <span>
                {t("inquiry.pill", {
                  ns: "forms",
                  defaultValue: "PLANIFICA TU EXPERIENCIA",
                })}
              </span>
            </div>
            <h2 id="tour-inquiry-heading" className="tour-inquiry__title">
              {t("inquiry.title", { ns: "forms" })}
            </h2>
            <p className="tour-inquiry__subtitle">
              {t("inquiry.subtitle", { ns: "forms" })}
            </p>
          </div>

          {/* Form */}
          <form
            className="tour-inquiry__form"
            onSubmit={handleSubmit}
            noValidate
          >
            {/* Honeypot field for anti-spam bots */}
            <div style={{ display: "none" }} aria-hidden="true">
              <label htmlFor="tour-honeypot">No rellenar</label>
              <input
                type="text"
                id="tour-honeypot"
                name="honeypot"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {/* Tour Title Field (Visible & Read-Only) */}
            <div className="tour-inquiry__field tour-inquiry__field--full">
              <label
                htmlFor="inquiry-tour-title"
                className="tour-inquiry__label"
              >
                {t("inquiry.field_tour", { ns: "forms" })}
              </label>
              <input
                type="text"
                id="inquiry-tour-title"
                name="tourTitle"
                value={tour?.title || ""}
                readOnly
                className="tour-inquiry__input tour-inquiry__input--readonly"
                aria-readonly="true"
              />
              <span className="tour-inquiry__helptext">
                {t("inquiry.tour_helptext", {
                  ns: "forms",
                  defaultValue: "Ruta seleccionada automáticamente",
                })}
                : {tour?.duration} ({tour?.destination})
              </span>
            </div>

            {/* Row 1: Full Name & Email */}
            <div className="tour-inquiry__row">
              <div className="tour-inquiry__field">
                <label
                  htmlFor="inquiry-fullname"
                  className="tour-inquiry__label"
                >
                  {t("inquiry.field_fullname", { ns: "forms" })}{" "}
                  <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  id="inquiry-fullname"
                  name="fullName"
                  placeholder={t("inquiry.field_fullname_placeholder", {
                    ns: "forms",
                  })}
                  value={formData.fullName}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`tour-inquiry__input ${errors.fullName ? "is-invalid" : ""}`}
                  aria-required="true"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? "error-fullname" : undefined
                  }
                />
                {errors.fullName && (
                  <span
                    id="error-fullname"
                    className="tour-inquiry__error"
                    role="alert"
                  >
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="tour-inquiry__field">
                <label htmlFor="inquiry-email" className="tour-inquiry__label">
                  {t("inquiry.field_email", { ns: "forms" })}{" "}
                  <span className="text-accent">*</span>
                </label>
                <input
                  type="email"
                  id="inquiry-email"
                  name="email"
                  placeholder={t("inquiry.field_email_placeholder", {
                    ns: "forms",
                  })}
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`tour-inquiry__input ${errors.email ? "is-invalid" : ""}`}
                  aria-required="true"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "error-email" : undefined}
                />
                {errors.email && (
                  <span
                    id="error-email"
                    className="tour-inquiry__error"
                    role="alert"
                  >
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            {/* Row 2: WhatsApp / Phone & Nationality */}
            <div className="tour-inquiry__row">
              <div className="tour-inquiry__field">
                <label htmlFor="inquiry-phone" className="tour-inquiry__label">
                  {t("inquiry.field_phone", { ns: "forms" })}{" "}
                  <span className="text-accent">*</span>
                </label>
                <input
                  type="tel"
                  id="inquiry-phone"
                  name="phone"
                  placeholder={t("inquiry.field_phone_placeholder", {
                    ns: "forms",
                  })}
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`tour-inquiry__input ${errors.phone ? "is-invalid" : ""}`}
                  aria-required="true"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "error-phone" : undefined}
                />
                {errors.phone && (
                  <span
                    id="error-phone"
                    className="tour-inquiry__error"
                    role="alert"
                  >
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="tour-inquiry__field">
                <label
                  htmlFor="inquiry-nationality"
                  className="tour-inquiry__label"
                >
                  {t("inquiry.field_nationality", { ns: "forms" })}{" "}
                  <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  id="inquiry-nationality"
                  name="nationality"
                  placeholder={t("inquiry.field_nationality_placeholder", {
                    ns: "forms",
                  })}
                  value={formData.nationality}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`tour-inquiry__input ${errors.nationality ? "is-invalid" : ""}`}
                  aria-required="true"
                  aria-invalid={Boolean(errors.nationality)}
                  aria-describedby={
                    errors.nationality ? "error-nationality" : undefined
                  }
                />
                {errors.nationality && (
                  <span
                    id="error-nationality"
                    className="tour-inquiry__error"
                    role="alert"
                  >
                    {errors.nationality}
                  </span>
                )}
              </div>
            </div>

            {/* Row 3: Travellers & Date Picker */}
            <div className="tour-inquiry__row">
              <div className="tour-inquiry__field">
                <label
                  htmlFor="inquiry-travellers"
                  className="tour-inquiry__label"
                >
                  {t("inquiry.field_travellers", { ns: "forms" })}{" "}
                  <span className="text-accent">*</span>
                </label>
                <select
                  id="inquiry-travellers"
                  name="travellers"
                  value={formData.travellers}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="tour-inquiry__select"
                  aria-required="true"
                >
                  <option value="1">
                    {t("inquiry.traveller_options.1", { ns: "forms" })}
                  </option>
                  <option value="2">
                    {t("inquiry.traveller_options.2", { ns: "forms" })}
                  </option>
                  <option value="3">
                    {t("inquiry.traveller_options.3", { ns: "forms" })}
                  </option>
                  <option value="4">
                    {t("inquiry.traveller_options.4", { ns: "forms" })}
                  </option>
                  <option value="5">
                    {t("inquiry.traveller_options.5+", { ns: "forms" })}
                  </option>
                </select>
                {errors.travellers && (
                  <span className="tour-inquiry__error" role="alert">
                    {errors.travellers}
                  </span>
                )}
              </div>

              <div className="tour-inquiry__field">
                <label
                  htmlFor="inquiry-travel-date"
                  className="tour-inquiry__label"
                >
                  {t("inquiry.field_travel_date", { ns: "forms" })}{" "}
                  <span className="tour-inquiry__optional">
                    (
                    {t("inquiry.optional", {
                      ns: "forms",
                      defaultValue: "opcional",
                    })}
                    )
                  </span>
                </label>
                <input
                  type="date"
                  id="inquiry-travel-date"
                  name="travelDate"
                  min={todayStr}
                  value={formData.travelDate}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="tour-inquiry__input"
                  aria-label={t("inquiry.field_travel_date", { ns: "forms" })}
                />
              </div>
            </div>

            {/* Row 4: Additional Message */}
            <div className="tour-inquiry__field tour-inquiry__field--full">
              <label htmlFor="inquiry-message" className="tour-inquiry__label">
                {t("inquiry.field_message", { ns: "forms" })}{" "}
                <span className="tour-inquiry__optional">
                  (
                  {t("inquiry.optional", {
                    ns: "forms",
                    defaultValue: "opcional",
                  })}
                  )
                </span>
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={4}
                placeholder={t("inquiry.field_message_placeholder", {
                  ns: "forms",
                })}
                value={formData.message}
                onChange={handleChange}
                disabled={isSubmitting}
                className="tour-inquiry__textarea"
              />
            </div>

            {/* Row 5: Mandatory Privacy Policy Consent Checkbox */}
            <div className="tour-inquiry__field tour-inquiry__field--checkbox tour-inquiry__field--full">
              <label
                htmlFor="inquiry-privacy"
                className="tour-inquiry__checkbox-label"
              >
                <input
                  type="checkbox"
                  id="inquiry-privacy"
                  name="privacyAccepted"
                  checked={formData.privacyAccepted}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`tour-inquiry__checkbox ${errors.privacyAccepted ? "tour-inquiry__checkbox--error" : ""}`}
                  aria-required="true"
                  aria-invalid={Boolean(errors.privacyAccepted)}
                  aria-describedby={
                    errors.privacyAccepted ? "error-privacy" : undefined
                  }
                />
                <span>
                  {t("inquiry.privacy_agree", { ns: "forms" })}{" "}
                  <a
                    href={privacyPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tour-inquiry__link-legal"
                  >
                    {t("inquiry.privacy_link", { ns: "forms" })}
                  </a>{" "}
                  {t("inquiry.privacy_suffix", { ns: "forms" })}
                  <span className="text-accent">*</span>
                </span>
              </label>
              {errors.privacyAccepted && (
                <span
                  id="error-privacy"
                  className="tour-inquiry__error"
                  role="alert"
                >
                  {errors.privacyAccepted}
                </span>
              )}
            </div>

            {/* Submission Status Notice */}
            {submissionStatus === "error" && (
              <div
                className="tour-inquiry__notice tour-inquiry__notice--info"
                role="alert"
              >
                <div className="tour-inquiry__notice-icon">
                  <AlertCircle
                    size={20}
                    className="text-accent tour-inquiry__accent"
                  />
                </div>
                <div className="tour-inquiry__notice-text">
                  <strong>{t("inquiry.error_title", { ns: "forms" })}:</strong>
                  <p>
                    {t("inquiry.error_desc", { ns: "forms" })}{" "}
                    {t("inquiry.error_contact_us", { ns: "forms" })}
                  </p>
                  <div className="tour-inquiry__notice-actions">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tour-inquiry__direct-btn tour-inquiry__direct-btn--whatsapp"
                    >
                      <MessageCircle size={16} />
                      <span>{t("inquiry.btn_whatsapp", { ns: "forms" })}</span>
                    </a>
                    <a href={mailtoUrl} className="tour-inquiry__direct-btn">
                      <Mail size={16} />
                      <span>
                        {t("contact.btn_email", {
                          ns: "forms",
                          defaultValue: "Enviar por Email",
                        })}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {submissionStatus === "success" && (
              <div
                className="tour-inquiry__notice tour-inquiry__notice--success"
                role="status"
              >
                <CheckCircle size={20} className="text-success" />
                <p>{t("inquiry.success_desc", { ns: "forms" })}</p>
              </div>
            )}

            {/* Submit Action */}
            <div className="tour-inquiry__actions">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                rightIcon={
                  isSubmitting ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Send size={18} />
                  )
                }
                className="tour-inquiry__submit-btn"
              >
                {isSubmitting
                  ? t("inquiry.submitting_btn", { ns: "forms" })
                  : t("inquiry.submit_btn", { ns: "forms" })}
              </Button>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
