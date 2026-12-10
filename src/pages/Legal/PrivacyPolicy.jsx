import { useTranslation } from 'react-i18next';
import { ShieldCheck } from 'lucide-react';
import LegalPageLayout from './LegalPageLayout';

/**
 * PrivacyPolicyPage - Política de Privacidad
 * Adaptada al RGPD (UE 2016/679) y normativa internacional de protección de datos.
 * Powered completely by src/locales/{lang}/legal.json.
 */
export default function PrivacyPolicyPage() {
  const { t } = useTranslation('legal');
  const articles = t('privacy.articles', { returnObjects: true }) || [];

  return (
    <LegalPageLayout
      title={t('privacy.title')}
      subtitle={t('privacy.subtitle')}
      seoTitle={t('privacy.seo_title')}
      seoDesc={t('privacy.seo_desc')}
      icon={ShieldCheck}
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
