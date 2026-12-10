import { useTranslation } from 'react-i18next';
import { Users2, Shield, HeartHandshake, Compass } from 'lucide-react';
import Container from '../ui/Container';

const ICON_MAP = {
  Compass,
  Shield,
  HeartHandshake
};

/**
 * AboutTeam - Nuestra Red Operativa y Especialistas en Destino
 * Adheres strictly to the zero-fabrication mandate:
 * Presents genuine operational roles without inventing fake personnel profiles.
 * Powered completely by src/locales/{lang}/about.json.
 */
export default function AboutTeam() {
  const { t } = useTranslation('about');
  const pillars = t('team.pillars', { returnObjects: true }) || [];

  return (
    <section className="about-team" aria-labelledby="about-team-title">
      <Container size="xl" className="about-team__container">
        <div className="about-team__header">
          <div className="about-team__badge">
            <Users2 size={14} className="text-accent" aria-hidden="true" />
            <span>{t('team.badge')}</span>
          </div>
          <h2 id="about-team-title" className="about-team__heading">
            {t('team.heading')}
          </h2>
          <p className="about-team__subheading">
            {t('team.subheading')}
          </p>
        </div>

        <div className="about-team__grid">
          {Array.isArray(pillars) && pillars.map((item) => {
            const Icon = ICON_MAP[item.icon] || Compass;
            return (
              <div key={item.role} className="about-team__card">
                <div className="about-team__card-icon-wrap">
                  <Icon size={26} aria-hidden="true" />
                </div>
                <div className="about-team__card-scope">{item.scope}</div>
                <h3 className="about-team__card-role">{item.role}</h3>
                <p className="about-team__card-desc">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="about-team__footer-note">
          <p>{t('team.note')}</p>
        </div>
      </Container>
    </section>
  );
}
