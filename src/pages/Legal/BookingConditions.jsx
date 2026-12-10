import { useTranslation } from 'react-i18next';
import { BookmarkCheck } from 'lucide-react';
import LegalPageLayout from './LegalPageLayout';

/**
 * BookingConditionsPage - Condiciones de Reserva
 * Specific operational requirements for confirming itineraries.
 * Powered completely by src/locales/{lang}/legal.json.
 */
export default function BookingConditionsPage() {
  const { t } = useTranslation('legal');
  const articles = t('booking.articles', { returnObjects: true }) || [];

  return (
    <LegalPageLayout
      title={t('booking.title')}
      subtitle={t('booking.subtitle')}
      seoTitle={t('booking.seo_title')}
      seoDesc={t('booking.seo_desc')}
      icon={BookmarkCheck}
    >
      {Array.isArray(articles) && articles.map((art) => (
        <article key={art.number} className="legal-article">
          <h2 className="legal-article__title">
            <span className="legal-article__number">{art.number}</span>
            <span>{art.title}</span>
          </h2>
          <div className="legal-article__content">
            {art.paragraphs?.map((p, idx) => (
              <p key={idx} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            {art.list && (
              <ul className="legal-article__list">
                {art.list.map((li, idx) => (
                  <li key={idx} dangerouslySetInnerHTML={{ __html: li }} />
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}
    </LegalPageLayout>
  );
}
