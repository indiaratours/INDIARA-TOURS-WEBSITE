import { useTranslation } from "react-i18next";
import {
  MessageSquareText,
  FileCheck,
  MapPinCheck,
  SmilePlus,
} from "lucide-react";
import Container from "../ui/Container";
import { IMAGE_ASSETS } from "../../data/images/imageAssets";

const ICON_MAP = {
  MessageSquareText,
  FileCheck,
  MapPinCheck,
  SmilePlus,
};

/**
 * AboutApproach - Cómo Organizamos Tu Viaje
 * Step-by-step roadmap demonstrating how we turn travel ideas into seamless reality.
 * Powered completely by src/locales/{lang}/about.json.
 */
export default function AboutApproach() {
  const { t } = useTranslation("about");
  const approachImage = IMAGE_ASSETS.editorial.aboutApproach;
  const steps = t("approach.steps", { returnObjects: true }) || [];

  return (
    <section className="about-approach" aria-labelledby="about-approach-title">
      <Container size="xl" className="about-approach__container">
        <div className="about-approach__grid">
          {/* Visual Showcase */}
          <div className="about-approach__visual">
            <div className="about-approach__image-box">
              {approachImage?.src && (
                <img
                  src={approachImage.src}
                  alt={approachImage.alt}
                  className="about-approach__img"
                  loading="lazy"
                />
              )}
              <div className="about-approach__overlay-tag">
                <span className="about-approach__tag-title">
                  {t("approach.tag_title")}
                </span>
                <span className="about-approach__tag-desc">
                  {t("approach.tag_desc")}
                </span>
              </div>
            </div>
          </div>

          {/* Steps Timeline */}
          <div className="about-approach__content">
            <span className="about-section-eyebrow">
              {t("approach.eyebrow")}
            </span>
            <h2 id="about-approach-title" className="about-approach__title">
              {t("approach.title")}
            </h2>
            <p className="about-approach__lead">{t("approach.lead")}</p>

            <div className="about-approach__steps">
              {Array.isArray(steps) &&
                steps.map((st) => {
                  const Icon = ICON_MAP[st.icon] || MessageSquareText;
                  return (
                    <div key={st.number} className="about-approach__step-item">
                      <div className="about-approach__step-num-wrap">
                        <span className="about-approach__step-num">
                          {st.number}
                        </span>
                      </div>
                      <div className="about-approach__step-body">
                        <div className="about-approach__step-heading">
                          <Icon
                            size={18}
                            className="text-accent"
                            aria-hidden="true"
                          />
                          <h3 className="about-approach__step-title">
                            {st.title}
                          </h3>
                        </div>
                        <p className="about-approach__step-desc">
                          {st.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
