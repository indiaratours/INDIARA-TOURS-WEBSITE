import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Container from '../../components/ui/Container';
import {
  ContactHero,
  ContactInfoCards,
  ContactForm,
  ContactCTA
} from '../../components/contact';
import { useSEO } from '../../hooks/useSEO';
import './Contact.css';

/**
 * ContactPage (Phase 11 / Phase 14)
 * Complete contact hub with info cards, direct email/WhatsApp links,
 * dedicated contact form with client validation and graceful fallback handling,
 * and packages discovery CTA.
 */
export default function ContactPage() {
  const { t } = useTranslation('contact');

  useSEO({
    title: t('seo.title'),
    description: t('seo.description'),
    canonicalPath: '/contact'
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main className="contact-page" id="main-content">
      {/* 1. Cinematic Hero Header */}
      <ContactHero />

      {/* 2. Main Section: Contact Channels & Dedicated Form */}
      <section className="contact-main-section" aria-label="Información de contacto y formulario">
        <Container size="xl">
          {/* Quick Contact Cards */}
          <ContactInfoCards />

          {/* Dedicated Contact Form */}
          <ContactForm />
        </Container>
      </section>

      {/* 3. Closing Packages CTA */}
      <ContactCTA />
    </main>
  );
}
