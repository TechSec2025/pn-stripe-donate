// Generates the service pages from content/pages.mjs, refreshes the shared
// header/footer inside index.html, and rewrites sitemap.xml.
// Run from this folder:  node build.mjs
import fs from "node:fs";
import { PAGES, SITE } from "./content/pages.mjs";
import { COLLECTION } from "./content/collection.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const bySlug = Object.fromEntries(PAGES.map((p) => [p.slug, p]));
const servicePages = PAGES.filter((p) => p.slug !== "relocation-south-florida");

// ---------- shared partials ----------
// `home` is "" on the home page (so links stay in-page) and "index.html" elsewhere.
function header(home) {
  const dd = servicePages.map((p) => `<a href="${p.slug}.html">${esc(p.nav)}</a>`).join("");
  const mobile = PAGES.map((p) => `<a href="${p.slug}.html">${esc(p.nav)}</a>`).join("\n      ");
  return `<header class="gut" id="hdr">
  <div class="hd">
    <a class="mark" href="${home || "#top"}" aria-label="CŪRŌ Concierge home"><b>CŪRŌ</b><small>CONCIERGE</small></a>
    <nav aria-label="Main">
      <div class="dd"><a href="${home}#services">Services</a><div class="ddp">${dd}</div></div>
      <a href="relocation-south-florida.html">Relocation</a>
      <a href="${home}#areas">Areas</a>
      <a href="${home}#membership">Membership</a>
      <a href="collection.html">The Collection</a>
      <a href="members.html">Client login</a>
      <a class="btn" href="${home}#contact">Enquire</a>
    </nav>
    <button class="menu-btn" id="menu-btn" type="button" aria-controls="mnav" aria-expanded="false" aria-label="Menu"><span></span><span></span></button>
  </div>
</header>
<div class="mnav" id="mnav" hidden>
  <div class="mnav-in">
    <span class="label">Services</span>
    <div class="mlinks">
      ${mobile}
    </div>
    <div class="mlinks small">
      <a href="${home}#areas">Areas</a><a href="${home}#membership">Membership</a><a href="collection.html">The Collection</a><a href="${home}#faq">Questions</a><a href="members.html">Client login</a>
    </div>
    <a class="btn" href="${home}#contact">Enquire</a>
    <p class="muted">${SITE.phone}<br>${SITE.email}</p>
  </div>
</div>`;
}

function footer(home) {
  const svc = PAGES.map((p) => `<li><a href="${p.slug}.html">${esc(p.nav)}</a></li>`).join("");
  return `<footer class="gut">
  <div class="ft">
    <div class="fcol brand">
      <a class="mark" href="${home || "#top"}" aria-label="CŪRŌ Concierge"><b>CŪRŌ</b><small>CONCIERGE</small></a>
      <p class="fslogan">We don’t do everything in the world. We do everything in your world.</p><p>Private Family Services</p><p>Jupiter · Palm Beach · Ft. Lauderdale · Miami</p>
    </div>
    <div class="fcol"><span class="flabel">Services</span><ul>${svc}<li><a href="collection.html">The Collection</a></li></ul></div>
    <div class="fcol"><span class="flabel">CŪRŌ</span><ul><li><a href="${home}#about">The private office</a></li><li><a href="${home}#membership">Membership</a></li><li><a href="${home}#areas">Areas</a></li><li><a href="${home}#faq">Questions</a></li><li><a href="${home}#contact">Enquire</a></li><li><a href="members.html">Client login</a></li></ul></div>
    <div class="fcol"><span class="flabel">Contact</span><ul><li><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li>www.curoconcierge.com</li></ul></div>
  </div>
  <div class="fbase"><span>© <span id="yr">2026</span> CŪRŌ Concierge</span><span>Photography: Unsplash. Images are illustrative.</span></div>
</footer>`;
}

