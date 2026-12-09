"""Builds the FAQ page, SEO/AEO tags and Squarespace paste-in snippets from one source.

Run:  python3 ocean-and-olive/tools/build_seo.py
Edit the FAQ list or BUSINESS below, then re-run; every output stays in sync.
"""
import html
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
SEO = ROOT / "seo"
LIVE = "https://www.oceanandolive.com"
IMG_HERO = "https://images.squarespace-cdn.com/content/v1/69399695ee29a4078ed55f89/3ca4c286-58b1-4ed6-b4b5-ab5cbe484a59/1E4DE9D5-F96B-499F-9B9A-433F944F7D47.jpg"
IMG_LOGO = "https://images.squarespace-cdn.com/content/v1/69399695ee29a4078ed55f89/b47118be-97d9-4da7-afec-9a86d4948838/Full+Logo+W+Circle.png"

BUSINESS = {
    "name": "Ocean & Olive Co.",
    "description": "Handcrafted charcuterie boards, boxes, petite cups, grazing tables and The Olive Cart mobile grazing experience, styled by hand in Jupiter, Florida for Palm Beach and South Florida.",
    "phone": "+1-561-320-2281",
    "email": "inquiries@oceanandolive.com",
    "locality": "Jupiter",
    "region": "FL",
    "postal": "33458",
    "founder": "Rachael Keefer",
    "instagram": "https://www.instagram.com/ocean.and.oliveco/",
    "facebook": "https://www.facebook.com/people/Ocean-Olive/61586496460000/",
}

# (name, price, description, product URL slug)
OFFERS = [
    ("Coastal Classic Box (serves 2-4)", 34, "charcuterie-box-for-2-4"),
    ("Petite Palm Board or Box (serves 4-6)", 58, "charcuterie-board-for-4-6"),
    ("The Sandbar Board (serves 6-8)", 95, "charcuterie-board-for-6-8"),
    ("King Tide Board (serves 10-12)", 195, "large-charcuterie-board-for-10-12"),
    ("The Sunrise Brunch Board (serves 6-12)", 95, "brunch-charcuterie-grazing-board"),
    ("The Little Surfer Board (serves 6-10 kids)", 115, "the-little-surfer-board"),
    ("The Sweet Life Board (serves 8-12)", 155, "the-sweet-life-board"),
    ("Petite Cups ($9 each, minimum 6)", 54, "individual-charcuterie-cups"),
    ("Kids Cups ($9 each, minimum 6)", 54, "kids-charcuterie-cups"),
    ("Seaside Mini Box ($18 each, minimum 3)", 54, "individual-charcuterie-boxes"),
    ("Charcuterie Letters & Numbers ($85 each)", 85, "charcuterie-letters-numbers"),
    ("The Olive Cart (cart rental from $250)", 250, "olive-cart-charcuterie-rental"),
    ("Ocean & Olive Gift Card ($25-$300)", 25, "ocean-olive-gift-card"),
]

