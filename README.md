# India con Sky

Premium international tours and travel web platform dedicated to Spanish-speaking travelers visiting India with private guides, curated itineraries, and personalized concierge services.

---

## 1. Project Overview

- **Brand:** India con Sky
- **Default Language:** Spanish (`es`)
- **Supported Languages:** Spanish (ES), English (EN), French (FR), German (DE)
- **Deployment Platform:** Vercel
- **Primary Market:** International travelers seeking luxury, cultural, and spiritual journeys across India.

---

## 2. Technologies Confirmed

- **Frontend Core:** React 19 + Vite 8
- **Language:** JavaScript (JSX)
- **Routing:** React Router DOM v7
- **Styling:** Plain CSS only (zero UI/CSS frameworks)
- **Iconography:** Lucide React
- **Serverless Backend:** Vercel Serverless Functions (`/api/*`)
- **Email Dispatch:** Resend API
- **Instant Alerts:** Telegram Bot API
- **Version Control:** Git & GitHub

---

## 3. Project Structure

```text
india-con-sky/
│
├── api/                               # Root Vercel Serverless Functions
│   ├── send-telegram.js               # Telegram bot notifications endpoint
│   └── send-email.js                  # Resend email notifications endpoint
│
├── public/                            # Static public web assets
│   ├── images/
│   │   ├── hero/
│   │   ├── tours/
│   │   ├── gallery/
│   │   ├── destinations/
│   │   └── testimonials/
│   ├── videos/
│   ├── favicon.svg                    # SVG brand icon
│   ├── robots.txt                     # Crawler indexing rules
│   └── site.webmanifest               # PWA & browser metadata
│
├── src/                               # Application source code
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   ├── components/
│   │   ├── layout/                    # Layout shells (RootLayout, etc.)
│   │   ├── ui/                        # Reusable UI widgets
│   │   ├── forms/                     # Form elements & controls
│   │   ├── tours/                     # Tour-specific components
│   │   ├── gallery/                   # Gallery & media components
│   │   └── testimonials/              # Review & testimonial widgets
│   ├── pages/
│   │   ├── Home/                      # Main landing page (/)
│   │   ├── Packages/                  # Tour listing page (/packages)
│   │   ├── TourDetails/               # Individual itinerary (/packages/:slug)
│   │   ├── Gallery/                   # Photo gallery (/gallery)
│   │   ├── Testimonials/              # Customer reviews (/testimonials)
│   │   ├── About/                     # Company story (/about)
│   │   ├── Contact/                   # Inquiry & custom trip form (/contact)
│   │   ├── Legal/                     # 6 legal compliance pages
│   │   └── NotFound/                  # 404 Fallback page
│   ├── data/                          # Catalogs, tours data & content models
│   ├── hooks/                         # Custom React hooks
│   ├── lib/                           # Utility libraries & client helpers
│   ├── styles/                        # Modular CSS styles
│   ├── utils/                         # Helper functions & validators
│   ├── App.css                        # App-level styling
│   ├── App.jsx                        # Routing configuration & code splitting
│   ├── index.css                      # Global baseline CSS reset & tokens
│   └── main.jsx                       # Application entry point
│
├── .env.example                       # Environment variables template
├── .gitignore                         # Strict repository exclusions
├── index.html                         # Document root with Spanish SEO tags
├── package.json                       # Project manifests & dependencies
├── vite.config.js                     # Vite build configuration
├── PROJECT_PROGRESS.md                # 15-phase development progress log
└── README.md                          # Project documentation
```

---

## 4. Prerequisites

- **Node.js:** v18.0.0 or later (v22 LTS recommended)
- **Package Manager:** `npm` (v9+) or `pnpm`

---

## 5. Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-org/india-con-sky.git
cd india-con-sky
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start local development server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 4. Build for production
```bash
npm run build
```
Generates optimized code-split production bundles in `dist/`.

### 5. Preview production build locally
```bash
npm run preview
```

### 6. Lint code
```bash
npm run lint
```

---

## 6. Environment & Security Configuration

Copy `.env.example` to `.env` for local configuration (note: `.env` is ignored by Git and must never be committed):

```bash
cp .env.example .env
```

Environment variables:
```env
TELEGRAM_TOKEN=         # Telegram Bot Token (used exclusively in api/)
TELEGRAM_CHAT_ID=       # Telegram Channel/Chat ID (used exclusively in api/)

RESEND_API_KEY=         # Resend API Key for email dispatch (api/)
EMAIL_TO=               # Notification recipient email address
EMAIL_FROM=             # Verified sender email address
```

> **Security Rule:** Sensitive keys are never prefixed with `VITE_` to ensure they are never bundled into client-side JavaScript.

---

## 7. Routing Map

| Route | View | Description |
|---|---|---|
| `/` | `Home` | Landing page with highlights & value propositions |
| `/packages` | `Packages` | Tour catalog with filters |
| `/packages/:slug` | `TourDetails` | Dynamic itinerary with slug validation & fallback |
| `/gallery` | `Gallery` | Photo gallery of India destinations |
| `/testimonials` | `Testimonials` | Client reviews and experiences |
| `/about` | `About` | Company story, guide credentials, and mission |
| `/contact` | `Contact` | Contact & custom travel planning inquiry |
| `/privacy-policy` | `Legal` | Privacy Policy (GDPR / RGPD) |
| `/terms-and-conditions` | `Legal` | General terms and conditions |
| `/cookie-policy` | `Legal` | Cookie policy |
| `/cancellation-policy` | `Legal` | Trip cancellation & refund terms |
| `/booking-conditions` | `Legal` | Booking requirements & terms |
| `/legal-notice` | `Legal` | Legal notice & corporate identification |
| `*` | `NotFound` | 404 error page with navigation shortcuts |

---

## 8. Deployment Overview

- **GitHub:** Source repository hosting.
- **Vercel:** Continuous deployment connected to the Git repository.
  - Vercel automatically builds using `npm run build` and outputs from `dist/`.
  - The root `api/` directory is automatically deployed as serverless functions.
  - Client-side routes are managed via React Router.
