# Ocean & Olive Co.: SEO + AEO setup for Squarespace

**SEO** helps Google rank the site. **AEO** (answer engine optimization) helps ChatGPT, Google AI Overviews, Perplexity and Siri quote Ocean & Olive when someone asks, for example, "who does charcuterie boards in Palm Beach?"

Both depend on the same things: clear facts, consistent business details, FAQ-style answers and structured data. Every step below is done inside Squarespace or Google, and no developer is needed.

---

## 1. Paste in the ready-made code (10 minutes)

| File | Where it goes |
|---|---|
| `1-site-header-code-injection.html` | **Settings → Advanced → Code Injection → Header**. It tells Google the business name, location, phone, service area, Instagram/Facebook and full menu with prices. |
| `2-faq-page-code-block.html` | Create a new page called **FAQ** with URL slug **/faq**, add a **Code** block, and paste the file. It contains all 21 questions plus FAQ structured data. Add the page to the main navigation. |

Code Injection requires a Squarespace **Core** plan or higher.

After publishing, test both pages at **https://search.google.com/test/rich-results**.

To change an answer later, edit `ocean-and-olive/tools/build_seo.py` and run `python3 ocean-and-olive/tools/build_seo.py`. That regenerates every file so the page and the structured data always match.

## 2. Page titles and descriptions

These go in each page's **gear icon → SEO** tab.

| Page | SEO title | SEO description |
|---|---|---|
| Home | Ocean & Olive Co. \| Charcuterie Boards & Grazing Tables in Palm Beach, FL | Handcrafted charcuterie boards, boxes, petite cups, grazing tables and The Olive Cart in Jupiter and Palm Beach, FL. Artisan cheeses, premium cured meats and fresh seasonal fruit. Order online. |
| Our Selections (/selections) | Order Charcuterie Boards Online \| Palm Beach & Jupiter, FL \| Ocean & Olive | Charcuterie boards from $34, petite cups from $9 and mini boxes for gifting. Handcrafted in Jupiter, FL and delivered across Palm Beach. |
| FAQ (/faq) | Charcuterie FAQ: Sizes, Prices & Delivery \| Ocean & Olive Co., Palm Beach | Answers about ordering charcuterie boards, grazing tables and The Olive Cart in Palm Beach and Jupiter, FL: board sizes, prices from $34, servings per person, delivery and gifts. |
| Contact (/contact) | Book Charcuterie or a Grazing Table \| Ocean & Olive Co., Palm Beach | Plan a grazing table, The Olive Cart or custom charcuterie for your wedding, shower or corporate event in Palm Beach and South Florida. Quotes within 24–48 hours. |
| Coastal Grazing Club | Gift Cards & Coastal Grazing Club Tee \| Ocean & Olive Co. | Digital charcuterie gift cards from $25 and the Coastal Grazing Club tee. |

Also set the site-wide defaults under **Settings → Marketing → SEO**:
- **Site title:** "Ocean & Olive Co."
- **Search engine description:** use the Home description above.

## 3. Product pages

Each product has its own **SEO** tab. Use the pattern:
**"[Product] – Charcuterie for [N] | Palm Beach | Ocean & Olive"**

For example: "King Tide Board – Large Charcuterie Board for 10–12 | Palm Beach | Ocean & Olive".

Fix these at the same time:
- **Coastal Classic Box:** the title says "Serves 2–4" but the description says "4–6". Pick one.
- **Grazing Table:** it shows **$0.00**. Hide the price or switch it to a form-only page.
- **Product URLs:** rename unclear slugs under **product → SEO → URL**. For example, `/selections/p/product-2-5c6mb-j8mng-ktny2` should become `/selections/p/grazing-table-palm-beach`. Squarespace offers to redirect the old link.

## 4. Images (a quick win)

Google and AI tools read image file names and alt text, and the current files are named like `3DECDF5F-22ED…PNG` and `ChatGPT Image May 16…png`.
- Before uploading, rename files descriptively, such as `king-tide-charcuterie-board-palm-beach.jpg`.
- In each image block, fill in **alt text**, such as "King Tide charcuterie board with salami roses, brie and fresh berries".