# Answers lead with the direct answer in the first sentence (what answer engines quote),
# then add detail. Items marked CONFIRM in the comments should be checked by Rachael.
FAQ = [
    ("Ordering & sizes", [
        ("How do I order a charcuterie board from Ocean & Olive?",
         "Choose your board, box or cups from our online menu and check out on the product page. For grazing tables, The Olive Cart or anything custom, send an inquiry through our contact form or call (561) 320-2281, and Rachael will reply with availability and a personalized quote within 24–48 hours."),
        ("How much does a charcuterie board cost?",
         "Our boards and boxes range from $34 to $195. The Coastal Classic Box (serves 2–4) is $34, the Petite Palm (4–6) is $58, the Sandbar Board (6–8) is $95 and the King Tide Board (10–12) is $195. Petite cups are $9 each, Seaside Mini Boxes are $18 each, and The Olive Cart full experience starts at $495."),
        ("What size charcuterie board do I need?",
         "Match the board to your guest count: Coastal Classic Box for 2–4, Petite Palm for 4–6, Sandbar Board for 6–8 and King Tide Board for 10–12. For 30 or more guests, a custom grazing table or The Olive Cart is usually the best fit. Our board finder on the homepage suggests a size instantly."),
        ("How much charcuterie do I need per person?",
         "Our serving sizes are planned for appetizers and grazing. If the board is the main meal, plan for about one and a half times as many servings, for example a King Tide Board plus a Coastal Classic Box for 10 dinner guests. Rachael is happy to confirm the right amount for your event."),
        ("How far in advance should I order?",  # 48 hours is stated on her live product pages
         "We require at least 48 hours' notice for all orders. Weekends, holidays and large events book up quickly, so order as early as you can, and request grazing tables and The Olive Cart as soon as your date is set. Check our availability calendar for fully booked dates before you order."),
        ("Is there a minimum order?",
         "Petite Cups and Kids Cups have a minimum of 6 ($9 each), and Seaside Mini Boxes have a minimum of 3 ($18 each). Boards and boxes can be ordered individually."),
    ]),
    ("Our boards & ingredients", [
        ("What comes on an Ocean & Olive charcuterie board?",
         "Every board is built by hand with artisan cheeses, premium cured meats, fresh seasonal fruit, olives, nuts, jams, honey and chocolates, finished with fresh herbs and edible flowers. Selections vary with the season so each board is at its freshest."),
        ("Can you accommodate allergies or dietary needs?",  # CONFIRM what she can offer
         "Yes, tell us about any allergies or dietary preferences in your order notes or inquiry and Rachael will let you know what she can accommodate. Please note our boards are made with common allergens including dairy, nuts and gluten."),
        ("Do you make charcuterie for kids?",
         "Yes. The Little Surfer Board ($115) serves 6–10 kids with kid-friendly snacks, fruit, cheeses and treats, and can be made healthier or sweeter. Kids Cups are $9 each (minimum 6), perfect for birthday parties and school events."),
        ("Do you offer brunch or dessert boards?",
         "Yes. The Sunrise Brunch Board features cheeses, fresh fruit and pastries (medium $95 serves 6–8; large $185 serves 10–12). The Sweet Life Board ($155, serves 8–12) is an elegant spread of chocolate, fresh berries and confections."),
        ("Can I add drinks or extras to my order?",
         "Yes. Add Italian Sparkling Water (from $6 for two chilled bottles), World's Best Chocolate Chip Cookies (4-pack $12, dozen $36) or the Honey Pairing Upgrade ($3) for Seaside Mini Boxes."),
    ]),
    ("Events, grazing tables & The Olive Cart", [
        ("Do you do grazing tables for weddings and large events?",
         "Yes. We design custom grazing tables for weddings, showers, birthdays and corporate events around your guest count, style and colors. Send your event details through our inquiry form and we'll reply within 24–48 hours with availability and a personalized quote."),
        ("What is The Olive Cart?",
         "The Olive Cart is our signature mobile charcuterie and grazing cart. The full Ocean & Olive experience, planned, stocked and styled for your guests, starts at $495. Cart-only rental, delivered unbranded for you to style yourself, starts at $250."),
        ("Do you cater corporate events?",
         "Yes. We create boards, cups and grazing displays for offsites, client events and office celebrations across Palm Beach. Seaside Mini Boxes ($18 each) also make elegant client thank-you gifts."),
        ("Can you make charcuterie letters or numbers?",
         "Yes. Custom charcuterie letters and numbers are $85 each and are filled with cheeses, cured meats, fruit and accompaniments. Specify your letters or numbers when ordering."),
    ]),
    ("Delivery & service area", [
        ("Where is Ocean & Olive located?",
         "Ocean & Olive Co. is based in Jupiter, Florida 33458 and proudly serves Palm Beach and the surrounding South Florida community."),
        ("Do you deliver?",  # CONFIRM delivery area, fees and pickup option
         "Yes, we deliver to homes, venues and offices in Palm Beach and the surrounding South Florida area. Delivery details are confirmed when you order; if you're unsure whether we reach your location, call (561) 320-2281."),
    ]),
    ("Serving & storage", [
        ("How long can a charcuterie board sit out?",
         "Follow standard food-safety guidance: perishable foods like cheese and cured meats should sit out no more than 2 hours, or 1 hour if it's above 90°F, such as outdoors in the Florida sun. Keep your board covered and refrigerated until shortly before guests arrive."),
        ("How should I store my board before the party?",
         "Keep it covered in the refrigerator until about 20–30 minutes before serving so the cheeses soften and the flavors come through. Refrigerate leftovers promptly."),
    ]),
    ("Gifts & availability", [
        ("Do you sell gift cards?",
         "Yes. Ocean & Olive gift cards from $25 to $300 are delivered digitally and can be used on any menu item, perfect for hostesses, teachers, clients and new neighbors."),
        ("Are you open over the holidays?",
         "We are fully booked and unavailable for orders and deliveries from December 18 to January 2. We are now taking reservations for January events. Fully booked dates are shown on the availability calendar on our homepage, and they can't be selected at checkout."),
    ]),
]


