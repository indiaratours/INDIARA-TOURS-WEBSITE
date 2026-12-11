import { Link } from "react-router-dom";
import { Compass, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../hooks/useLanguage";
import Container from "../ui/Container";

/**
 * ContactCTA - Closing Banner Linking to Packages Listing
 */
export default function ContactCTA() {
  const { t } = useTranslation("contact");
  const { getLocalizedPath } = useLanguage();

  return (
    <section className="contact-cta" aria-labelledby="contact-cta-title">
      <Container size="lg" className="contact-cta__container">
        <div className="contact-cta__badge">
          <Compass size={14} className="text-accent" aria-hidden="true" />
          <span>{t("cta.eyebrow")}</span>
        </div>

        <h2 id="contact-cta-title" className="contact-cta__title">
          {t("cta.title")}
        </h2>

        <p className="contact-cta__text">{t("cta.description")}</p>

        <div className="contact-cta__actions">
          <Link
            to={getLocalizedPath("/packages")}
            className="btn btn-primary btn-lg"
          >
            <span>{t("cta.btn_packages")}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
