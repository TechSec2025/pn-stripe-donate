# CŪRŌ Concierge website

A static, single-page site, ready to host anywhere: Netlify, Vercel, Cloudflare Pages, GitHub Pages or Squarespace/Wix custom code. No build step.

| File | Purpose |
|---|---|
| `index.html` | The site: content, styling, schema.org structured data (LocalBusiness, services, pricing, FAQ) |
| `robots.txt` | Lets search engines and AI answer engines crawl the site |
| `sitemap.xml` | Submit this in Google Search Console and Bing Webmaster Tools |
| `llms.txt` | Plain-language summary for AI assistants (ChatGPT, Claude, Perplexity) |
| `favicon.svg` | Browser tab icon |

## Before launch: replace these placeholders

| Placeholder | Where it appears |
|---|---|
| `(561) 555-0142` / `+15615550142` / `+1-561-555-0142` | index.html (header, contact, footer, schema), llms.txt |
| `office@curoconcierge.com` | index.html, llms.txt |
| `https://www.curoconcierge.com` | index.html, robots.txt, sitemap.xml, llms.txt |
| `https://formspree.io/f/your-form-id` | Inquiry form. Create a free Formspree form (or similar) and paste its URL. Until then the form opens an email draft. |
| `og-image.jpg` | Add a 1200×630 image for link previews in texts and social posts |

A find-and-replace across the folder handles each one.

## After launch (SEO / AEO checklist)
1. Create a **Google Business Profile** with the same name, phone and website, category "Concierge service". This matters more than anything else for local search.
2. Verify the domain in **Google Search Console** and **Bing Webmaster Tools** and submit `sitemap.xml`. Bing also feeds ChatGPT search and Copilot.
3. Test the structured data at https://search.google.com/test/rich-results.
4. Keep the name, phone and address identical everywhere you are listed (Google, Apple Maps, Yelp, LinkedIn, chambers of commerce).
5. Ask satisfied families for Google reviews.