def esc(t):
    return html.escape(t, quote=True)


def jsonld(obj):
    return '<script type="application/ld+json">\n' + json.dumps(obj, indent=1, ensure_ascii=False).replace("<", "\\u003c") + "\n</script>"


def business_schema(url=LIVE + "/"):
    b = BUSINESS
    return {
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "FoodEstablishment"],
        "@id": LIVE + "/#business",
        "name": b["name"],
        "alternateName": "Ocean and Olive Charcuterie",
        "description": b["description"],
        "url": url,
        "telephone": b["phone"],
        "email": b["email"],
        "image": IMG_HERO,
        "logo": IMG_LOGO,
        "priceRange": "$$",
        "servesCuisine": "Charcuterie",
        "address": {"@type": "PostalAddress", "addressLocality": b["locality"], "addressRegion": b["region"], "postalCode": b["postal"], "addressCountry": "US"},
        "areaServed": [{"@type": "City", "name": "Palm Beach"}, {"@type": "City", "name": "Jupiter"}, {"@type": "AdministrativeArea", "name": "South Florida"}],
        "founder": {"@type": "Person", "name": b["founder"]},
        "sameAs": [b["instagram"], b["facebook"]],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Charcuterie menu",
            "itemListElement": [
                {"@type": "Offer", "priceCurrency": "USD", "price": str(p), "url": f"{LIVE}/selections/p/{slug}",
                 "itemOffered": {"@type": "Product", "name": n}} for n, p, slug in OFFERS
            ],
        },
    }


def faq_schema():
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
            for _, items in FAQ for q, a in items
        ],
    }


def slug(t):
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")


def faq_body():
    out = []
    for cat, items in FAQ:
        out.append(f'<section class="fq" id="{slug(cat)}"><h2>{esc(cat)}</h2>')
        for q, a in items:
            out.append(f'<details id="{slug(q)[:60]}"><summary><h3>{esc(q)}</h3></summary><p>{esc(a)}</p></details>')
        out.append("</section>")
    return "\n".join(out)


FAQ_TITLE = "Charcuterie FAQ: Sizes, Prices & Delivery | Ocean & Olive Co., Palm Beach"
FAQ_DESC = "Answers about ordering charcuterie boards, grazing tables and The Olive Cart in Palm Beach and Jupiter, FL: board sizes, prices from $34, servings per person, delivery and gifts."
HOME_TITLE = "Ocean & Olive Co. | Charcuterie Boards & Grazing Tables in Palm Beach, FL"
HOME_DESC = "Handcrafted charcuterie boards, boxes, petite cups, grazing tables and The Olive Cart in Jupiter and Palm Beach, FL. Artisan cheeses, premium cured meats and fresh seasonal fruit. Order online."


def head_tags(title, desc, path, img=None):
    img = img or IMG_HERO
    return f"""<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{LIVE}{path}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ocean &amp; Olive Co.">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{LIVE}{path}">
<meta property="og:image" content="{img}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="US-FL">
<meta name="geo.placename" content="Jupiter, Florida">"""


def replace_block(text, name, block):
    start, end = f"<!-- {name}:start -->", f"<!-- {name}:end -->"
    new = f"{start}\n{block}\n{end}"
    if start in text:
        return re.sub(re.escape(start) + r".*?" + re.escape(end), lambda _: new, text, flags=re.S)
    return text.replace("</head>", new + "\n</head>", 1)


def build_home():
    p = SITE / "index.html"
    s = p.read_text(encoding="utf-8")
    s = re.sub(r"<title>.*?</title>", "<title>" + esc(HOME_TITLE) + "</title>", s, count=1)
    block = head_tags(HOME_TITLE, HOME_DESC, "/") + "\n" + jsonld(business_schema())
    s = replace_block(s, "seo", block)
    teaser = "\n".join(
        f'<details><summary><h3>{esc(q)}</h3></summary><p>{esc(a)}</p></details>'
        for q, a in [FAQ[0][1][1], FAQ[0][1][2], FAQ[2][1][0], FAQ[3][1][1]]
    )
    s = replace_block(s, "faq-teaser", teaser) if "<!-- faq-teaser:start -->" in s else s
    p.write_text(s, encoding="utf-8")


