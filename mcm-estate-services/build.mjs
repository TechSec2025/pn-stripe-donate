// Generates the service pages and the client portal page from content/pages.mjs,
// refreshes the shared header/footer/chat inside index.html, and rewrites sitemap.xml.
// Run from this folder:  node build.mjs
// Preview copy for a Claude artifact (concierge answers through the viewer's Claude):
//   node build.mjs --preview <outdir>
import fs from "node:fs";
import path from "node:path";
import { PAGES, SITE } from "./content/pages.mjs";
import { KNOWLEDGE } from "./api/_knowledge.js";
import { FAQ_GROUPS } from "./content/faqs.mjs";
import { AREAS as AREA_PAGES } from "./content/areas.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const bySlug = Object.fromEntries(PAGES.map((p) => [p.slug, p]));
const AREAS = SITE.areas.join(" · ");

// ---------- the logo ----------
const EMBLEM = '<span class="tile" aria-hidden="true">MCM</span>';
const mark = (href, extra = "") =>
  `<a class="mark" href="${href}" aria-label="${SITE.name} home"${extra}>${EMBLEM}<span class="wm"><b>Estate Services</b><small>ESTATE &amp; PROPERTY MANAGEMENT</small></span></a>`;

// ---------- shared partials ----------
// `home` is "" on the home page (so links stay in-page) and "index.html" elsewhere.
function header(home) {
  const dd = PAGES.map((p) => `<a href="${p.slug}.html">${esc(p.nav)}</a>`).join("");
  return `<header class="gut" id="hdr">
  <div class="util" aria-label="Contact">
    <span>${AREAS}</span>
    <span class="util-r"><a href="tel:${SITE.phoneHref}">${SITE.phone}</a><a href="mailto:${SITE.email}">${SITE.email}</a><a class="util-portal" href="portal.html">Client portal <span aria-hidden="true">→</span></a></span>
  </div>
  <div class="hd">
    ${mark(home || "#top")}
    <nav aria-label="Main">
      <div class="dd"><a href="${home}#services">Services</a><div class="ddp">${dd}</div></div>
      <a href="${home}#about">About</a>
      <div class="dd"><a href="${home}#areas">Areas</a><div class="ddp">${AREA_PAGES.map((a) => `<a href="${a.slug}.html">${esc(a.nav)}</a>`).join("")}</div></div>
      <a href="estate-manager-consulting.html">Consulting</a>
      <a href="faq.html">FAQ</a>
      <a class="btn" href="${home}#contact">Free consultation</a>
    </nav>
    <button class="menu-btn" id="menu-btn" type="button" aria-controls="mnav" aria-expanded="false" aria-label="Menu"><span></span><span></span></button>
  </div>
</header>
<div class="mnav" id="mnav" hidden>
  <div class="mnav-in">
    <span class="label">Services</span>
    <div class="mlinks">
      ${PAGES.map((p) => `<a href="${p.slug}.html">${esc(p.nav)}</a>`).join("\n      ")}
    </div>
    <div class="mlinks small">
      <a href="${home}#about">About Chris</a>${AREA_PAGES.map((a) => `<a href="${a.slug}.html">${esc(a.nav)}</a>`).join("")}<a href="faq.html">FAQ</a><a href="portal.html">Client portal</a>
    </div>
    <a class="btn" href="${home}#contact">Free consultation</a>
    <p class="muted">${SITE.phone}<br>${SITE.email}</p>
  </div>
</div>`;
}

function footer(home) {
  const svc = PAGES.map((p) => `<li><a href="${p.slug}.html">${esc(p.nav)}</a></li>`).join("");
  return `<footer class="gut">
  <div class="ft">
    <div class="fcol brand">
      ${mark(home || "#top")}
      <p class="fslogan">Purveyors of sublime home management and oversight.</p><p>Estate &amp; Property Management · Consulting</p><p class="fareas">${AREA_PAGES.map((a) => `<a href="${a.slug}.html">${esc(a.name)}</a>`).join(" · ")}</p>
    </div>
    <div class="fcol"><span class="flabel">Services</span><ul>${svc}</ul></div>
    <div class="fcol"><span class="flabel">MCM</span><ul><li><a href="${home}#about">About Chris</a></li><li><a href="${home}#areas">Areas</a></li><li><a href="faq.html">FAQ</a></li><li><a href="${home}#contact">Free consultation</a></li><li><a href="portal.html">Client portal</a></li></ul></div>
    <div class="fcol"><span class="flabel">Contact</span><ul><li><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li><a href="${SITE.instagram}" rel="noopener">Instagram</a></li><li><a href="${SITE.linkedin}" rel="noopener">LinkedIn</a></li></ul></div>
  </div>
  <div class="fbase"><span>© <span id="yr">2026</span> MCM Enterprise · Member, National Home Watch Association</span><span>Photography is illustrative.</span></div>
</footer>`;
}

