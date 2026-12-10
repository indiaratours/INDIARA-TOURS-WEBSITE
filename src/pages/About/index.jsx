import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AboutHero,
  AboutStory,
  AboutMissionVision,
  AboutValues,
  AboutWhyUs,
  AboutApproach,
  AboutTeam,
  AboutCTA
} from '../../components/about';
import { useSEO } from '../../hooks/useSEO';
import './About.css';

/**
 * AboutPage (Phase 10 / Phase 14)
 * Comprehensive, cinematic brand page for India con Sky.
 * Presents origin narrative, mission & vision, core values, competitive differentiation,
 * structured 4-step approach, verified ground network, and closing CTA.
 */
export default function AboutPage() {
  const { t } = useTranslation('about');

  useSEO({
    title: t('seo.title'),
    description: t('seo.description'),
    canonicalPath: '/about'
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main className="about-page" id="main-content">
      {/* 1. Cinematic Hero Header */}
      <AboutHero />

      {/* 2. Our Story / Nuestra Historia */}
      <AboutStory />

      {/* 3. Mission & Vision */}
      <AboutMissionVision />

      {/* 4. Core Values */}
      <AboutValues />

      {/* 5. Why Choose Us */}
      <AboutWhyUs />

      {/* 6. How We Organize Your Trip */}
      <AboutApproach />

      {/* 7. Ground Network & Team Philosophy */}
      <AboutTeam />

      {/* 8. Closing Call to Action */}
      <AboutCTA />
    </main>
  );
}
