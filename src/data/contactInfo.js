/**
 * Indiara Tours - Centralized Contact, Brand & Social Configuration
 * Single source of truth for all contact details, domain, and social profiles.
 */

const PRIMARY_PHONE = {
  id: "primary",
  display: "+91 9630382854",
  callable: "+919630382854",
  whatsappNumber: "+919630382854",
  supportsCall: true,
  supportsWhatsApp: true,
};

/**
 * To add another phone number in the future, simply append a new object
 * to `PHONES` with `id`, `display`, `callable`, and optional `whatsappNumber`.
 * All components (Footer, Contact cards, WhatsApp links) read from this list.
 */
const PHONES = [PRIMARY_PHONE];

export const CONTACT_INFO = {
  brandName: "Indiara Tours",
  domain: "https://www.indiaratours.com",
  tagline:
    "Viajes privados y personalizados por la India en español, inglés, francés y alemán.",

  // Primary Email
  email: "indiaratours@gmail.com",

  // Scalable Phone List & Primary Aliases
  phones: PHONES,
  phone: PRIMARY_PHONE.callable,
  phoneDisplay: PRIMARY_PHONE.display,
  phoneCallable: PRIMARY_PHONE.callable,

  // WhatsApp Configuration (uses primary WhatsApp-enabled phone)
  whatsapp: {
    number: PRIMARY_PHONE.whatsappNumber,
    defaultMessage:
      "Hola Indiara Tours, deseo recibir información sobre sus viajes privados por la India.",
    isVerifiedNumber: true,
  },

  // Physical / Corporate Address
  location: {
    city: "Khajuraho",
    state: "Madhya Pradesh",
    country: "India",
    fullAddress: "Khajuraho, Madhya Pradesh, India",
    note: "Atención personalizada para viajeros internacionales",
  },

  // Social Media Profiles
  // Leave `url` empty ("") until the verified profile URL is ready.
  // Icons are rendered automatically ONLY when `url` is a non-empty string.
  socials: [
    {
      id: "instagram",
      name: "Instagram",
      url: "",
    },
    {
      id: "google-business",
      name: "Google Business Profile",
      url: "",
    },
    {
      id: "tripadvisor",
      name: "Tripadvisor",
      url: "",
    },
  ],
};

/**
 * Helper to build a clean wa.me link from the centralized WhatsApp number.
 */
export const buildWhatsAppUrl = (
  message = CONTACT_INFO.whatsapp.defaultMessage,
  phoneNumber = CONTACT_INFO.whatsapp.number,
) => {
  const cleanNumber = String(phoneNumber || "").replace(/[^\d]/g, "");
  const encodedMsg = encodeURIComponent(message || "");
  return `https://wa.me/${cleanNumber}?text=${encodedMsg}`;
};
