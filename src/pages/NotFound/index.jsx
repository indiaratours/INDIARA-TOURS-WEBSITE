import { Compass, Home, ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Button from '../../components/ui/Button';
import { useSEO } from '../../hooks/useSEO';

export default function NotFoundPage() {
  const { t } = useTranslation('notFound');
  const { getLocalizedPath } = useLanguage();

  useSEO({
    title: t('seo_title'),
    description: t('seo_desc')
  });

  return (
    <div className="page-container not-found-page">
      <div className="not-found-code">{t('code')}</div>
      <div className="page-header">
        <Compass className="page-icon text-muted" size={40} />
        <h1>{t('title')}</h1>
      </div>
      <p className="page-lead">
        {t('lead')}
      </p>
      <div className="action-row">
        <Button to={getLocalizedPath('/')} variant="primary" leftIcon={<Home size={16} />}>
          {t('btn_home')}
        </Button>
        <Button to={getLocalizedPath('/packages')} variant="secondary" leftIcon={<ArrowLeft size={16} />}>
          {t('btn_packages')}
        </Button>
      </div>
    </div>
  );
}
