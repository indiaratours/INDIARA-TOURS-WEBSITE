import { useTranslation } from 'react-i18next';
import { FileText } from 'lucide-react';
import LegalPageLayout from './LegalPageLayout';

/**
 * TermsConditionsPage - Términos y Condiciones
 * General contractual conditions and guidelines for services at India con Sky.
 * Powered completely by src/locales/{lang}/legal.json.
 */
export default function TermsConditionsPage() {
  const { t } = useTranslation('legal');
  const articles = t('terms.articles', { returnObjects: true }) || [];

  return (
    <LegalPageLayout
      title={t('terms.title')}
      subtitle={t('terms.subtitle')}
      seoTitle={t('terms.seo_title')}
      seoDesc={t('terms.seo_desc')}
      icon={FileText}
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
