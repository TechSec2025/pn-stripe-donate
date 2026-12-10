# MCM Estate Services website (mock site for Chris Milu)

A coastal luxury site for Christopher M. Milu's estate management firm, built from the CŪRŌ Concierge template. It has an AI assistant called **Q** that answers visitors' questions, and a **client portal** where homeowners, assistants and chiefs of staff request services and see everything done at their properties. Built for **Vercel** (free tier works): static pages plus two small serverless functions. No build step needed to deploy.

Wording comes from Chris's current site (chrismilu.com): his services, the Oversee / Manage / Maintain pillars, his bio, NHWA membership and areas served.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home page (hand-written; header, footer and chat are refreshed by `build.mjs`) |
| `home-watch-palm-beach.html` | Home Care & Home Watch |
| `estate-home-management.html` | Estate & Home Management |
| `hurricane-emergency-planning.html` | Emergency Response & Planning (hurricane binders, ERPs) |
| `estate-manager-consulting.html` | Consulting & Training for estate managers |
| `portal.html` | Client portal (behaviour in `assets/portal.js`) |

Service page wording lives in `content/pages.mjs`. After editing it or `build.mjs`, run `node build.mjs`. Styles are in `assets/site.css`; shared behaviour in `assets/site.js`. The logo is `images/logo-mark.svg` (emblem) plus the MCM wordmark set in Cormorant Garamond; `favicon.svg` is the small version.

To make a preview copy that runs Q inside a Claude artifact: `node build.mjs --preview /tmp/mcm-preview`.

## Q, the AI assistant

| File | Purpose |
|---|---|
| `api/_knowledge.js` | Everything Q knows and how it behaves. Edit this to change its answers. |
| `api/concierge.js` | The API route the chat window calls (`/api/concierge`). |
| `api/portal.js` | Q inside the portal, answering a signed-in client's questions from their own records. |

Q answers only from the facts in `_knowledge.js`, never quotes prices, and sends people to the consultation form. If the AI is unavailable, the chat shows Chris's email and the form instead of an error.

## Client portal

Built to be quick for a busy owner or chief of staff: pick the property, tap what you need (home check, repair, vendor visit, guests or arrival, car service, storm prep, shopping or errand, question), choose when, add a line, send. Tabs show the schedule, work done, invoices (paid and due), requests and their status, vehicles and service history, and household preferences. Q can answer questions like "when is the next visit at Jupiter Island?" from the client's own records.

Until it is connected the portal runs in **demo mode** with an example client (the made-up Whitmore family), viewable as the homeowner or as their chief of staff. Nothing leaves the browser.

**Go live:**
1. Create a project at supabase.com, then SQL Editor → paste `supabase/schema.sql` → Run.
2. Authentication → URL Configuration: Site URL `https://www.chrismilu.com`, redirect `https://www.chrismilu.com/portal.html`. Accounts are invite-only: add each person under Authentication → Users, then a row in `client_members` linking them to their client.
3. Put the Project URL and `anon` key in `assets/portal-config.js`, and set `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `ANTHROPIC_API_KEY` in Vercel.
4. Alerts to Chris: Database → Webhooks on INSERT into `requests`, sent to email or text (Zapier, Make, Resend or Twilio).
5. Chris's team fills in `properties`, `schedule`, `work_log`, `invoices`, `open_items` and `vehicles` from the Table Editor, and updates each request's `status` and `note`.

## Before launch: placeholders and guesses to confirm with Chris

| Item | Notes |
|---|---|
| `(561) 555-0187` | Placeholder phone: none is published on his current site. |
| `https://formspree.io/f/your-form-id` | Consultation form. Until set, the form opens an email draft to chris.m.milu@gmail.com. |
| Domain `https://www.chrismilu.com` | Used in canonical links, schema and sitemap. |
| Testimonial | Home page shows a short summary of Tom B.'s review; paste his exact words from the current site. |
| Moves, trip planning, vehicles, season readiness | Added to Q's knowledge and the portal at Trent's request; confirm Chris offers each. |
| "Hobe Sound and Stuart northward" | Wording for the Treasure Coast card is a guess. |
| Photos | Stock photos reused from the CŪRŌ build (Unsplash). Replace with Chris's own photography when possible. |
| Portal example data | All names, dates and records in demo mode are made up. |

## SEO and AEO (answer engines)

- Every page has a short title, meta description, canonical URL, Open Graph card and JSON-LD:
  the business (ProfessionalService/LocalBusiness), Chris (Person), the website, each Service,
  breadcrumbs and FAQPage. Content lives in `content/pages.mjs`, `content/areas.mjs` and `content/faqs.mjs`.
- `faq.html`: 31 questions grouped by topic. Each answer opens with a direct, quotable sentence.
- Area pages: Palm Beach Island, Jupiter Island and the Treasure Coast, each with a one-paragraph answer.
- `sitemap.xml`, `robots.txt` (search and AI crawlers allowed, portal blocked) and `llms.txt` are generated by `node build.mjs`.

### Going live on chrismilu.com (after Chris signs off)
1. Confirm the real phone number in `content/pages.mjs` (the current one is a placeholder).
2. Deploy this folder (not the mock copy) to chrismilu.com. Pages already say `index, follow`.
3. Add the site in Google Search Console and Bing Webmaster Tools and submit `https://www.chrismilu.com/sitemap.xml`.
4. Create or claim the Google Business Profile for MCM Estate Services (service-area business, no public address).

### The shareable mock
`node build.mjs --mock <outdir> <base-url>` writes a static copy that is hidden from search
(`noindex, nofollow` on every page and `Disallow: /` in robots.txt). It is published on the `gh-pages` branch.
