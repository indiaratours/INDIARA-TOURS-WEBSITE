import { useTranslation } from 'react-i18next';
import { CalendarX } from 'lucide-react';
import LegalPageLayout from './LegalPageLayout';

/**
 * CancellationPolicyPage - Cancelaciones y Reembolsos
 * Transparent terms governing trip cancellations, modifications, and refunds.
 * Powered completely by src/locales/{lang}/legal.json.
 */
export default function CancellationPolicyPage() {
  const { t } = useTranslation('legal');
  const articles = t('cancellation.articles', { returnObjects: true }) || [];

  return (
    <LegalPageLayout
      title={t('cancellation.title')}
      subtitle={t('cancellation.subtitle')}
      seoTitle={t('cancellation.seo_title')}
      seoDesc={t('cancellation.seo_desc')}
      icon={CalendarX}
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