const chat = `<button class="launch" id="launch" type="button" aria-controls="chat" aria-expanded="false">
  <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M4 5h18v12H11l-5 4v-4H4z"/><path d="M9 11h8"/></svg>
  <span>Ask our concierge</span>
</button>
<section class="chat" id="chat" role="dialog" aria-label="CŪRŌ digital concierge" hidden>
  <div class="chat-hd">
    <span class="mark" aria-hidden="true"><b>CŪRŌ</b><small>CONCIERGE</small></span>
    <div><strong>Digital concierge</strong>Answers in seconds. The office follows up personally.</div>
    <button class="xbtn" id="xchat" type="button" aria-label="Close">×</button>
  </div>
  <div class="log" id="log" aria-live="polite"></div>
  <div class="sugg" id="sugg"></div>
  <form id="chatform">
    <label for="chatin" class="sr">Your message</label>
    <textarea id="chatin" rows="1" maxlength="1500" placeholder="Tell us what you need…"></textarea>
    <button class="btn send" type="submit">Send</button>
  </form>
  <p class="fine">An AI assistant. Please keep alarm codes, account numbers and medical details for the office.</p>
</section>`;

// ---------- service page ----------
function jsonLd(p) {
  const url = `${SITE.url}/${p.slug}.html`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: p.label,
        serviceType: p.label,
        description: p.metaDescription,
        url,
        image: `${SITE.url}/images/${p.hero}.jpg`,
        provider: { "@id": `${SITE.url}/#business` },
        areaServed: ["Jupiter, FL", "Palm Beach, FL", "Fort Lauderdale, FL", "Miami, FL"].map((n) => ({ "@type": "City", name: n })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: p.label,
          itemListElement: p.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.text } })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/#services` },
          { "@type": "ListItem", position: 3, name: p.nav, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: p.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };
  return `<script type="application/ld+json">\n${JSON.stringify(data, null, 2).replace(/</g, "\\u003c")}\n</script>`;
}

function page(p) {
  const url = `${SITE.url}/${p.slug}.html`;
  const toc = p.services.map((s) => `<li><a href="#${s.id}">${esc(s.name)}</a></li>`).join("");
  const detail = p.services
    .map(
      (s) => `<article class="svc" id="${s.id}">
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.text)}</p>
        <span class="inc">Included</span>
        <ul class="ticks">${s.includes.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        ${s.link ? `<a class="tlink" href="${s.link.href}">${esc(s.link.text)}</a>` : ""}
      </article>`
    )
    .join("\n      ");
  const timeline = p.timeline
    ? `<section class="band gut sandbg" aria-labelledby="tl-h">
  <div class="wrap">
    <span class="label">Hurricane season · June 1 to November 30</span>
    <h2 id="tl-h" class="sec-h">${esc(p.timeline.title)}</h2>
    <ol class="steps">${p.timeline.steps.map(([w, t]) => `<li><span class="when">${esc(w)}</span><p>${esc(t)}</p></li>`).join("")}</ol>
  </div>
</section>`
    : "";
  const need = encodeURIComponent(p.need);
  const related = p.related
    .map((slug) => bySlug[slug])
    .map(
      (r) => `<a class="card" href="${r.slug}.html"><img src="images/${r.hero}.jpg" alt="${esc(r.heroAlt)}" loading="lazy"><div class="in"><span class="label">${esc(r.label)}</span><h3>${esc(r.nav)}</h3></div></a>`
    )
    .join("\n      ");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)} | CŪRŌ Concierge</title>
<meta name="description" content="${esc(p.metaDescription)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0f1f38">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CŪRŌ Concierge">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.metaDescription)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/images/${p.hero}.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" as="image" href="images/${p.hero}.jpg" media="(min-width:701px)">
<link rel="preload" as="image" href="images/${p.hero}-m.jpg" media="(max-width:700px)">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Montserrat:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
${jsonLd(p)}
</head>
<body class="subpage">
<!--HEADER-->
${header("index.html")}
<!--/HEADER-->

<main id="top">
<section class="phero" aria-labelledby="h1">
  <picture><source media="(max-width:700px)" srcset="images/${p.hero}-m.jpg"><img src="images/${p.hero}.jpg" alt="${esc(p.heroAlt)}" fetchpriority="high"></picture>
  <div class="phero-copy gut">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="index.html#services">Services</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.nav)}</span></nav>
      <span class="label">${esc(p.label)}</span>
      <h1 id="h1">${esc(p.h1)}</h1>
      <p class="phero-lede">${esc(p.lede)}</p>
    </div>
  </div>
