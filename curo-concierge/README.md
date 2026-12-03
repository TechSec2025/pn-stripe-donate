# CŪRŌ Concierge website

A single-page site with an AI digital concierge that answers visitors' questions and recommends the right tier and services. Built for **Vercel** (free tier works): the page is static and the concierge runs as one small serverless function. No build step.

## Pages and how to edit them

The home page is `index.html`. Each service category has its own page, generated from `content/pages.mjs`:

- `estate-household-management.html`: Household, Estate & Lifestyle Operations
- `private-aviation-yacht-travel.html`: Travel & Mobility Operations
- `concierge-medical-coordination.html`: Concierge Medical & Wellness Coordination
- `security-risk-management.html`: Security & Risk Management Integration
- `property-protection-hurricane-preparedness.html`: Property Protection
- `relocation-south-florida.html`: New to South Florida

To change wording on a service page, or the shared header, footer and chat, edit `content/pages.mjs` or `build.mjs`, then run `node build.mjs`. It rewrites the service pages, the header, footer and chat in `index.html`, and `sitemap.xml`. Styles live in `assets/site.css`; shared behaviour in `assets/site.js`.

## Deploy (about 10 minutes)
1. Get a Claude API key at https://console.anthropic.com (Settings → API keys) and add billing credit.
2. At https://vercel.com, choose **Add New → Project**, import this repository and set **Root Directory** to `curo-concierge`.
3. Under **Environment Variables**, add `ANTHROPIC_API_KEY` with your key. Optionally add `ALLOWED_ORIGINS` = `https://www.curoconcierge.com` so only your site can use the concierge.
4. Deploy, then connect your domain under **Settings → Domains**.
5. Recommended: in Vercel **Firewall**, add a rate-limit rule on `/api/concierge` (for example 20 requests per minute per IP) to protect against abuse.

## The digital concierge
| File | Purpose |
|---|---|
| `api/_knowledge.js` | **Everything the concierge knows and how it behaves**: services, prices, tone, rules. Edit this to change its answers. |
| `api/concierge.js` | The API route the chat window calls. Sends the conversation to Claude and returns a reply, an optional recommendation card and suggested follow-ups. |

- It answers only from the facts in `_knowledge.js` and sends people to the consultation form or phone. It cannot book or take payments, and it is told never to invent prices, providers or credentials.
- When it recommends a tier, a card appears in the chat. One click fills the consultation form with that tier, the matching services and a summary of what the visitor asked.
- Cost: each reply is a few thousand tokens. At current Claude API prices that is roughly 1–3 cents per message; watch usage at console.anthropic.com and set a monthly spend limit there.
- If the AI is unavailable, the chat shows the office phone number and the form instead of an error.

| File | Purpose |
|---|---|
| `index.html` | The site: content, styling, chat window, schema.org structured data (LocalBusiness, services, pricing, FAQ) |
| `robots.txt` | Lets search engines and AI answer engines crawl the site |
| `sitemap.xml` | Submit this in Google Search Console and Bing Webmaster Tools |
| `llms.txt` | Plain-language summary for AI assistants (ChatGPT, Claude, Perplexity) |
| `favicon.svg` | Browser tab icon |

## Before launch: replace these placeholders

| Placeholder | Where it appears |
|---|---|
| `(561) 555-0142` / `+15615550142` / `+1-561-555-0142` | index.html (header, contact, footer, chat, schema), llms.txt, api/_knowledge.js, api/concierge.js |
| `office@curoconcierge.com` | index.html, llms.txt, api/_knowledge.js, api/concierge.js |
| `https://www.curoconcierge.com` | index.html, robots.txt, sitemap.xml, llms.txt |
| `https://formspree.io/f/your-form-id` | Inquiry form. Create a free Formspree form (or similar) and paste its URL. Until then the form opens an email draft. |
| `images/` | Stock photos from Unsplash (see `images/CREDITS.md`). Swap in your own photography by keeping the same file names. |

A find-and-replace across the folder handles each one.

## After launch (SEO / AEO checklist)
1. Create a **Google Business Profile** with the same name, phone and website, category "Concierge service". This matters more than anything else for local search.
2. Verify the domain in **Google Search Console** and **Bing Webmaster Tools** and submit `sitemap.xml`. Bing also feeds ChatGPT search and Copilot.
3. Test the structured data at https://search.google.com/test/rich-results.
4. Keep the name, phone and address identical everywhere you are listed (Google, Apple Maps, Yelp, LinkedIn, chambers of commerce).
5. Ask satisfied families for Google reviews.
