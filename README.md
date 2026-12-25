# VisaBridge Consultancy

A complete, realistic visa-consultancy website for an original fictional brand based in
Banani, Dhaka — student, work, visit, business and family visas for 14 destinations.
Static HTML/CSS/JS, ready for GitHub Pages. No build step: open `index.html` or serve
the folder with any static server.

## Pages

| Page | What it does |
|---|---|
| `index.html` | Hero with 60-second eligibility quick-check, stats, popular destinations, services, 5-step process, success stories, consultants, FAQ preview, CTA |
| `destinations.html` | All 14 destinations with search, region / visa-type / fee / processing-time filters, 6 sorts, wishlist hearts, compare up to 3 |
| `destination.html?id=…` | Detail page: visa types, requirements / documents / process / fees tabs, sticky apply panel, specialists, related destinations |
| `eligibility.html` | 5-step scored assessment (destination, purpose, age, education, experience, language, funds, travel history, refusals) with band, notes and recommended routes |
| `checklist.html` | Document checklist builder by destination + visa type + applicant profile, tick-off progress %, saved state, print view |
| `apply.html` | 5-step booking flow: package → consultant + date/time slots → applicant details → add-ons, promo codes (`BRIDGE10`, `WELCOME1000`), 30% deposit or full payment via bKash / Nagad / card → `VB-YYYY-XXXXXX` confirmation ticket |
| `consultants.html` | 6 consultant profiles with ratings, languages, specialisations and booking buttons |
| `pricing.html` | Essential / Complete / Premium packages, feature comparison table, add-ons, current offers |
| `success.html` | 9 client stories with destination / visa-type filters and sorting |
| `about.html`, `contact.html`, `faq.html` | Company story and values; validated contact form with saved messages; searchable FAQ accordion |
| `search.html` | Site-wide search across destinations, consultants, packages and FAQs |
| `login.html`, `signup.html`, `forgot.html` | Local account system with salted-hash passwords and a 6-digit reset-code flow |
| `dashboard.html` | Applications & appointments, eligibility results, checklist progress, wishlist, BridgePoints with levels, profile editing, notifications |

## Data & state

- **14 destinations** (Canada, UK, USA, Australia, Germany, Japan, South Korea, Malaysia,
  Thailand, Singapore, UAE, France/Schengen, New Zealand, Ireland), each with visa
  categories, consultancy fee in BDT, indicative government fee, processing days, recent
  success rate, requirements, document list and process steps.
- **6 consultants, 9 success stories, 3 packages, 6 add-ons, 10 FAQs.**
- Everything persists in `localStorage` (keys prefixed `vb_`): account, session,
  bookings, eligibility results, checklist ticks, wishlist, compare list, contact
  messages, notifications, BridgePoints and dark/light theme.
- Passwords are stored only as a salted hash in the browser — never in plain text and
  never sent anywhere. Payment methods are presented as booking options; no real
  payment is processed by this static site.

## Honesty notes

The site never promises visa approval. The footer, eligibility result, destination
pages, pricing page and signup flow all state clearly that final decisions rest with
the respective embassies and immigration authorities, and that fees, timelines and
success rates are indicative. VisaBridge Consultancy is an original fictional brand;
no real company or government service is impersonated.

## Design

Deep navy + teal/cyan with a warm amber accent, trust-focused consultancy layout,
fully responsive, dark/light theme toggle persisted across visits, toast
notifications, form validation with inline errors, print-friendly checklist and
confirmation ticket.

## Images

22 real photographs downloaded from Pexels under the Pexels License and stored locally
in `images/` (no hotlinking). Sources and sizes are listed in `images/SOURCES.md`.