</section>

<section class="band gut" aria-label="${esc(p.label)} services">
  <div class="wrap detail">
    <aside class="toc">
      <span class="label">In this section</span>
      <ol>${toc}</ol>
      <a class="btn" href="index.html?need=${need}#contact">Enquire</a>
    </aside>
    <div class="detail-body">
      <p class="intro">${esc(p.intro)}</p>
      ${detail}
    </div>
  </div>
</section>

${timeline}
<section class="bleed gut" aria-label="${esc(p.band.quote)}">
  <img src="images/${p.band.img}.jpg" alt="${esc(p.band.alt)}" loading="lazy">
  <div class="wrap"><p class="quote">${esc(p.band.quote)}</p></div>
</section>

<section class="band gut" aria-labelledby="how-h">
  <div class="wrap">
    <span class="label">How we work</span>
    <h2 id="how-h" class="sec-h">From first conversation to steady running.</h2>
    <ol class="steps">${p.process.map(([w, t]) => `<li><span class="when">${esc(w)}</span><p>${esc(t)}</p></li>`).join("")}</ol>
  </div>
</section>

<section class="band gut tiers" aria-labelledby="mem-h">
  <div class="wrap">
    <div class="head-row">
      <div><span class="label">Membership</span><h2 id="mem-h">Within your engagement</h2></div>
      <a class="tlink light" href="index.html#membership">Compare all tiers</a>
    </div>
    <div class="tmini">${p.tiers.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
    <p class="notes">Third-party costs, such as contractors, charters, physicians' fees or security services, are paid to the provider and are separate from membership.</p>
  </div>
</section>

<section class="band gut" aria-labelledby="faq-h">
  <div class="wrap">
    <span class="label">Questions</span>
    <h2 id="faq-h" class="sec-h">${esc(p.nav)}: questions families ask</h2>
    <div class="faq">${p.faqs.map(([q, a]) => `<div><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join("")}</div>
  </div>
</section>

<section class="band gut contact cta" aria-labelledby="cta-h">
  <div class="wrap">
    <span class="label">Enquire</span>
    <h2 id="cta-h">Discuss ${esc(p.nav.toLowerCase())} with the office.</h2>
    <p class="lede">Every enquiry is answered personally, in confidence. Telephone <a href="tel:${SITE.phoneHref}">${SITE.phone}</a>.</p>
    <div class="acts"><a class="btn" href="index.html?need=${need}#contact">Begin a consultation</a><button class="btn ghost" type="button" data-ask="${esc(p.ask)}">Ask our concierge</button></div>
  </div>
</section>

<section class="band gut" aria-labelledby="rel-h">
  <div class="wrap">
    <span class="label">Also from the private office</span>
    <h2 id="rel-h" class="sec-h">Related services</h2>
    <div class="cards three">
      ${related}
    </div>
  </div>
</section>
</main>

<!--CHAT-->
${chat}
<!--/CHAT-->
<!--FOOTER-->
${footer("index.html")}
<!--/FOOTER-->
<script src="assets/site.js" defer></script>
</body>
</html>
`;
}

// ---------- client portal ----------
function membersPage() {
  const url = `${SITE.url}/members.html`;
  const title = "Client Portal: Your Private Profile";
  const desc = "The CŪRŌ Concierge client portal. Request cars, yachts, private flights, hotels and dining in a few taps; an AI-assisted profile remembers your preferences and past bookings so the office can anticipate what you need.";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title} | CŪRŌ Concierge</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CŪRŌ Concierge">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/images/hero-jet.jpg">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Montserrat:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
</head>
<body class="subpage solid-head">
<!--HEADER-->
${header("index.html")}
<!--/HEADER-->

<main id="portal">
<div id="p-out">
<section class="band gut pintro" aria-labelledby="h1">
  <div class="wrap pgrid">
    <div>
      <span class="label">Client portal</span>
      <h1 id="h1" class="ptitle">Your world, remembered.</h1>
      <p class="lede">A private profile for CŪRŌ clients. Request cars, yachts, private flights, hotels and tables in moments. Our AI learns how you like things done, from the preferences you share and every booking you rate, so the office can anticipate what you need before you ask.</p>
      <ul class="pfeat">
        <li><strong>Request anything</strong>Cars and drivers, yachts, private aviation, hotels, dining, and anything else in your world.</li>
        <li><strong>Preferences, remembered</strong>Food you love and allergies we never forget, the hotels you love and avoid, where you like to travel and when.</li>
        <li><strong>Needs, anticipated</strong>Ideas drawn from your past bookings and the season: the Aspen trip before you think of it, the table you loved, your car waiting at PBI.</li>
      </ul>
    </div>
    <div class="pcard">
      <h2>Sign in or create your profile</h2>
      <form id="signin-form" novalidate>
        <div class="f"><label for="signin-email">Email</label><input id="signin-email" type="email" autocomplete="email" required></div>
        <button class="btn" type="submit">Continue</button>
      </form>
      <p class="fine" id="signin-msg" role="status"></p>
      <p class="fine">We email you a secure sign-in link. There is no password to remember.</p>
      <div class="demo-only">
        <p class="fine">Preview: the portal is running as a demo, so anything entered stays in this browser.</p>
        <button class="btn ghost" type="button" id="demo-example">Explore with an example client</button>
      </div>
    </div>
  </div>
</section>
<section class="bleed gut" aria-label="Private aviation">
  <img src="images/hero-jet.jpg" alt="Private jet on the apron at sunset" loading="lazy">
  <div class="wrap"><p class="quote">We don’t do everything in the world. We do everything in your world.</p></div>
</section>
</div>
<div id="p-app" hidden></div>
<dialog id="req-dlg" aria-label="New request"></dialog>
<p class="toast" id="p-toast" role="status" hidden></p>
</main>

<!--FOOTER-->
${footer("index.html")}
<!--/FOOTER-->
<script src="assets/site.js" defer></script>
<script src="assets/portal-config.js" defer></script>
<script src="assets/portal.js" defer></script>
</body>
</html>
`;
}

// ---------- the collection ----------
function collectionPage() {
  const C = COLLECTION;
  const url = `${SITE.url}/collection.html`;
  const req = (kind, pref, to) => `members.html?request=${kind}&pref=${encodeURIComponent(pref)}${to ? `&to=${encodeURIComponent(to)}` : ""}`;
  const sections = C.sections.map((s, i) => {
    const body = s.items
      ? `<div class="coll-grid">${s.items.map((it) => `<article class="ci"><span class="spec">${esc(it.spec)}</span><h3>${esc(it.name)}</h3><p>${esc(it.text)}</p><a class="tlink" href="${req(s.kind, it.pref)}">Request</a></article>`).join("")}</div>`
      : `<div class="hgroups">${s.groups.map((g) => `<div class="hg"><h3>${esc(g.area)}</h3><ul>${g.hotels.map(([n, d]) => `<li><div><strong>${esc(n)}</strong><span>${esc(d)}</span></div><a class="tlink" href="${req(s.kind, n, g.area)}" aria-label="Request ${esc(n)}">Request</a></li>`).join("")}</ul></div>`).join("")}</div>`;
    return `<section class="band gut coll${i % 2 ? " alt" : ""}" id="${s.id}" aria-labelledby="${s.id}-h">
  <div class="wrap">
    <div class="coll-hd">
      <figure><img src="images/${s.img}.jpg" alt="${esc(s.imgAlt)}" loading="lazy"></figure>
      <div><span class="label">${esc(s.label)}</span><h2 id="${s.id}-h">${esc(s.title)}</h2><p class="lede">${esc(s.text)}</p><p class="notes">${esc(s.note)}</p></div>
    </div>
    ${body}
  </div>
</section>`;
  }).join("\n\n");
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "OfferCatalog", "@id": `${url}#catalog`, name: C.h1, url, provider: { "@id": `${SITE.url}/#business` },
        itemListElement: C.sections.map((s) => ({ "@type": "OfferCatalog", name: s.label,
          itemListElement: (s.items || s.groups.flatMap((g) => g.hotels.map(([n, d]) => ({ name: `${n}, ${g.area}`, text: d })))).map((it) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: it.name, description: it.text } })) })) },
      { "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` }, { "@type": "ListItem", position: 2, name: C.h1, item: url } ] },
    ],
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(C.title)} | CŪRŌ Concierge</title>
<meta name="description" content="${esc(C.metaDescription)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CŪRŌ Concierge">
<meta property="og:title" content="${esc(C.title)}">
<meta property="og:description" content="${esc(C.metaDescription)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/images/beach-wide.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Montserrat:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2).replace(/</g, "\\u003c")}
</script>
</head>
<body class="subpage">
<!--HEADER-->
${header("index.html")}
<!--/HEADER-->