FAQ_PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<title>{title}</title>
<meta name="claude:search" content="The frequently asked questions page for a Palm Beach charcuterie business: ordering, board sizes and prices, servings per person, ingredients, events and grazing tables, delivery, food safety and gifts. Visitors search or open each question. Light, feminine styling with a soft palm-and-ocean wash.">
<!-- seo:start -->
<!-- seo:end -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Pinyon+Script&family=Montserrat:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="site.css">
<style>
.fhero{{position:relative;overflow:hidden;background:var(--aqua)}}
.fhero::before{{content:"";position:absolute;inset:0;background:url(img/palms.jpg) center 45%/cover;opacity:.3}}
.fhero::after{{content:"";position:absolute;inset:0;background:linear-gradient(100deg,color-mix(in srgb,var(--bg) 93%,transparent),color-mix(in srgb,var(--bg) 70%,transparent))}}
.fhero .wrap{{position:relative;z-index:1;padding:clamp(32px,4vw,56px) max(4vw,16px)}}
.crumb{{font-size:13px;color:var(--soft)}}.crumb a{{text-decoration:none;color:var(--coralD)}}
.fsearch{{max-width:560px;margin-top:18px}}
.fl{{display:grid;grid-template-columns:240px minmax(0,1fr);gap:clamp(20px,4vw,56px);align-items:start}}
.toc{{position:sticky;top:100px;display:grid;gap:4px;border-left:1px solid var(--line);padding-left:16px}}
.toc a{{text-decoration:none;font-size:14px;padding:6px 0;color:var(--soft)}}.toc a:hover{{color:var(--coral)}}
.fq{{margin-bottom:34px}}.fq h2{{font-size:clamp(24px,2.6vw,30px);margin-bottom:8px}}
.fq details{{border-bottom:1px solid var(--line)}}
.fq summary{{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px;align-items:center;padding:16px 0;min-height:44px}}
.fq summary::-webkit-details-marker{{display:none}}
.fq summary h3{{font-size:18.5px;margin:0}}
.fq summary::after{{content:"+";font:300 26px Montserrat,sans-serif;color:var(--coral);flex:none}}
.fq details[open] summary::after{{content:"−"}}
.fq details p{{margin:0 0 18px;color:var(--soft);font-size:15.5px}}
.none{{color:var(--soft);display:none}}
.help{{border:1px solid var(--line);border-radius:6px;padding:24px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center;margin-top:10px}}
@media(max-width:820px){{.fl{{grid-template-columns:minmax(0,1fr)}}.toc{{position:static;border:0;padding:0;display:flex;flex-wrap:wrap;gap:6px 16px}}}}
</style>
</head>
<body>
<div class="top"><div class="wrap"><span><b>Fully booked Dec 18 – Jan 2.</b> Now reserving January events.</span><span><a href="tel:+15613202281">(561) 320-2281</a> · <a href="https://www.instagram.com/ocean.and.oliveco/">@ocean.and.oliveco</a></span></div></div>
<nav><div class="wrap">
  <div class="links l"><a href="index.html#menu">Menu</a><a href="index.html#quality">Our ingredients</a><a href="index.html#events">Events</a><a href="index.html#reviews">Reviews</a><a href="faq.html" aria-current="page">FAQ</a></div>
  <a class="brand" href="index.html"><img src="img/logo.jpg" alt="Ocean &amp; Olive Charcuterie"><span>Ocean &amp; Olive</span></a>
  <div class="links r"><a href="index.html#contact">Contact</a><a class="btn sm" href="index.html#menu">Order now</a></div>
</div></nav>
<header class="fhero"><div class="wrap">
  <div class="crumb"><a href="index.html">Home</a> / FAQ</div>
  <h1 style="margin-top:10px">Questions, <span class="script">answered</span></h1>
  <p class="lead" style="color:var(--ink)">Everything you need to plan the perfect board: sizes and prices, how much to order per guest, events, delivery and serving tips. Ocean &amp; Olive Co. creates handcrafted charcuterie in Jupiter, Florida for Palm Beach and South Florida.</p>
  <div class="fsearch"><label>Search the FAQ<input id="q" type="search" placeholder="Try “delivery”, “how many people”, “gluten”…" autocomplete="off"></label></div>
