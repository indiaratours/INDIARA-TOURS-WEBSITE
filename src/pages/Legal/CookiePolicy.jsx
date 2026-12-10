import { useTranslation } from 'react-i18next';
import { Cookie } from 'lucide-react';
import LegalPageLayout from './LegalPageLayout';

/**
 * CookiePolicyPage - Política de Cookies
 * Transparent disclosure of cookies and user consent preferences.
 * Powered completely by src/locales/{lang}/legal.json.
 */
export default function CookiePolicyPage() {
  const { t } = useTranslation('legal');
  const articles = t('cookie.articles', { returnObjects: true }) || [];

  return (
    <LegalPageLayout
      title={t('cookie.title')}
      subtitle={t('cookie.subtitle')}
      seoTitle={t('cookie.seo_title')}
      seoDesc={t('cookie.seo_desc')}
      icon={Cookie}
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