## 5. Google Business Profile (the most important step for local search)

1. Claim or create the profile at **business.google.com** as a **Caterer** or **Charcuterie shop**. Because she delivers, set it up as a **service-area business** with Jupiter, Palm Beach, Palm Beach Gardens, North Palm Beach, Juno Beach and Tequesta. Use only the towns she actually serves.
2. Use **exactly** the same name, phone and address everywhere: "Ocean & Olive Co. · Jupiter, FL 33458 · (561) 320-2281". The same goes for Instagram, Facebook, Yelp and the Knot/WeddingWire. Matching details are a major ranking signal for both Google and AI answer engines.
3. Ask every happy customer for a **Google review**, ideally one that mentions the board and the occasion ("King Tide Board for our Palm Beach engagement party"). Her nine website reviews are a great start, so ask those customers to post on Google too.
4. Add 2–3 new photos a week, the same ones going to Instagram.

## 6. AEO: getting quoted by AI assistants

- **The FAQ is the main tool.** Each answer starts with the direct answer and includes real numbers (prices, servings, minimums), which is the format AI tools lift and quote.
- **Keep facts identical** across the website, Google profile and Instagram bio (location, service area, price range, signature items). AI tools trust facts they see repeated in several places.
- **Instagram bio** suggestion: "Handcrafted charcuterie · Jupiter & Palm Beach, FL · Boards, cups, grazing tables & The Olive Cart 🌴 Order ↓"
- **Get mentioned elsewhere:** local wedding vendor lists, Palm Beach event blogs, and venue "preferred vendor" pages. AI answers lean heavily on third-party mentions.
- **Add a new FAQ** whenever a customer asks something new; one or two a month keeps the page fresh.

## 7. Phrases the site now targets

These appear in titles, headings and FAQ text. Search volumes were not checked, so treat them as a starting list:
charcuterie boards Palm Beach · charcuterie Jupiter FL · grazing table Palm Beach · charcuterie cart rental Palm Beach · charcuterie cups for showers · bridal shower charcuterie · corporate charcuterie Palm Beach · charcuterie gift box South Florida · how much charcuterie per person.

## 8. For Rachael to confirm before publishing

These FAQ answers were written carefully to stay accurate, but they are general where her policy is unknown. (The lead time is settled: her product pages already require 48 hours' notice, and the FAQ now says so.) They are marked `# CONFIRM` in `tools/build_seo.py`:
- **Allergies and diets:** what she can accommodate (vegetarian, gluten-free, nut-free?).
- **Delivery:** the delivery area, any fees, and whether pickup is offered.

## 9. Stop orders on fully booked dates

Squarespace has no built-in way to block delivery dates, so customers can currently pick Christmas Day in the "Request Delivery Date" box and pay. To stop that:

1. **Paste `3-blackout-dates-footer-code.html`** into **Settings → Advanced → Code Injection → Footer**. When someone taps Add To Cart, it checks their delivery date. If the date is fully booked, already past, or less than 48 hours away, it shows a coral message and the board does not go into the cart.
2. **Test it right away:** open any board, tap Add To Cart, choose December 25 and try to add it. It should be refused. Then try a normal open date; that should work. If Christmas gets through, send a screenshot of the Add To Cart pop-up so the code can be matched to her form.
3. **Keep the dates current:** edit the `BLACKOUT` list at the top of that code (one line per date range), and the same list in the homepage calendar.
4. **If the test fails, use a fallback until the code is fixed:** set product inventory to 0 for the closed weeks, so the store shows "Sold out". This also stops January pre-orders during the break, so only use it if the code isn't working. Keep the announcement bar up either way. Note that the code runs in the shopper's browser: it stops normal shoppers, but not someone deliberately working around it.
5. **Add one line to the "Request Delivery Date" description** on each product: "We're closed Dec 18 – Jan 2. Orders for those dates will be cancelled and refunded."

## Also still open from the first review

The homepage **newsletter block has no storage connected**, so sign-ups are being lost. To fix it, edit the block → **Storage** → connect Squarespace Email Campaigns or Mailchimp.
