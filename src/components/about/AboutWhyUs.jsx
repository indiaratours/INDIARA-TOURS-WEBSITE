import { useTranslation } from "react-i18next";
import {
  Languages,
  Car,
  Building2,
  Headphones,
  CheckCircle2,
} from "lucide-react";
import Container from "../ui/Container";

const ICON_MAP = {
  Languages,
  Car,
  Building2,
  Headphones,
};

/**
 * AboutWhyUs - Por Qué Viajar con India con Sky
 * Clear comparison and key advantages of choosing our private travel agency.
 * Powered completely by src/locales/{lang}/about.json.
 */
export default function AboutWhyUs() {
  const { t } = useTranslation("about");
  const reasons = t("why_us.reasons", { returnObjects: true }) || [];
  const checkpoints = t("why_us.checkpoints", { returnObjects: true }) || [];

  return (
    <section className="about-why" aria-labelledby="about-why-title">
      <Container size="xl" className="about-why__container">
        <div className="about-why__header">
          <span className="about-section-eyebrow">{t("why_us.eyebrow")}</span>
          <h2 id="about-why-title" className="about-why__heading">
            {t("why_us.heading")}
          </h2>
          <p className="about-why__subheading">{t("why_us.subheading")}</p>
        </div>

        <div className="about-why__grid">
          {Array.isArray(reasons) &&
            reasons.map((item) => {
              const Icon = ICON_MAP[item.icon] || Languages;
              return (
                <div key={item.title} className="about-why__card">
                  <div className="about-why__card-icon">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <div className="about-why__card-body">
                    <h3 className="about-why__card-title">{item.title}</h3>
                    <p className="about-why__card-desc">{item.description}</p>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Feature Checkpoints Strip */}
        <div className="about-why__checklist">
          {Array.isArray(checkpoints) &&
            checkpoints.map((cp, idx) => (
              <div key={idx} className="about-why__check-item">
                <CheckCircle2
                  size={16}
                  className="text-accent"
                  aria-hidden="true"
                />
                <span>{cp}</span>
              </div>
            ))}
        </div>
      </Container>
    </section>
  );
}
