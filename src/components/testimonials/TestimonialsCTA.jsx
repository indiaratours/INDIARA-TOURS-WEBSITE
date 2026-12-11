import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../hooks/useLanguage";

/**
 * TestimonialsCTA
 * Bottom call-to-action banner inspiring travelers to create their own travel story.
 */
export const TestimonialsCTA = () => {
  const { t } = useTranslation("testimonials");
  const { getLocalizedPath } = useLanguage();

  return (
    <section
      className="testimonials-cta"
      aria-labelledby="testimonials-cta-title"
    >
      <div className="testimonials-cta__container">
        <div className="testimonials-cta__badge">
          <Sparkles size={14} aria-hidden="true" />
          <span>{t("cta.eyebrow")}</span>
        </div>

        <h2 id="testimonials-cta-title" className="testimonials-cta__title">
          {t("cta.title")}
        </h2>

        <p className="testimonials-cta__text">{t("cta.description")}</p>

        <div className="testimonials-cta__actions">
          <Link
            to={getLocalizedPath("/packages")}
            className="btn btn-primary btn-lg"
          >
            <span>
              {t("cta.btn_packages", {
                defaultValue: "Ver Paquetes Recomendados",
              })}
            </span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link
            to={getLocalizedPath("/contact")}
            className="btn btn-secondary btn-lg"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>{t("cta.btn_contact")}</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCTA;
