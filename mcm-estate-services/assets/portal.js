// MCM Estate Services client portal (portal.html).
// For homeowners, assistants and chiefs of staff: request services, see work done,
// invoices, open items, the schedule, vehicles, and household preferences.
// Live mode: Supabase sign-in and tables (see supabase/schema.sql and assets/portal-config.js).
// Demo mode (nothing configured): an example client, stored only in this browser.
(() => {
  const root = document.getElementById("portal");
  if (!root) return;
  const $ = (id) => document.getElementById(id);
  const CFG = window.MCM_PORTAL || {};
  const LIVE = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);

  // ---------- tiny DOM helper (text only; innerHTML only for the static icons below) ----------
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (k === "html") e.innerHTML = v;
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) e.append(kid.nodeType ? kid : String(kid));
    return e;
  }
  const svg = (d) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

  // ---------- what can be requested (kept short on purpose: two taps to send) ----------
  const KINDS = {
    check: { label: "Home check", hint: "A visit to look over the house", icon: svg('<path d="M5 15L16 6l11 9"/><path d="M8 13v13h16V13"/><path d="M13 20l2.5 2.5L20 18"/>') },
    repair: { label: "Repair or maintenance", hint: "Something needs fixing", icon: svg('<path d="M20 5a6 6 0 0 0-6.7 8L5 21.3 10.7 27l8.3-8.3A6 6 0 0 0 27 12l-4 1-3-3 1-4z"/>') },
    vendor: { label: "Vendor visit", hint: "Pool, AC, landscape, cleaning…", icon: svg('<circle cx="16" cy="10" r="4.5"/><path d="M7 27c0-5 4-9 9-9s9 4 9 9"/>') },
    guests: { label: "Guests or arrival", hint: "Open the house, stock the pantry, chef", icon: svg('<path d="M6 27V9l10-4 10 4v18"/><path d="M13 27v-8h6v8"/><path d="M11 13h2M19 13h2"/>') },
    car: { label: "Car service", hint: "Service, detail, registration", icon: svg('<path d="M5 20v-4l3-6h16l3 6v4z"/><path d="M5 20v3h3v-3M24 20v3h3v-3M5 16h22"/>') },
    storm: { label: "Storm prep", hint: "Shutters, furniture, generator", icon: svg('<path d="M9 18a6 6 0 1 1 3-11.2A7 7 0 0 1 25 10a5 5 0 0 1-1 9.9H9z"/><path d="M15 22l-2 4M20 22l-2 4"/>') },
    errand: { label: "Shopping or errand", hint: "Packages, mail, pick-ups", icon: svg('<path d="M7 10h18l-2 16H9z"/><path d="M12 13V9a4 4 0 0 1 8 0v4"/>') },
    question: { label: "Ask a question", hint: "Anything at all", icon: svg('<path d="M4 6h24v15H13l-6 5v-5H4z"/><path d="M13 11a3 3 0 1 1 4 2.8c-.7.3-1 .8-1 1.5"/><path d="M16 18.5v.1"/>') },
  };
  const WHEN = ["As soon as possible", "This week", "Before we arrive", "Pick a date"];
  const STATUS = { received: "Received", scheduled: "Scheduled", in_progress: "In progress", done: "Done" };

  // ---------- preferences the household keeps up to date ----------
  const PREFS = [
    { id: "household", title: "Household", qs: [["members", "Who lives here or visits often", "textarea", "Family, ages, pets"], ["contacts", "Who we should contact, and how", "textarea", "e.g. Text Elena first; call Mrs. Whitmore only if urgent"]] },
    { id: "arrival", title: "Arrivals and departures", qs: [["arrival", "Before you arrive", "textarea", "AC to 72°, flowers in the hall, cars washed, pool heated"], ["departure", "When you leave", "textarea", "Shutters, thermostat, perishables, what to lock away"]] },
    { id: "pantry", title: "Pantry and dining", qs: [["stock", "Always have in the house", "textarea"], ["allergies", "Allergies and dietary needs", "textarea", "We share these with every chef and caterer"], ["chefs", "Chefs and caterers you like", "text"]] },
    { id: "home", title: "The house", qs: [["standards", "How you like the house kept", "textarea", "Linens, florals, outdoor furniture, lighting"], ["vendors", "Vendors to always use or avoid", "textarea"], ["access", "Access notes", "textarea", "Who may enter and when. Never enter alarm or gate codes here: give those to Chris directly."]] },
  ];

  // ---------- example client (demo mode) ----------
  const day = (n) => { const d = new Date(); d.setHours(9, 0, 0, 0); d.setDate(d.getDate() + n); return d.toISOString(); };
  function seed(role) {
    return {
      session: { email: role === "cos" ? "elena@example.com" : "whitmore@example.com", role },
      user: role === "cos" ? { name: "Elena Ruiz", title: "Chief of staff" } : { name: "Catherine Whitmore", title: "Homeowner" },
      client: { name: "The Whitmore Family" },
      team: [["Catherine Whitmore", "Homeowner"], ["James Whitmore", "Homeowner"], ["Elena Ruiz", "Chief of staff"], ["Marco Diaz", "House manager, Palm Beach"]],
      properties: [
        { id: "pb", name: "Ocean Boulevard", area: "Palm Beach Island", status: "In residence" },
        { id: "ji", name: "Jupiter Island", area: "Jupiter Island", status: "Closed for the season" },
      ],
      schedule: [
        { at: day(1), prop: "pb", title: "Pool service and filter clean", who: "Pool contractor" },
        { at: day(2), prop: "ji", title: "Home watch visit", who: "Chris Milu" },
        { at: day(4), prop: "pb", title: "Generator annual service", who: "Generator contractor" },
        { at: day(6), prop: "pb", title: "Guests arrive (party of 6): chef dinner", who: "Private chef, arranged by MCM" },
        { at: day(9), prop: "ji", title: "Home watch visit", who: "Chris Milu" },
        { at: day(12), prop: "pb", title: "Range Rover: 30,000-mile service, collected from the house", who: "Dealer service" },
      ],
      open: [
        { prop: "pb", title: "Guest suite shower: slow leak at valve", status: "Plumber booked", since: day(-3) },
        { prop: "ji", title: "Dock lighting: two fixtures out", status: "Parts ordered", since: day(-8) },
        { prop: "pb", title: "Gate keypad replacement", status: "Awaiting your approval of quote", since: day(-2) },
      ],
      work: [
        { at: day(-1), prop: "pb", title: "Weekly home check", by: "Chris Milu", notes: "Mechanical systems, security, water and irrigation all normal. Irrigation zone 4 timer adjusted." },
        { at: day(-3), prop: "pb", title: "Shower leak inspected", by: "Chris Milu", notes: "Slow leak at the guest suite valve. Plumber booked; water to that fixture shut off meanwhile." },
        { at: day(-5), prop: "ji", title: "Home watch visit", by: "Chris Milu", notes: "All normal. Mail collected and forwarded. Photos sent by text." },
        { at: day(-9), prop: "pb", title: "Arrival readiness", by: "MCM team", notes: "House opened, AC set to 72°, pantry stocked, flowers in the hall, cars washed." },
        { at: day(-16), prop: "ji", title: "Seawall and dock inspection", by: "Marine contractor, supervised by Chris", notes: "No damage after last month's high tides. Two dock lights out; parts ordered." },
        { at: day(-30), prop: "pb", title: "Hurricane binder reviewed after season", by: "Chris Milu", notes: "Shutters stored, generator log updated, provider list refreshed." },
      ],
      invoices: [
        { no: "MCM-1048", at: day(-4), prop: "pb", desc: "Estate management, November", amount: 4850, status: "paid" },
        { no: "MCM-1047", at: day(-4), prop: "ji", desc: "Home watch, November (4 visits)", amount: 1200, status: "paid" },
        { no: "V-2291", at: day(-12), prop: "pb", desc: "Pool contractor: pump seal replacement", amount: 640, status: "paid" },
        { no: "V-2310", at: day(-2), prop: "pb", desc: "Plumber: guest suite valve (deposit)", amount: 450, status: "due" },
        { no: "MCM-1032", at: day(-34), prop: "pb", desc: "Estate management, October", amount: 4850, status: "paid" },
      ],
      vehicles: [
        { name: "Range Rover", detail: "Black · Palm Beach", next: "30,000-mile service " + new Date(day(12)).toLocaleDateString(undefined, { month: "short", day: "numeric" }), history: [["Detailed", day(-9)], ["Registration renewed", day(-60)], ["Tires rotated", day(-120)]] },
        { name: "Mercedes S-Class", detail: "Silver · Palm Beach", next: "Detail before guests arrive", history: [["Annual service", day(-75)], ["Detailed", day(-9)]] },
        { name: "Golf cart", detail: "Jupiter Island", next: "Battery check on next visit", history: [["Battery maintained", day(-16)]] },
      ],
      prefs: {
        household: { members: "Catherine and James; Lily (14) and Max (11); Biscuit, a golden retriever.", contacts: "Text Elena first for anything routine. Call Catherine only if urgent." },
        arrival: { arrival: "AC to 72°, white flowers in the hall, pool heated to 84°, both cars washed.", departure: "Shutters on the east side, thermostat to 78°, perishables cleared, cars covered." },
        pantry: { stock: "Sparkling water, oat milk, fresh berries, dog food (salmon).", allergies: "Max: tree nuts (severe). Please tell every chef and caterer.", chefs: "" },
        home: { standards: "Fresh linens in guest rooms before any arrival. Outdoor cushions stored when away.", vendors: "", access: "Marco has full access. Housekeeping Tuesdays and Fridays only." },
      },
      requests: [
        { id: "r1", kind: "guests", prop: "pb", when: "Pick a date", date: day(6).slice(0, 10), notes: "Dinner for 6 on Saturday. Chef please, no tree nuts.", status: "scheduled", note: "Chef confirmed for 7pm; menu sent to Elena.", by: "Elena Ruiz", at: day(-2) },
        { id: "r2", kind: "repair", prop: "pb", when: "As soon as possible", notes: "Guest shower dripping.", status: "in_progress", note: "Plumber booked; water to that fixture shut off.", by: "Catherine Whitmore", at: day(-3) },
      ],
    };
  }

  // ---------- storage ----------
  const loadScript = (src) => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });

  const demoStore = (() => {
    const KEY = "mcm-portal-demo";
    let mem = null;
    const read = () => { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (_) {} return mem; };
    const write = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (_) {} };
    return {
      async session() { return read()?.session || null; },
      async signIn() { return "demo"; },
      async signOut() { mem = null; try { localStorage.removeItem(KEY); } catch (_) {} },
      async start(role) { mem = seed(role); write(); },
      async load() { return read(); },
      async addRequest(r) { const d = read(); const row = { ...r, id: String(Date.now()), status: "received", by: d.user.name, at: new Date().toISOString() }; d.requests.unshift(row); write(); return row; },
      async savePrefs(p) { read().prefs = p; write(); },
    };
  })();

  let sb = null;
  const liveStore = {
    async init() {
      await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js");
      sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey);
    },
    async session() { const { data } = await sb.auth.getSession(); const s = data.session; return s ? { email: s.user.email, id: s.user.id } : null; },
    async signIn(email) { const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname, shouldCreateUser: false } }); if (error) throw error; return "sent"; },
    async signOut() { await sb.auth.signOut(); },
    async load() {
      const q = async (t, order) => { let r = sb.from(t).select("*"); if (order) r = r.order(order, { ascending: order === "at" && t === "schedule" }); const { data, error } = await r; if (error) throw error; return data || []; };
      const [me] = await q("my_membership");
      if (!me) return null;
      const [properties, schedule, open, work, invoices, vehicles, prefsRows, requests] = await Promise.all([
        q("properties"), q("schedule", "at"), q("open_items"), q("work_log", "at"), q("invoices", "at"), q("vehicles"), q("preferences"), q("requests", "at"),
      ]);
      return {
        session: await this.session(), user: { name: me.name, title: me.title }, client: { name: me.client_name, id: me.client_id }, team: [],
        properties, schedule: schedule.filter((s) => s.at >= new Date().toISOString().slice(0, 10)), open, work, invoices,
        vehicles: vehicles.map((v) => ({ ...v, history: v.history || [] })), prefs: prefsRows[0]?.prefs || {}, requests,
      };
    },
    async addRequest(r) { const { data, error } = await sb.from("requests").insert({ kind: r.kind, prop: r.prop, when_text: r.when, date: r.date || null, notes: r.notes, urgent: !!r.urgent }).select().single(); if (error) throw error; return { ...data, when: data.when_text }; },
    async savePrefs(p) { const { error } = await sb.from("preferences").upsert({ prefs: p }); if (error) throw error; },
  };
  const store = LIVE ? liveStore : demoStore;

  // ---------- helpers ----------
  let D = null; // loaded data
  let prop = "all";
  let tab = "overview";
  const propName = (id) => D.properties.find((p) => p.id === id)?.name || "";
  const inProp = (x) => prop === "all" || x.prop === prop;
  const fmt = (iso, opts) => new Date(iso).toLocaleDateString(undefined, opts || { weekday: "short", month: "short", day: "numeric" });
  const money = (n) => (n ? "$" + Number(n).toLocaleString() : "Example");
  const toast = (msg) => { const t = $("p-toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 4200); };
  const tagFor = (id) => (prop === "all" && D.properties.length > 1 ? h("span", { class: "ptag" }, propName(id)) : null);

  // ---------- sign in ----------
  async function boot() {
    if (LIVE) { try { await liveStore.init(); } catch (_) { $("signin-msg").textContent = "The portal could not load. Please try again."; return; } }
    root.classList.toggle("is-demo", !LIVE);
    const q = new URLSearchParams(location.search);
    if (!LIVE && (q.get("demo") === "owner" || q.get("demo") === "cos" || location.hash === "#example")) await demoStore.start(q.get("demo") || "owner");
    const s = await store.session();
    if (s) return enter();
    $("signin-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = $("signin-email").value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { $("signin-msg").textContent = "Please enter your email address."; return; }
      if (!LIVE) { $("signin-msg").textContent = "This preview has no live accounts yet. Use one of the example views below."; return; }
      try { await store.signIn(email); $("signin-msg").textContent = "Check your email for a sign-in link. If you do not receive one, ask Chris to add you."; }
      catch (_) { $("signin-msg").textContent = "We could not send a link to that address. Please contact Chris to be added."; }
    });
    $("demo-owner")?.addEventListener("click", async () => { await demoStore.start("owner"); enter(); });
    $("demo-cos")?.addEventListener("click", async () => { await demoStore.start("cos"); enter(); });
    if (LIVE && sb) sb.auth.onAuthStateChange((ev) => { if (ev === "SIGNED_IN" && !D) enter(); });
  }

  async function enter() {
    try { D = await store.load(); } catch (_) { D = null; }
    if (!D) { $("signin-msg").textContent = "Your account is not linked to a client yet. Please contact Chris."; return; }
    $("p-out").hidden = true;
    $("p-app").hidden = false;
    document.body.classList.add("solid-head");
    $("hdr")?.classList.add("solid");
    render();
    scrollTo({ top: 0 });
  }

  // ---------- the dashboard ----------
  function render() {
    const app = $("p-app");
    app.textContent = "";
    const hour = new Date().getHours();
    const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    const first = D.user.name.split(" ")[0];

    const props = h("div", { class: "propbar", role: "group", "aria-label": "Property" },
      [{ id: "all", name: "All properties" }, ...D.properties].map((p) =>
        h("button", { type: "button", "aria-pressed": String(prop === p.id), onclick: () => { prop = p.id; render(); } }, p.name, p.status ? h("small", {}, p.status) : null)));

    const tiles = h("div", { class: "kinds" }, Object.entries(KINDS).map(([k, v]) =>
      h("button", { class: "kind", type: "button", onclick: () => openRequest(k) }, h("span", { html: v.icon }), h("b", {}, v.label), h("i", {}, v.hint))));

    const TABS = [["overview", "Overview"], ["schedule", "Schedule"], ["work", "Work done"], ["invoices", "Invoices"], ["requests", "Requests"], ["vehicles", "Vehicles"], ["prefs", "Preferences"]];
    const tabs = h("div", { class: "ptabs", role: "tablist" }, TABS.map(([id, label]) =>
      h("button", { type: "button", role: "tab", "aria-selected": String(tab === id), onclick: () => { tab = id; render(); document.querySelector(".ptabs")?.scrollIntoView({ block: "nearest" }); } }, label)));

    app.append(h("section", { class: "band gut dash" }, h("div", { class: "wrap" },
      h("div", { class: "dash-hd" },
        h("div", {}, h("span", { class: "label" }, D.client.name + (D.user.title ? " · " + D.user.title : "")), h("h1", { class: "ptitle" }, `${greet}, ${first}.`)),
        h("div", { class: "dash-acts" }, h("button", { class: "tlink", type: "button", onclick: async () => { await store.signOut(); location.href = "portal.html"; } }, "Sign out"))),
      !LIVE ? h("p", { class: "demo-note" }, "Example client for this preview. Names, dates and records are made up, and anything you change stays in this browser.") : null,
      props,
      h("h2", { class: "sec-h small reqh" }, "What do you need?"),
      tiles,
      tabs,
      h("div", { class: "ppanel", role: "tabpanel" }, PANELS[tab]()))));
  }

  const empty = (t) => h("p", { class: "muted empty" }, t);
  const row = (when, title, sub, extra) => h("li", { class: when ? "prow" : "prow nw" }, when ? h("span", { class: "pwhen" }, when) : null, h("div", {}, h("strong", {}, title), sub ? h("p", {}, sub) : null), extra || null);

  const PANELS = {
    overview() {
      const next = D.schedule.filter(inProp).slice(0, 4);
      const open = D.open.filter(inProp);
      const done = D.work.filter(inProp).slice(0, 3);
      const due = D.invoices.filter((i) => inProp(i) && i.status === "due");
      return h("div", { class: "dash-grid" },
        h("div", {},
          panel("Coming up", "schedule", next.length ? h("ul", { class: "plist" }, next.map((s) => row(fmt(s.at), s.title, s.who, tagFor(s.prop)))) : empty("Nothing scheduled.")),
          panel("Recently completed", "work", done.length ? h("ul", { class: "plist" }, done.map((w) => row(fmt(w.at), w.title, w.notes, tagFor(w.prop)))) : empty("No work recorded yet."))),
        h("div", {},
          panel("Open items", null, open.length ? h("ul", { class: "plist" }, open.map((o) => row("", o.title, o.status, tagFor(o.prop)))) : empty("Nothing open. Everything is in order.")),
          panel("Invoices due", "invoices", due.length ? h("ul", { class: "plist" }, due.map((i) => row(fmt(i.at), i.desc, i.no, tagFor(i.prop)))) : empty("Nothing outstanding.")),
          askBox()));
    },
    schedule() {
      const list = D.schedule.filter(inProp);
      return list.length ? h("ul", { class: "plist big" }, list.map((s) => row(fmt(s.at, { weekday: "long", month: "short", day: "numeric" }), s.title, s.who, tagFor(s.prop)))) : empty("Nothing scheduled.");
    },
    work() {
      const list = D.work.filter(inProp);
      return list.length ? h("ul", { class: "plist big" }, list.map((w) => row(fmt(w.at), w.title, `${w.notes} (${w.by})`, tagFor(w.prop)))) : empty("No work recorded yet.");
    },
    invoices() {
      const list = D.invoices.filter(inProp);
      if (!list.length) return empty("No invoices yet.");
      return h("div", { class: "tablewrap" }, h("table", { class: "ptable" },
        h("thead", {}, h("tr", {}, ["Date", "Invoice", "Description", "Property", "Amount", "Status"].map((t) => h("th", { scope: "col" }, t)))),
        h("tbody", {}, list.map((i) => h("tr", {}, h("td", {}, fmt(i.at, { month: "short", day: "numeric", year: "numeric" })), h("td", {}, i.no), h("td", {}, i.desc), h("td", {}, propName(i.prop)), h("td", {}, money(i.amount)), h("td", {}, h("span", { class: "pill " + (i.status === "paid" ? "s-done" : "s-due") }, i.status === "paid" ? "Paid" : "Due")))))));
    },
    requests() {
      const list = D.requests.filter(inProp);
      return h("div", {}, list.length ? h("ul", { class: "req-list" }, list.map(reqRow)) : empty("No requests yet. Use the buttons above to send one."));
    },
    vehicles() {
      return h("div", { class: "vgrid" }, D.vehicles.map((v) => h("article", { class: "panel" },
        h("span", { class: "k" }, v.detail), h("h3", {}, v.name), h("p", { class: "vnext" }, "Next: " + v.next),
        h("ul", { class: "vhist" }, v.history.map(([t, at]) => h("li", {}, h("span", {}, fmt(at, { month: "short", day: "numeric", year: "numeric" })), t))),
        h("button", { class: "btn ghost", type: "button", onclick: () => openRequest("car", v.name) }, "Request service"))));
    },
    prefs() {
      const form = h("form", { class: "pform", novalidate: true });
      PREFS.forEach((sec) => {
        const fs = h("fieldset", { class: "psec" }, h("legend", {}, sec.title));
        sec.qs.forEach(([key, label, type, hint]) => {
          const id = `pf-${sec.id}-${key}`;
          const val = D.prefs?.[sec.id]?.[key] || "";
          const input = type === "textarea" ? h("textarea", { id, name: `${sec.id}.${key}`, placeholder: hint || "" }, val) : h("input", { id, name: `${sec.id}.${key}`, value: val, placeholder: hint || "" });
          fs.append(h("div", { class: "f full" }, h("label", { for: id }, label), input));
        });
        form.append(fs);
      });
      form.append(h("div", { class: "pform-acts" }, h("button", { class: "btn", type: "submit" }, "Save preferences"), h("span", { class: "fine" }, "Chris and the team see changes straight away.")));
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const p = {};
        new FormData(form).forEach((v, k) => { const [s, q] = k.split("."); (p[s] = p[s] || {})[q] = String(v).trim(); });
        try { await store.savePrefs(p); D.prefs = p; toast("Saved. The team will work from these."); } catch (_) { toast("Could not save just now. Please try again."); }
      });
      return h("div", { class: "wrap narrow0" }, form, h("div", { class: "panel teamp" }, h("span", { class: "k" }, "Who can sign in"), h("ul", { class: "plist" }, (D.team || []).map(([n, r]) => row("", n, r)))));
    },
  };

  function panel(title, link, body) {
    return h("section", { class: "panel" },
      h("div", { class: "panel-h" }, h("h3", {}, title), link ? h("button", { class: "tlink", type: "button", onclick: () => { tab = link; render(); } }, "See all") : null),
      body);
  }

  function reqRow(r) {
    const k = KINDS[r.kind] || KINDS.question;
    return h("li", { class: "req" },
      h("span", { class: "req-k", html: k.icon }),
      h("div", {},
        h("div", { class: "req-top" }, h("strong", {}, k.label), h("span", { class: "pill s-" + r.status }, STATUS[r.status] || r.status), r.urgent ? h("span", { class: "pill s-due" }, "Urgent") : null, tagFor(r.prop)),
        h("p", {}, r.notes || ""),
        h("p", { class: "fine" }, `${r.when === "Pick a date" && r.date ? fmt(r.date) : r.when || ""} · sent by ${r.by || "you"}, ${fmt(r.at)}`),
        r.note ? h("p", { class: "note" }, r.note) : null));
  }

  // ---------- ask about this property (AI, answers only from the records above) ----------
  let sampler;
  async function getSampler() {
    if (sampler !== undefined) return sampler;
    sampler = window.claude && window.claude.use ? await window.claude.use("sample").catch(() => null) : null;
    return sampler;
  }
  function recordsText() {
    const P = (id) => propName(id);
    return JSON.stringify({
      today: new Date().toDateString(), client: D.client.name, properties: D.properties,
      schedule: D.schedule.map((s) => ({ date: fmt(s.at), property: P(s.prop), title: s.title, who: s.who })),
      open_items: D.open.map((o) => ({ property: P(o.prop), title: o.title, status: o.status })),
      work_done: D.work.map((w) => ({ date: fmt(w.at), property: P(w.prop), title: w.title, notes: w.notes, by: w.by })),
      invoices: D.invoices.map((i) => ({ date: fmt(i.at), no: i.no, desc: i.desc, property: P(i.prop), status: i.status })),
      vehicles: D.vehicles.map((v) => ({ name: v.name, next: v.next, history: v.history.map(([t, at]) => `${t} ${fmt(at)}`) })),
      preferences: D.prefs, requests: D.requests.map((r) => ({ type: (KINDS[r.kind] || {}).label, property: P(r.prop), notes: r.notes, status: r.status, office_note: r.note })),
    });
  }
  const ASK_RULES = "You are Q, MCM Estate Services' AI assistant. You answer questions from a homeowner or their chief of staff about their properties, using ONLY the JSON records provided by MCM Estate Services. Reply in 1 to 3 plain sentences, warm and precise, no markdown. If the records do not contain the answer, say so and suggest sending a question to Chris with the 'Ask a question' button. Never invent dates, amounts, vendors or work. Never claim to book anything. Return JSON: {\"reply\": string}.";
  async function askRecords(question) {
    const s = await getSampler();
    if (s) {
      const d = await s.json([{ role: "user", content: `${ASK_RULES}\n\nRECORDS:\n${recordsText()}\n\nQUESTION: ${question}` }], { cache: false });
      return d && d.reply;
    }
    if (!LIVE) return null;
    const { data } = await sb.auth.getSession();
    const r = await fetch("/api/portal", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + data.session.access_token }, body: JSON.stringify({ question }) });
    if (!r.ok) throw new Error("http " + r.status);
    return (await r.json()).reply;
  }
  function askBox() {
    const out = h("p", { class: "learned", "aria-live": "polite" });
    const ta = h("textarea", { id: "askq", rows: "1", maxlength: "500", placeholder: "When is the next visit at Jupiter Island?" });
    const form = h("form", { class: "askbox" },
      h("label", { for: "askq" }, "Ask Q about your properties"),
      h("div", { class: "askrow" }, ta, h("button", { class: "btn", type: "submit" }, "Ask")),
      out, h("p", { class: "fine" }, "Answers come from your records here. For anything new, send Chris a question."));
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = ta.value.trim(); if (!q) return;
      out.textContent = "One moment…";
      try { out.textContent = (await askRecords(q)) || "This answer needs the live portal. Please send Chris a question instead."; }
      catch (_) { out.textContent = "I could not answer just now. Please send Chris a question instead."; }
    });
    return form;
  }

  // ---------- the request dialog: property, when, a line of detail, send ----------
  function openRequest(kind, prefill) {
    const dlg = $("req-dlg");
    const k = KINDS[kind];
    dlg.textContent = "";
    let when = WHEN[0];
    const propSel = h("select", { id: "rq-prop", name: "prop" }, D.properties.map((p) => h("option", { value: p.id, selected: p.id === prop || null }, `${p.name} · ${p.area}`)));
    const date = h("input", { id: "rq-date", type: "date", hidden: true, min: new Date().toISOString().slice(0, 10) });
    const seg = h("div", { class: "seg", role: "group", "aria-label": "When" }, WHEN.map((w) => h("button", { type: "button", "aria-pressed": String(w === when), onclick: (e) => {
      when = w; seg.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget))); date.hidden = w !== "Pick a date"; if (!date.hidden) date.focus();
    } }, w)));
    const notes = h("textarea", { id: "rq-notes", rows: "3", placeholder: kind === "question" ? "Your question" : "A few words is plenty" }, prefill ? prefill + ": " : "");
    const urgent = h("input", { id: "rq-urgent", type: "checkbox" });
    const form = h("form", { class: "reqform" },
      h("div", { class: "dlg-hd" }, h("h2", {}, k.label), h("button", { class: "xbtn", type: "button", "aria-label": "Close", onclick: () => dlg.close() }, "×")),
      D.properties.length > 1 ? h("div", { class: "f" }, h("label", { for: "rq-prop" }, "Property"), propSel) : null,
      kind === "question" ? null : h("div", { class: "f" }, h("span", { class: "flab" }, "When"), seg, date),
      h("div", { class: "f" }, h("label", { for: "rq-notes" }, kind === "question" ? "Question" : "Details"), notes),
      h("label", { class: "urg" }, urgent, " This is urgent"),
      h("div", { class: "pform-acts" }, h("button", { class: "btn", type: "submit" }, "Send to Chris"), h("span", { class: "fine" }, "Chris and the team are notified straight away.")),
      h("p", { class: "fine" }, "In an emergency, call 911 first. Never send alarm or gate codes here."));
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const r = { kind, prop: D.properties.length > 1 ? propSel.value : D.properties[0]?.id, when: kind === "question" ? "" : when, date: when === "Pick a date" ? date.value : "", notes: notes.value.trim(), urgent: urgent.checked };
      if (kind === "question" && !r.notes) { notes.focus(); return; }
      try {
        const row = await store.addRequest(r);
        if (LIVE) D.requests.unshift(row);
        dlg.close();
        tab = "requests"; render();
        toast(`Sent. Chris and the team have been notified${r.urgent ? " that it is urgent" : ""}.`);
      } catch (_) { toast("Could not send just now. Please try again, or text Chris."); }
    });
    dlg.append(form);
    dlg.showModal();
    (kind === "question" ? notes : form.querySelector(".seg button"))?.focus();
  }

  boot();
})();
