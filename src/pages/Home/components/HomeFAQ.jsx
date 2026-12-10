import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Container from '../../../components/ui/Container';
import SectionHeading from '../../../components/ui/SectionHeading';

/**
 * Section 08: Home Page FAQ
 * Accessible accordion answering the 5 most common traveler inquiries.
 * Exclusive to the homepage per project specifications.
 */
export default function HomeFAQ() {
  const { t } = useTranslation('home');
  const [openIndex, setOpenIndex] = useState(0); // Open first item by default

  const faqItems = t('faq.items', { returnObjects: true }) || [];

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <Container size="md">
        <SectionHeading
          eyebrow={t('faq.eyebrow')}
          title={t('faq.title')}
          description={t('faq.description')}
          id="faq-heading"
          align="center"
        />

        <div className="faq-accordion" role="region" aria-label="Lista de preguntas frecuentes">
          {Array.isArray(faqItems) && faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-btn-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={index}
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
              >
                <button
                  type="button"
                  id={buttonId}
                  className="faq-item__trigger"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="faq-item__trigger-left">
                    <HelpCircle size={18} className="faq-item__icon" aria-hidden="true" />
                    <span className="faq-item__question">{item.question}</span>
                  </span>
                  <span className="faq-item__chevron-wrap" aria-hidden="true">
                    <ChevronDown size={18} className="faq-item__chevron" />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-item__panel"
                  hidden={!isOpen}
                >
                  <div className="faq-item__answer">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