const chat = `<button class="launch" id="launch" type="button" aria-controls="chat" aria-expanded="false">
  <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M4 5h18v12H11l-5 4v-4H4z"/><path d="M9 11h8"/></svg>
  <span>Ask Q</span>
</button>
<section class="chat" id="chat" role="dialog" aria-label="Q, the MCM AI assistant" hidden>
  <div class="chat-hd">
    <span class="mark" aria-hidden="true">${EMBLEM}</span>
    <div><strong>Q</strong>Your AI assistant at MCM. Chris follows up personally.</div>
    <button class="xbtn" id="xchat" type="button" aria-label="Close">×</button>
  </div>
  <div class="log" id="log" aria-live="polite"></div>
  <div class="sugg" id="sugg"></div>
  <form id="chatform">
    <label for="chatin" class="sr">Your message</label>
    <textarea id="chatin" rows="1" maxlength="1500" placeholder="Ask about your home…"></textarea>
    <button class="btn send" type="submit">Send</button>
  </form>
  <p class="fine">An AI assistant. Please keep alarm and gate codes and account details for Chris directly.</p>
</section>`;

const HEAD_COMMON = `<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">`;

// ---------- service page ----------
function jsonLd(p) {
  const url = `${SITE.url}/${p.slug}.html`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      ...baseGraph(),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: p.label,
        serviceType: p.label,
        description: p.metaDescription,
        url,
        provider: { "@id": `${SITE.url}/#business` },
        areaServed: SITE.areas.map((n) => ({ "@type": "Place", name: `${n}, Florida` })),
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
      { "@type": "FAQPage", mainEntity: p.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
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
        <span class="inc">Includes</span>
        <ul class="ticks">${s.includes.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </article>`
    )
    .join("\n      ");
  const timeline = p.timeline
    ? `<section class="band gut sandbg" aria-labelledby="tl-h">
  <div class="wrap">
    <span class="label">${esc(p.timelineLabel || "")}</span>
    <h2 id="tl-h" class="sec-h">${esc(p.timeline.title)}</h2>
    <ol class="steps">${p.timeline.steps.map(([w, t]) => `<li><span class="when">${esc(w)}</span><p>${esc(t)}</p></li>`).join("")}</ol>
  </div>
</section>`
    : "";
  const need = encodeURIComponent(p.need);
  const related = p.related
    .map((slug) => bySlug[slug])
    .map((r) => `<a class="card" href="${r.slug}.html"><img src="images/${r.hero}.jpg" alt="${esc(r.heroAlt)}" loading="lazy"><div class="in"><span class="label">${esc(r.label)}</span><h3>${esc(r.nav)}</h3></div></a>`)
    .join("\n      ");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.seoTitle || p.title)}</title>
<meta name="description" content="${esc(p.metaDescription)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0a1a44">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.metaDescription)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/images/og-mcm.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:image" content="${SITE.url}/images/og-mcm.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="image" href="images/${p.hero}.jpg" media="(min-width:701px)">
<link rel="preload" as="image" href="images/${p.hero}-m.jpg" media="(max-width:700px)">
${HEAD_COMMON}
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
      <a class="btn" href="index.html?need=${need}#contact">Free consultation</a>
    </aside>
    <div class="detail-body">
      <p class="intro">${esc(p.intro)}</p>
      ${detail}
    </div>
  </div>
</section>

${timeline}
<section class="bleed gut promise" aria-label="The MCM standard">
  <img src="images/${p.band.img}.jpg" alt="${esc(p.band.alt)}" loading="lazy">
  <div class="wrap promise-in">
    <div>
      <span class="label">The MCM standard</span>
      <p class="quote">${esc(p.band.quote)}</p>
      <div class="acts"><a class="btn gold" href="index.html?need=${need}#contact">Book a free consultation</a><button class="btn light" type="button" data-ask="${esc(p.ask)}">Ask Q</button></div>
    </div>
    <ul class="promise-list">
      <li><b>Reports after every visit</b>By text or email, with photos, so you always know how the house is.</li>
      <li><b>Help within 12 hours</b>Trusted local providers who can usually reach your property the same day.</li>
      <li><b>One person who knows your home</b>Chris oversees every provider and every detail himself.</li>
    </ul>
  </div>
</section>

<section class="band gut" aria-labelledby="how-h">
  <div class="wrap">
    <span class="label">How it works</span>
    <h2 id="how-h" class="sec-h">From first conversation to steady care.</h2>
    <ol class="steps">${p.process.map(([w, t]) => `<li><span class="when">${esc(w)}</span><p>${esc(t)}</p></li>`).join("")}</ol>
  </div>
</section>

<section class="band gut tiers" aria-labelledby="mem-h">
  <div class="wrap">
    <div class="head-row">
      <div><span class="label">Working together</span><h2 id="mem-h">How this fits your home</h2></div>
      <a class="tlink light" href="index.html#services">All services</a>
    </div>
    <div class="tmini">${p.tiers.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
    <p class="notes">Contractor and provider costs are paid directly by the homeowner and are separate from MCM's fees, which are discussed in your free consultation.</p>
  </div>
</section>

<section class="band gut" aria-labelledby="faq-h">
  <div class="wrap">
    <span class="label">Questions</span>
    <h2 id="faq-h" class="sec-h">${esc(p.nav)}: questions homeowners ask</h2>
    <div class="faq">${p.faqs.map(([q, a]) => `<div><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join("")}</div>
  </div>
</section>

<section class="band gut contact cta" aria-labelledby="cta-h">
  <div class="wrap">
    <span class="label">Free consultation</span>
    <h2 id="cta-h">Talk to Chris about ${esc(p.nav.toLowerCase())}.</h2>
    <p class="lede">Every enquiry is answered personally, in confidence. Email <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
    <div class="acts"><a class="btn" href="index.html?need=${need}#contact">Book a free consultation</a><button class="btn ghost" type="button" data-ask="${esc(p.ask)}">Ask Q</button></div>
  </div>
</section>

<section class="band gut" aria-labelledby="rel-h">
  <div class="wrap">
    <span class="label">Also from MCM</span>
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
<script src="assets/q-offline.js" defer></script>
<script src="assets/site.js" defer></script>
</body>
</html>
`;
}

// ---------- shared structured data (business, Chris, website) ----------
const BIZ_ID = `${SITE.url}/#business`;
const PERSON_ID = `${SITE.url}/#chris`;
const SITE_ID = `${SITE.url}/#website`;
function baseGraph() {
  return [
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": BIZ_ID,
      name: SITE.name,
      legalName: "MCM Enterprise",
      alternateName: ["MCM Enterprise", "MCM Estate Services & Consulting"],
      description:
        "Estate and property management firm for luxury full-time, seasonal and oceanfront residences on Palm Beach Island, Jupiter Island and the Treasure Coast, Florida: home watch, estate and home maintenance, contractor and vendor management, hurricane preparation and emergency response planning, and consulting for estate managers.",
      slogan: "Purveyors of sublime home management and oversight.",
      url: `${SITE.url}/`,
      email: SITE.email,
      telephone: SITE.phoneHref,
      logo: `${SITE.url}/images/logo-mark.svg`,
      image: `${SITE.url}/images/og-mcm.jpg`,
      priceRange: "$$$$",
      founder: { "@id": PERSON_ID },
      employee: { "@id": PERSON_ID },
      memberOf: { "@type": "Organization", name: "National Home Watch Association" },
      sameAs: [SITE.instagram, SITE.linkedin],
      address: { "@type": "PostalAddress", addressLocality: "Palm Beach", addressRegion: "FL", addressCountry: "US" },
      areaServed: [
        ...SITE.areas.map((n) => ({ "@type": "Place", name: `${n.replace(/^The /, "")}, Florida` })),
        { "@type": "Place", name: "Hobe Sound, Florida" },
        { "@type": "Place", name: "Stuart, Florida" },
      ],
      knowsAbout: ["estate management", "property management", "home watch", "hurricane preparation", "emergency response planning", "contractor supervision", "season readiness", "relocation and moves", "estate manager training"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Estate & property management services",
        itemListElement: PAGES.map((p) => ({ "@type": "Offer", itemOffered: { "@id": `${SITE.url}/${p.slug}.html#service` } })),
      },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Christopher M. Milu",
      alternateName: "Chris Milu",
      jobTitle: "Estate Manager",
      description:
        "South Florida estate manager who began as a caretaker, has managed more than 25 properties worth over $300 million, and served as Chapter President of his local Domestic Estate Managers Association chapter.",
      worksFor: { "@id": BIZ_ID },
      memberOf: [
        { "@type": "Organization", name: "National Home Watch Association" },
        { "@type": "Organization", name: "Domestic Estate Managers Association" },
      ],
      knowsAbout: ["estate management", "home watch", "hurricane preparation", "staff training", "luxury residences"],
      url: `${SITE.url}/#about`,
    },
    { "@type": "WebSite", "@id": SITE_ID, url: `${SITE.url}/`, name: SITE.name, publisher: { "@id": BIZ_ID }, inLanguage: "en-US" },
  ];
}
const ldScript = (graph) =>
  `<script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(/</g, "\\u003c")}\n</script>`;
const crumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
});
const faqLd = (pairs, id) => ({
  "@type": "FAQPage",
  ...(id ? { "@id": id } : {}),
  mainEntity: pairs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

function headTags({ title, desc, url, preload, robots = "index, follow, max-image-preview:large" }) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#0a1a44">
<meta name="geo.region" content="US-FL">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_US">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/images/og-mcm.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="MCM Estate Services, Estate &amp; Property Management">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE.url}/images/og-mcm.jpg">
${preload ? `<link rel="preload" as="image" href="images/${preload}.jpg">\n` : ""}${HEAD_COMMON}`;
}

// ---------- FAQ page ----------
function faqPage() {
  const url = `${SITE.url}/faq.html`;
  const all = FAQ_GROUPS.flatMap((g) => g.items);
  const title = "Estate Management FAQ: Palm Beach & Jupiter Island | MCM";
  const desc = "Answers about estate and property management, home watch, hurricane preparation, season readiness, moves and the MCM client portal, for luxury homes on Palm Beach Island, Jupiter Island and the Treasure Coast.";
  const graph = [...baseGraph(), { "@type": "WebPage", "@id": `${url}#page`, url, name: title, isPartOf: { "@id": SITE_ID }, about: { "@id": BIZ_ID }, mainEntity: { "@id": `${url}#faq` }, speakable: { "@type": "SpeakableSpecification", cssSelector: [".faq-a .lead"] } }, faqLd(all, `${url}#faq`), crumbs([["Home", `${SITE.url}/`], ["FAQ", url]])];
  const chips = FAQ_GROUPS.map((g) => `<a href="#${g.id}">${esc(g.title)}</a>`).join("");
  const groups = FAQ_GROUPS.map(
    (g) => `<section class="faq-group" id="${g.id}" aria-labelledby="${g.id}-h">
      <h2 id="${g.id}-h">${esc(g.title)}</h2>
      ${g.items
        .map(([q, a]) => {
          const parts = a.split(/(?<=\.)\s+/);
          const take = parts[0].length < 24 && parts.length > 1 ? 2 : 1;
          const lead = parts.slice(0, take).join(" "), rest = parts.slice(take);
          return `<details class="faq-a"><summary><h3>${esc(q)}</h3></summary><p><span class="lead">${esc(lead)}</span>${rest.length ? " " + esc(rest.join(" ")) : ""}</p></details>`;
        })
        .join("\n      ")}
    </section>`
  ).join("\n    ");
  return `<!doctype html>
<html lang="en">
<head>
${headTags({ title, desc, url })}
${ldScript(graph)}
</head>
<body class="subpage">
<!--HEADER-->
${header("index.html")}
<!--/HEADER-->

<main id="top">
<section class="faq-hero gut" aria-labelledby="h1">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">FAQ</span></nav>
    <span class="label">Questions &amp; answers</span>
    <h1 id="h1">Estate &amp; property management, answered.</h1>
    <p class="lede">Straight answers about how MCM Estate Services looks after luxury homes on Palm Beach Island, Jupiter Island and the Treasure Coast. Can't find yours? <button class="linkbtn" type="button" data-ask="I have a question about your services.">Ask Q</button> or email <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
    <nav class="faq-chips" aria-label="FAQ topics">${chips}</nav>
  </div>
</section>
<section class="band gut faq-body">
  <div class="wrap">
    ${groups}
  </div>
</section>
<section class="band gut contact cta" aria-labelledby="cta-h">
  <div class="wrap">
    <span class="label">Free consultation</span>
    <h2 id="cta-h">Still have a question? Ask Chris.</h2>
    <p class="lede">Every enquiry is answered personally, in confidence.</p>
    <div class="acts"><a class="btn" href="index.html#contact">Book a free consultation</a><button class="btn ghost" type="button" data-ask="I have a question about your services.">Ask Q</button></div>
  </div>
</section>
</main>

<!--CHAT-->
${chat}
<!--/CHAT-->
<!--FOOTER-->
${footer("index.html")}
<!--/FOOTER-->
<script src="assets/q-offline.js" defer></script>
<script src="assets/site.js" defer></script>
</body>
</html>
`;
}

// ---------- area pages ----------
function areaPage(a) {
  const url = `${SITE.url}/${a.slug}.html`;
  const others = AREA_PAGES.filter((x) => x.slug !== a.slug);
  const graph = [
    ...baseGraph(),
    { "@type": "WebPage", "@id": `${url}#page`, url, name: a.title, isPartOf: { "@id": SITE_ID }, about: { "@id": BIZ_ID }, speakable: { "@type": "SpeakableSpecification", cssSelector: [".answer"] } },
    { "@type": "Service", "@id": `${url}#service`, name: `Estate management in ${a.name.replace(/^The /, "the ")}`, serviceType: "Estate and property management", description: a.answer, provider: { "@id": BIZ_ID }, areaServed: { "@type": "Place", name: `${a.name.replace(/^The /, "")}, Florida` } },
    faqLd(a.faqs),
    crumbs([["Home", `${SITE.url}/`], ["Areas", `${SITE.url}/#areas`], [a.nav, url]]),
  ];
  return `<!doctype html>
<html lang="en">
<head>
${headTags({ title: `${a.title} | MCM`, desc: a.metaDescription, url, preload: a.hero })}
<meta name="geo.placename" content="${esc(a.name.replace(/^The /, ""))}, Florida">
${ldScript(graph)}
</head>
<body class="subpage">
<!--HEADER-->
${header("index.html")}
<!--/HEADER-->

<main id="top">
<section class="phero" aria-labelledby="h1">
  <img src="images/${a.hero}.jpg" alt="${esc(a.heroAlt)}" fetchpriority="high">
  <div class="phero-copy gut">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="index.html#areas">Areas</a><span aria-hidden="true">/</span><span aria-current="page">${esc(a.nav)}</span></nav>
      <span class="label">MCM Estate Services · ${esc(a.name)}</span>
      <h1 id="h1">${esc(a.h1)}</h1>
      <p class="phero-lede">${esc(a.lede)}</p>
    </div>
  </div>
</section>

<section class="band gut" aria-labelledby="ans-h">
  <div class="wrap area-intro">
    <div>
      <span class="label">Estate &amp; property management</span>
      <h2 id="ans-h" class="sec-h">Who looks after luxury homes in ${esc(a.name.replace(/^The /, "the "))}?</h2>
      <p class="answer">${esc(a.answer)}</p>
      <div class="acts"><a class="btn" href="index.html#contact">Book a free consultation</a><button class="btn ghost" type="button" data-ask="Do you look after homes in ${esc(a.name.replace(/^The /, "the "))}?">Ask Q</button></div>
    </div>
    <ul class="area-points">${a.local.map(([t, d]) => `<li><b>${esc(t)}</b>${esc(d)}</li>`).join("")}</ul>
  </div>
</section>

<section class="band gut sandbg" aria-labelledby="svc-h">
  <div class="wrap">
    <span class="label">Services in ${esc(a.name.replace(/^The /, "the "))}</span>
    <h2 id="svc-h" class="sec-h">Everything your home needs, one trusted manager.</h2>
    <div class="cards four">
      ${PAGES.map((p) => `<a class="card" href="${p.slug}.html"><img src="images/${p.hero}.jpg" alt="${esc(p.heroAlt)}" loading="lazy"><div class="in"><span class="label">${esc(p.label)}</span><h3>${esc(p.nav)}</h3></div></a>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="band gut" aria-labelledby="faq-h">
  <div class="wrap">
    <span class="label">Questions</span>
    <h2 id="faq-h" class="sec-h">${esc(a.name)}: questions homeowners ask</h2>
    <div class="faq">${a.faqs.map(([q, ans]) => `<div><h3>${esc(q)}</h3><p>${esc(ans)}</p></div>`).join("")}</div>
    <p class="more"><a class="tlink" href="faq.html">All questions and answers</a></p>
  </div>
</section>

<section class="band gut contact cta" aria-labelledby="cta-h">
  <div class="wrap">
    <span class="label">Also serving</span>
    <h2 id="cta-h">${others.map((o) => `<a href="${o.slug}.html">${esc(o.name)}</a>`).join(" &amp; ")}</h2>
    <p class="lede">Every enquiry is answered personally by Chris, in confidence.</p>
    <div class="acts"><a class="btn" href="index.html#contact">Book a free consultation</a></div>
  </div>
</section>
</main>

<!--CHAT-->
${chat}
<!--/CHAT-->
<!--FOOTER-->
${footer("index.html")}
<!--/FOOTER-->
<script src="assets/q-offline.js" defer></script>
<script src="assets/site.js" defer></script>
</body>
</html>
`;
}

// ---------- client portal ----------
function portalPage() {
  const url = `${SITE.url}/portal.html`;
  const title = "Client Portal";
  const desc = "The MCM Estate Services client portal for homeowners and chiefs of staff: work completed, invoices, open items, the property schedule, vehicles, preferences and service requests, in one private place.";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title} | ${SITE.name}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#f6f3ec">
${HEAD_COMMON}
</head>
<body class="subpage">
<!--HEADER-->
${header("index.html")}
<!--/HEADER-->

<main id="portal">
<div id="p-out">
<section class="phero short" aria-labelledby="h1">
  <picture><source media="(max-width:700px)" srcset="images/hero-villa-m.jpg"><img src="images/hero-villa.jpg" alt="Modern white residence with a long pool" fetchpriority="high"></picture>
  <div class="phero-copy gut">
    <div class="wrap">
      <span class="label">Client portal</span>
      <h1 id="h1">Your estate, in one quiet place.</h1>
      <p class="phero-lede">For homeowners, assistants and chiefs of staff. Request a service in two taps, and see everything done at every property.</p>
    </div>
  </div>
</section>
<section class="band gut pintro" aria-label="Sign in">
  <div class="wrap pgrid">
    <div>
      <span class="label">What you can do here</span>
      <ul class="pfeat">
        <li><strong>Work, recorded</strong>Every visit, repair and project at each property, with notes and who carried it out.</li>
        <li><strong>Invoices and open items</strong>What has been paid, what is outstanding, and anything still being worked on.</li>
        <li><strong>The schedule</strong>Home watch visits, vendor appointments, arrivals and storm preparations for each property.</li>
        <li><strong>Requests that reach Chris</strong>Ask a question or request a service; Chris and the team are alerted the moment you send it.</li>
        <li><strong>Preferences, remembered</strong>Household preferences, staff, vehicles and their service history, kept up to date by you.</li>
      </ul>
    </div>
    <div class="pcard">
      <h2>Sign in</h2>
      <form id="signin-form" novalidate>
        <div class="f"><label for="signin-email">Email</label><input id="signin-email" type="email" autocomplete="email" required></div>
        <button class="btn" type="submit">Email me a sign-in link</button>
      </form>
      <p class="fine" id="signin-msg" role="status"></p>
      <p class="fine">Accounts are set up by MCM for each client and their chief of staff. There is no password to remember.</p>
      <div class="demo-only">
        <p class="fine">Preview: the portal is running as a demo with an example client. Anything you change stays in this browser.</p>
        <button class="btn ghost" type="button" id="demo-owner">View as the homeowner</button>
        <button class="btn ghost" type="button" id="demo-cos">View as the chief of staff</button>
      </div>
    </div>
  </div>
</section>
</div>
<div id="p-app" hidden></div>
<dialog id="req-dlg" aria-label="New request"></dialog>
<p class="toast" id="p-toast" role="status" hidden></p>
</main>

<!--CHAT-->
${chat}
<!--/CHAT-->
<!--FOOTER-->
${footer("index.html")}
<!--/FOOTER-->
<script src="assets/q-offline.js" defer></script>
<script src="assets/site.js" defer></script>
<script src="assets/portal-config.js" defer></script>
<script src="assets/portal.js" defer></script>
</body>
</html>
`;
}

// ---------- write ----------
for (const p of PAGES) {
  fs.writeFileSync(`${p.slug}.html`, page(p));
  console.log("wrote", `${p.slug}.html`);
}
fs.writeFileSync("portal.html", portalPage());
fs.writeFileSync("faq.html", faqPage());
console.log("wrote faq.html");
for (const a of AREA_PAGES) {
  fs.writeFileSync(`${a.slug}.html`, areaPage(a));
  console.log("wrote", `${a.slug}.html`);
}
console.log("wrote portal.html");

let home = fs.readFileSync("index.html", "utf8");
const swap = (name, html) => {
  const re = new RegExp(`<!--${name}-->[\\s\\S]*?<!--/${name}-->`);
  if (!re.test(home)) throw new Error(`index.html is missing <!--${name}--> markers`);
  home = home.replace(re, `<!--${name}-->\n${html}\n<!--/${name}-->`);
};
swap("HEADER", header(""));
swap("FOOTER", footer(""));
swap("CHAT", chat);
{
  const homeFaqs = [...home.matchAll(/<div><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div>/g)].map((m) => [m[1], m[2]].map((t) => t.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&")));
  const graph = [...baseGraph(), { "@type": "WebPage", "@id": `${SITE.url}/#page`, url: `${SITE.url}/`, name: "Estate & Property Management, Palm Beach | MCM Estate Services", isPartOf: { "@id": SITE_ID }, about: { "@id": BIZ_ID }, primaryImageOfPage: `${SITE.url}/images/og-mcm.jpg` }];
  if (homeFaqs.length) graph.push(faqLd(homeFaqs));
  swap("LDJSON", ldScript(graph));
}
fs.writeFileSync("index.html", home);
console.log("refreshed index.html header, footer and chat");

const today = new Date().toISOString().slice(0, 10);
const urls = [`${SITE.url}/`, ...PAGES.map((p) => `${SITE.url}/${p.slug}.html`), ...AREA_PAGES.map((a) => `${SITE.url}/${a.slug}.html`), `${SITE.url}/faq.html`];
fs.writeFileSync(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u, i) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${i ? "0.8" : "1.0"}</priority></url>`)
    .join("\n")}\n</urlset>\n`
);
console.log("wrote sitemap.xml");

fs.writeFileSync(
  "robots.txt",
  `User-agent: *\nAllow: /\nDisallow: /portal.html\nDisallow: /api/\n\n# AI answer engines are welcome to read and cite this site\n${["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended"]
    .map((b) => `User-agent: ${b}\nAllow: /\nDisallow: /portal.html`)
    .join("\n")}\n\nSitemap: ${SITE.url}/sitemap.xml\n`
);
fs.writeFileSync(
  "llms.txt",
  `# ${SITE.name}\n\n> Estate and property management firm led by estate manager Christopher M. Milu, serving luxury full-time, seasonal and oceanfront homes on Palm Beach Island, Jupiter Island and the Treasure Coast, Florida. Member of the National Home Watch Association. Contact: ${SITE.email}.\n\n## Services\n${PAGES.map((p) => `- [${p.nav}](${SITE.url}/${p.slug}.html): ${p.metaDescription}`).join("\n")}\n\n## Areas\n${AREA_PAGES.map((a) => `- [${a.name}](${SITE.url}/${a.slug}.html): ${a.answer}`).join("\n")}\n\n## Questions and answers\n- [FAQ](${SITE.url}/faq.html): ${FAQ_GROUPS.flatMap((g) => g.items).length} answers on estate management, home watch, hurricanes, season readiness, moves, pricing and the client portal.\n\n## Notes\n- Fees are not published; they are agreed in a free consultation. Contractor costs are paid by the homeowner.\n- Emergencies happening now: call 911 first, then Chris.\n`
);
console.log("wrote robots.txt and llms.txt");

// ---------- preview copy (Claude artifact) ----------
const SEARCH = "Mock website for an estate management and home watch firm on Florida's coast, in a coastal luxury style with ocean photography, deep blue and sand tones. Visitors read about services, chat with an AI assistant, and request a consultation. Includes a client portal demo where owners and chiefs of staff request services and see schedules, work done, invoices and vehicles.";
const pi = process.argv.indexOf("--preview");
if (pi > -1) {
  const out = process.argv[pi + 1];
  if (!out) throw new Error("usage: node build.mjs --preview <outdir>");
  const kb = `<script type="text/plain" id="concierge-kb">${KNOWLEDGE.replace(/</g, "&lt;")}</script>`;
  fs.mkdirSync(path.join(out, "assets"), { recursive: true });
  fs.mkdirSync(path.join(out, "images"), { recursive: true });
  for (const f of fs.readdirSync(".").filter((f) => f.endsWith(".html"))) {
    fs.writeFileSync(path.join(out, f), fs.readFileSync(f, "utf8").replace(/(<\/title>)/, `$1\n<meta name="claude:search" content="${esc(SEARCH)}">`).replace("</body>", `${kb}\n</body>`));
  }
  for (const f of fs.readdirSync("assets")) fs.copyFileSync(path.join("assets", f), path.join(out, "assets", f));
  for (const f of fs.readdirSync("images")) if (/\.(jpg|svg)$/.test(f)) fs.copyFileSync(path.join("images", f), path.join(out, "images", f));
  fs.copyFileSync("favicon.svg", path.join(out, "favicon.svg"));
  console.log("wrote preview to", out);
}

// ---------- shareable mock copy (static host such as GitHub Pages) ----------
// node build.mjs --mock <outdir> <base-url>
// Hidden from search engines (noindex + robots.txt disallow) until the client signs off.
// Q answers from assets/q-offline.js because a static host has no /api.
const mi = process.argv.indexOf("--mock");
if (mi > -1) {
  const out = process.argv[mi + 1];
  const base = (process.argv[mi + 2] || "").replace(/\/$/, "");
  if (!out || !base) throw new Error("usage: node build.mjs --mock <outdir> <base-url>");
  fs.mkdirSync(path.join(out, "assets"), { recursive: true });
  fs.mkdirSync(path.join(out, "images"), { recursive: true });
  for (const f of fs.readdirSync(".").filter((f) => f.endsWith(".html"))) {
    let s = fs.readFileSync(f, "utf8");
    s = s.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, nofollow">');
    s = s.replace(/<meta name="claude:[^>]*>\n?/g, "");
    const page = f === "index.html" ? "" : f;
    s = s.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${base}/${page}">`);
    s = s.split(`${SITE.url}/images/og-mcm.jpg`).join(`${base}/images/og-mcm.jpg`);
    fs.writeFileSync(path.join(out, f), s);
  }
  for (const f of fs.readdirSync("assets")) {
    let s = fs.readFileSync(path.join("assets", f), "utf8");
    if (f === "site.js") s = s.replace(/sampler=\(\$\('concierge-kb'\)[^;]*;/, "sampler=null;").replace(/\/\/ Q answers through[^\n]*/, "// Q answers through /api/concierge on the live site; otherwise from q-offline.js.");
    if (f === "portal.js") s = s.replace(/sampler = window\.claude[^;]*;/, "sampler = null;");
    fs.writeFileSync(path.join(out, "assets", f), s);
  }
  for (const f of fs.readdirSync("images")) if (/\.(jpg|svg|png)$/.test(f)) fs.copyFileSync(path.join("images", f), path.join(out, "images", f));
  fs.copyFileSync("favicon.svg", path.join(out, "favicon.svg"));
  fs.writeFileSync(path.join(out, "robots.txt"), "# Preview copy: hidden from search until approved\nUser-agent: *\nDisallow: /\n");
  fs.writeFileSync(path.join(out, ".nojekyll"), "");
  console.log("wrote mock copy to", out);
}