<main id="top">
<section class="phero" aria-labelledby="h1">
  <img src="images/beach-wide.jpg" alt="South Florida coastline from the air" fetchpriority="high">
  <div class="phero-copy gut">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">${esc(C.h1)}</span></nav>
      <span class="label">Yachts · Aircraft · Cars · Hotels</span>
      <h1 id="h1">${esc(C.h1)}</h1>
      <p class="phero-lede">${esc(C.lede)}</p>
    </div>
  </div>
</section>

<nav class="subnav gut" aria-label="On this page"><div class="wrap">${C.sections.map((s) => `<a href="#${s.id}">${esc(s.label)}</a>`).join("")}</div></nav>

<section class="band gut statement" aria-label="How it works">
  <div class="wrap"><p class="intro">${esc(C.intro)}</p></div>
</section>

${sections}

<section class="band gut contact cta" aria-labelledby="cta-h">
  <div class="wrap">
    <span class="label">Request</span>
    <h2 id="cta-h">Tell us the dates. We will do the rest.</h2>
    <p class="lede">Clients request through their private profile, where your preferences are already on file. Not yet a client? Telephone <a href="tel:${SITE.phoneHref}">${SITE.phone}</a> or send an enquiry.</p>
    <div class="acts"><a class="btn" href="members.html">Client login</a><a class="btn ghost" href="index.html?need=Travel#contact">Enquire</a></div>
  </div>
