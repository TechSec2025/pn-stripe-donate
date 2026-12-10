// Generates the service pages and the client portal page from content/pages.mjs,
// refreshes the shared header/footer/chat inside index.html, and rewrites sitemap.xml.
// Run from this folder:  node build.mjs
// Preview copy for a Claude artifact (concierge answers through the viewer's Claude):
//   node build.mjs --preview <outdir>
import fs from "node:fs";
import path from "node:path";
import { PAGES, SITE } from "./content/pages.mjs";
import { KNOWLEDGE } from "./api/_knowledge.js";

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
      <a href="${home}#areas">Areas</a>
      <a href="estate-manager-consulting.html">Consulting</a>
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
      <a href="${home}#about">About Chris</a><a href="${home}#areas">Areas</a><a href="${home}#faq">Questions</a><a href="portal.html">Client portal</a>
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
      <p class="fslogan">Purveyors of sublime home management and oversight.</p><p>Estate &amp; Property Management · Consulting</p><p>${AREAS}</p>
    </div>
    <div class="fcol"><span class="flabel">Services</span><ul>${svc}</ul></div>
    <div class="fcol"><span class="flabel">MCM</span><ul><li><a href="${home}#about">About Chris</a></li><li><a href="${home}#areas">Areas</a></li><li><a href="${home}#faq">Questions</a></li><li><a href="${home}#contact">Free consultation</a></li><li><a href="portal.html">Client portal</a></li></ul></div>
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
<title>${esc(p.title)} | ${SITE.name}</title>
<meta name="description" content="${esc(p.metaDescription)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0b3240">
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
fs.writeFileSync("index.html", home);
console.log("refreshed index.html header, footer and chat");

const today = new Date().toISOString().slice(0, 10);
const urls = [`${SITE.url}/`, ...PAGES.map((p) => `${SITE.url}/${p.slug}.html`)];
fs.writeFileSync(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u, i) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${i ? "0.8" : "1.0"}</priority></url>`)
    .join("\n")}\n</urlset>\n`
);
console.log("wrote sitemap.xml");

// ---------- preview copy (Claude artifact) ----------
const SEARCH = "Mock website for an estate management and home watch firm on Florida's coast, in a coastal luxury style with ocean photography, deep blue and sand tones. Visitors read about services, chat with an AI assistant, and request a consultation. Includes a client portal demo where owners and chiefs of staff request services and see schedules, work done, invoices and vehicles.";
const pi = process.argv.indexOf("--preview");
if (pi > -1) {
  const out = process.argv[pi + 1];
  if (!out) throw new Error("usage: node build.mjs --preview <outdir>");
  const kb = `<script type="text/plain" id="concierge-kb">${KNOWLEDGE.replace(/</g, "&lt;")}</script>`;
  fs.mkdirSync(path.join(out, "assets"), { recursive: true });
  fs.mkdirSync(path.join(out, "images"), { recursive: true });
  for (const f of ["index.html", "portal.html", ...PAGES.map((p) => `${p.slug}.html`)]) {
    fs.writeFileSync(path.join(out, f), fs.readFileSync(f, "utf8").replace(/(<\/title>)/, `$1\n<meta name="claude:search" content="${esc(SEARCH)}">`).replace("</body>", `${kb}\n</body>`));
  }
  for (const f of fs.readdirSync("assets")) fs.copyFileSync(path.join("assets", f), path.join(out, "assets", f));
  for (const f of fs.readdirSync("images")) if (/\.(jpg|svg)$/.test(f)) fs.copyFileSync(path.join("images", f), path.join(out, "images", f));
  fs.copyFileSync("favicon.svg", path.join(out, "favicon.svg"));
  console.log("wrote preview to", out);
}
