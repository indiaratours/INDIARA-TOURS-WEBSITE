import { useTranslation } from 'react-i18next';
import { Scale } from 'lucide-react';
import LegalPageLayout from './LegalPageLayout';

/**
 * LegalNoticePage - Aviso Legal
 * Identification of website operator and regulatory information.
 * Powered completely by src/locales/{lang}/legal.json.
 */
export default function LegalNoticePage() {
  const { t } = useTranslation('legal');
  const articles = t('legal_notice.articles', { returnObjects: true }) || [];

  return (
    <LegalPageLayout
      title={t('legal_notice.title')}
      subtitle={t('legal_notice.subtitle')}
      seoTitle={t('legal_notice.seo_title')}
      seoDesc={t('legal_notice.seo_desc')}
      icon={Scale}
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