</section>
</main>

<!--CHAT-->
${chat}
<!--/CHAT-->
<!--FOOTER-->
${footer("index.html")}
<!--/FOOTER-->
<script src="assets/site.js" defer></script>
</body>
</html>
`;
}

// ---------- write ----------
for (const p of PAGES) {
  fs.writeFileSync(`${p.slug}.html`, page(p));
  console.log("wrote", `${p.slug}.html`);
}

fs.writeFileSync("members.html", membersPage());
fs.writeFileSync("collection.html", collectionPage());
console.log("wrote collection.html");
console.log("wrote members.html");

// refresh partials inside the hand-written home page
let home = fs.readFileSync("index.html", "utf8");
const swap = (name, html) => {
  const re = new RegExp(`<!--${name}-->[\\s\\S]*?<!--/${name}-->`);
  if (!re.test(home)) throw new Error(`index.html is missing <!--${name}--> markers`);
  home = home.replace(re, `<!--${name}-->\n${html}\n<!--/${name}-->`);
};
swap("HEADER", header(""));
swap("FOOTER", footer(""));
swap("CHAT", chat);
fs.writeFileSync("index.html", home);
console.log("refreshed index.html header, footer and chat");

const today = new Date().toISOString().slice(0, 10);
const urls = [`${SITE.url}/`, ...PAGES.map((p) => `${SITE.url}/${p.slug}.html`), `${SITE.url}/collection.html`, `${SITE.url}/members.html`];
fs.writeFileSync(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u, i) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${i ? "0.8" : "1.0"}</priority></url>`)
    .join("\n")}\n</urlset>\n`
);
console.log("wrote sitemap.xml");