</div></header>
<main class="band"><div class="wrap fl">
  <aside class="toc" aria-label="FAQ topics">{toc}</aside>
  <div>
    {body}
    <p class="none" id="none">No questions match that search. Ask Rachael directly at (561) 320-2281.</p>
    <div class="help"><div><span class="kick">Still have a question?</span><h3 style="margin:0">Rachael is happy to help plan your event.</h3></div><div class="cta" style="margin:0"><a class="btn" href="index.html#contact">Send an inquiry</a><a class="btn line" href="tel:+15613202281">(561) 320-2281</a></div></div>
  </div>
</div></main>
<footer class="band"><div class="wrap">
  <div><img src="img/logo.jpg" alt="" style="width:64px;height:64px;border-radius:50%"><p style="margin-top:10px">Handcrafted charcuterie for life's special moments.</p></div>
  <div><h3>Shop</h3><a href="index.html#menu">Boards &amp; boxes</a><br><a href="index.html#menu">Cups &amp; minis</a><br><a href="index.html#events">Grazing tables</a><br><a href="faq.html">FAQ</a></div>
  <div><h3>Visit</h3>Jupiter, Florida 33458<br>(561) 320-2281<br>inquiries@oceanandolive.com</div>
  <div><h3>Follow</h3><a href="https://www.instagram.com/ocean.and.oliveco/">Instagram</a><br><a href="https://www.facebook.com/people/Ocean-Olive/61586496460000/">Facebook</a></div>
</div><div class="fine">© Ocean &amp; Olive Co. · Website redesign preview</div></footer>
<script>
{{
const q=document.getElementById("q"),items=[...document.querySelectorAll(".fq details")];
q.addEventListener("input",()=>{{const t=q.value.trim().toLowerCase();let n=0;
  items.forEach(d=>{{const hit=!t||d.textContent.toLowerCase().includes(t);d.hidden=!hit;if(hit)n++;d.open=!!t&&hit}});
  document.querySelectorAll(".fq").forEach(s=>s.hidden=![...s.querySelectorAll("details")].some(d=>!d.hidden));
  document.getElementById("none").style.display=n?"none":"block"}});
const h=location.hash.slice(1);if(h){{const d=document.getElementById(h);if(d&&d.tagName==="DETAILS")d.open=true}}
}}
</script>
</body>
</html>
"""


def build_faq():
    toc = "".join(f'<a href="#{slug(c)}">{esc(c)}</a>' for c, _ in FAQ)
    s = FAQ_PAGE.format(title=esc(FAQ_TITLE), toc=toc, body=faq_body())
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": LIVE + "/"},
        {"@type": "ListItem", "position": 2, "name": "FAQ", "item": LIVE + "/faq"}]}
    block = head_tags(FAQ_TITLE, FAQ_DESC, "/faq") + "\n" + jsonld(faq_schema()) + "\n" + jsonld(crumbs)
    s = replace_block(s, "seo", block)
    (SITE / "faq.html").write_text(s, encoding="utf-8")


def build_squarespace():
    SEO.mkdir(exist_ok=True)
    (SEO / "1-site-header-code-injection.html").write_text(
        "<!-- Squarespace: Settings > Advanced > Code Injection > HEADER. Paste everything below. -->\n"
        + jsonld(business_schema()) + "\n", encoding="utf-8")
    css = (
        "<style>.oo-faq details{border-bottom:1px solid #efe3dd}.oo-faq summary{cursor:pointer;list-style:none;"
        "display:flex;justify-content:space-between;gap:16px;padding:16px 0}.oo-faq summary::-webkit-details-marker{display:none}"
        ".oo-faq summary h3{margin:0;font-size:1.15rem}.oo-faq summary::after{content:'+';color:#dd8a74;font-size:1.5rem}"
        ".oo-faq details[open] summary::after{content:'\\2212'}.oo-faq details p{margin:0 0 18px}</style>"
    )
    (SEO / "2-faq-page-code-block.html").write_text(
        "<!-- Squarespace: create a page named FAQ with URL slug /faq, add a Code block, paste everything below. -->\n"
        + css + '\n<div class="oo-faq">\n' + faq_body() + "\n</div>\n" + jsonld(faq_schema()) + "\n", encoding="utf-8")


if __name__ == "__main__":
    build_home()
    build_faq()
    build_squarespace()
    print("built:", SITE / "index.html", SITE / "faq.html", *sorted(SEO.iterdir()))
