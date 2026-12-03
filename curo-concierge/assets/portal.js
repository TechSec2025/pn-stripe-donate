// CŪRŌ client portal (members.html).
// Live mode: Supabase sign-in and storage + /api/portal for the AI (configure assets/portal-config.js).
// Demo mode (nothing configured): everything stays in this browser, so the portal can be tried safely.
(() => {
  const root = document.getElementById("portal");
  if (!root) return;
  const $ = (id) => document.getElementById(id);
  const CFG = window.CURO_PORTAL || {};
  const LIVE = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);

  // ---------- tiny DOM helper (text only, never innerHTML with data) ----------
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (k === "html") e.innerHTML = v; // only for static icons below
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) e.append(kid.nodeType ? kid : String(kid));
    return e;
  }
  const svg = (d) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

  // ---------- what can be requested ----------
  const F = (key, label, type = "text", ph = "") => ({ key, label, type, ph });
  const KINDS = {
    car: { label: "Car", icon: svg('<path d="M5 20v-4l3-6h16l3 6v4z"/><path d="M5 20v3h3v-3M24 20v3h3v-3M5 16h22"/><circle cx="10" cy="18" r=".6"/><circle cx="22" cy="18" r=".6"/>'),
      fields: [F("from", "Pick-up", "text", "Residence, airport, address"), F("to", "Drop-off"), F("when", "Date and time", "datetime-local"), F("guests", "Passengers", "number"), F("pref", "Vehicle"), F("notes", "Notes", "textarea")] },
    yacht: { label: "Yacht", icon: svg('<path d="M4 21h24l-3 5H7z"/><path d="M16 4v15M16 6l8 11h-8M16 9l-6 8h6"/>'),
      fields: [F("from", "Departing from", "text", "Marina"), F("to", "Destination or route"), F("when", "Departure", "datetime-local"), F("until", "Return", "datetime-local"), F("guests", "Guests", "number"), F("pref", "Vessel"), F("notes", "Catering and notes", "textarea")] },
    flight: { label: "Private flight", icon: svg('<path d="M3 18l26-8-3 4-10 3-4 8-2-1 1-6-6 2-2-1z"/>'),
      fields: [F("from", "From", "text", "e.g. PBI"), F("to", "To"), F("when", "Departure", "datetime-local"), F("until", "Return (optional)", "datetime-local"), F("guests", "Passengers", "number"), F("pref", "Aircraft"), F("notes", "Catering and notes", "textarea")] },
    hotel: { label: "Hotel", icon: svg('<path d="M4 25V8M4 19h24v6M4 15h6a3 3 0 0 1 3 3v1"/><path d="M13 15h11a4 4 0 0 1 4 4"/>'),
      fields: [F("to", "Destination"), F("when", "Check-in", "date"), F("until", "Check-out", "date"), F("guests", "Guests", "number"), F("pref", "Hotel and room"), F("notes", "Notes", "textarea")] },
    dining: { label: "Dining", icon: svg('<path d="M10 4v8a2 2 0 0 0 4 0V4M12 4v24M21 28V4c3 2 4 6 4 10h-4"/>'),
      fields: [F("to", "Restaurant or area"), F("when", "Date and time", "datetime-local"), F("guests", "Guests", "number"), F("pref", "Seating"), F("notes", "Dietary notes", "textarea")] },
    other: { label: "Something else", icon: svg('<path d="M16 4v6M16 22v6M4 16h6M22 16h6M8 8l3 3M21 21l3 3M8 24l3-3M21 11l3-3"/>'),
      fields: [F("notes", "What do you need?", "textarea"), F("when", "When (optional)", "datetime-local")] },
  };
  const STATUS = { requested: "Received", in_progress: "In progress", confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled" };
  const RATINGS = { loved: "Loved it", fine: "It was fine", not_again: "Not again" };

  // ---------- profile questions ----------
  const Q = (key, label, type = "text", hint = "") => ({ key, label, type, hint });
  const SECTIONS = [
    { id: "about", title: "About you", qs: [Q("name", "Name"), Q("phone", "Telephone", "tel"), Q("residence", "Primary residence", "text", "e.g. Palm Beach"), Q("household", "Your household", "textarea", "Who travels with you: partner, children and their ages, staff, pets")] },
    { id: "travel", title: "Travel", qs: [Q("airports", "Home airports", "tags", "e.g. PBI, FXE"), Q("aircraft", "Preferred aircraft or cabin", "text", "e.g. Gulfstream G650, or super-midsize"), Q("destinations", "Places you love to go", "tags"), Q("avoid", "Places you would rather avoid", "tags"), Q("rhythm", "Your travel rhythm", "textarea", "e.g. Aspen every February, the Hamptons in summer, London for Wimbledon")] },
    { id: "hotels", title: "Hotels", qs: [Q("loves", "Hotels you love", "tags"), Q("avoids", "Hotels you avoid", "tags"), Q("room", "Room preferences", "text", "High floor, ocean view, connecting rooms, feather-free")] },
    { id: "dining", title: "Food and dining", qs: [Q("loves", "Cuisines and dishes you love", "tags"), Q("dislikes", "Dislikes", "tags"), Q("allergies", "Allergies and dietary needs", "tags", "We carry these into every booking"), Q("restaurants", "Favourite restaurants", "tags")] },
    { id: "ground", title: "Cars and drivers", qs: [Q("car", "Preferred vehicle", "text", "e.g. black Escalade, Range Rover"), Q("driver", "Driver notes", "text", "Quiet ride, still water, child seats")] },
    { id: "yacht", title: "Yachts", qs: [Q("size", "Vessel size or style", "text", "e.g. 80–120 ft motor yacht"), Q("marinas", "Preferred marinas", "tags"), Q("notes", "On board", "text", "Water toys, chef, favourite anchorages")] },
    { id: "more", title: "Anything else", qs: [Q("anything", "What should we always remember?", "textarea", "Celebrations, routines, the things that make a trip feel right")] },
  ];
  const get = (o, s, k) => (o && o[s] && o[s][k]) || (SECTIONS.find((x) => x.id === s)?.qs.find((q) => q.key === k)?.type === "tags" ? [] : "");
  const list = (a) => (Array.isArray(a) ? a : []).filter(Boolean);

  // ---------- storage ----------
  const loadScript = (src) => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });

  const demoStore = (() => {
    const KEY = "curo-portal-demo";
    let mem = null;
    const read = () => { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (_) {} return (mem = mem || { session: null, profile: null, learned: {}, requests: [] }); };
    const write = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (_) {} };
    return {
      async session() { return read().session; },
      async signIn(email) { read().session = { email }; write(); return "in"; },
      async signOut() { read(); mem = { session: null, profile: null, learned: {}, requests: [] }; write(); },
      async load() { const d = read(); return d.profile ? { profile: d.profile, learned: d.learned || {} } : null; },
      async saveProfile(p) { read().profile = p; write(); },
      async saveLearned(l) { read().learned = l; write(); },
      async requests() { return read().requests.slice().sort((a, b) => b.created_at.localeCompare(a.created_at)); },
      async addRequest(kind, details) { const r = { id: String(Date.now()), kind, details, status: "requested", created_at: new Date().toISOString() }; read().requests.push(r); write(); return r; },
      async rate(id, rating) { const r = read().requests.find((x) => x.id === id); if (r) r.rating = rating; write(); },
      async demoAdvance(id) { const r = read().requests.find((x) => x.id === id); if (r) { r.status = "completed"; r.office_note = "Demo: marked completed by the office."; } write(); },
      async seed(data) { mem = data; write(); },
    };
  })();

  let sb = null;
  const liveStore = {
    async init() {
      await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js");
      sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey);
    },
    async session() { const { data } = await sb.auth.getSession(); const s = data.session; return s ? { email: s.user.email, id: s.user.id, token: s.access_token } : null; },
    async signIn(email) { const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } }); if (error) throw error; return "sent"; },
    async signOut() { await sb.auth.signOut(); },
    async load() { const { data, error } = await sb.from("client_profiles").select("profile,learned").maybeSingle(); if (error) throw error; return data; },
    async saveProfile(profile) { const s = await this.session(); const { error } = await sb.from("client_profiles").upsert({ user_id: s.id, profile }); if (error) throw error; },
    async saveLearned(learned) { const s = await this.session(); const { error } = await sb.from("client_profiles").update({ learned }).eq("user_id", s.id); if (error) throw error; },
    async requests() { const { data, error } = await sb.from("client_requests").select("*").order("created_at", { ascending: false }).limit(100); if (error) throw error; return data; },
    async addRequest(kind, details) { const { data, error } = await sb.from("client_requests").insert({ kind, details }).select().single(); if (error) throw error; return data; },
    async rate(id, rating) { const { error } = await sb.from("client_requests").update({ rating }).eq("id", id); if (error) throw error; },
  };
  const store = LIVE ? liveStore : demoStore;

  // ---------- the AI ----------
  // Live: /api/portal reads the member's data itself with their token.
  // Artifact preview: the viewer's Claude via window.claude. Otherwise: a simple local version.
  let sampler;
  async function getSampler() {
    if (sampler !== undefined) return sampler;
    sampler = ($("portal-kb") && window.claude && window.claude.use) ? await window.claude.use("sample").catch(() => null) : null;
    return sampler;
  }
  async function ai(task, text) {
    if (LIVE) {
      const s = await store.session();
      const r = await fetch("/api/portal", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + s.token }, body: JSON.stringify({ task, text }) });
      if (!r.ok) throw new Error("ai " + r.status);
      return r.json();
    }
    const s = await getSampler();
    if (s) {
      const data = { TODAY: new Date().toISOString().slice(0, 10), PROFILE: state.profile || {}, HISTORY: state.requests.map(({ kind, details, status, rating, created_at }) => ({ kind, details, status, rating, created_at })) };
      const content = $("portal-kb").textContent + `\n\nTASK: ${task}\n\n<member_data>\n${JSON.stringify(data)}\n</member_data>` + (task === "draft" ? `\n\n<member_request>\n${text}\n</member_request>` : "") + "\n\nRespond with the JSON object only.";
      return s.json([{ role: "user", content }], { cache: false });
    }
    return task === "draft" ? localDraft(text) : localAnticipate();
  }

  // simple stand-ins used when no AI is reachable (demo on a plain web server)
  const month = (iso) => { try { return new Date(iso).toLocaleDateString("en-US", { month: "long", year: "numeric" }); } catch (_) { return ""; } };
  function localAnticipate() {
    const p = state.profile || {}, rs = state.requests;
    const loved = rs.filter((r) => r.rating === "loved"), nope = rs.filter((r) => r.rating === "not_again");
    const likes = [...new Set([...loved.map((r) => r.details.pref || r.details.to), ...list(get(p, "hotels", "loves")), ...list(get(p, "dining", "restaurants")), ...list(get(p, "travel", "destinations"))].filter(Boolean))].slice(0, 8);
    const dislikes = [...new Set([...nope.map((r) => r.details.pref || r.details.to), ...list(get(p, "hotels", "avoids")), ...list(get(p, "dining", "dislikes")), ...list(get(p, "dining", "allergies")).map((a) => "No " + a.charAt(0).toLowerCase() + a.slice(1))].filter(Boolean))].slice(0, 8);
    const ap = list(get(p, "travel", "airports"))[0], car = get(p, "ground", "car"), allergies = list(get(p, "dining", "allergies")).join(", ");
    const bits = [];
    if (ap || get(p, "travel", "aircraft")) bits.push(`You usually fly from ${ap || "home"}${get(p, "travel", "aircraft") ? " on a " + get(p, "travel", "aircraft") : ""}.`);
    if (likes.length) bits.push(`You have loved ${likes.slice(0, 3).join(", ")}.`);
    if (dislikes.length) bits.push(`We keep ${dislikes.slice(0, 3).join(", ")} off the table.`);
    const sug = [];
    const lf = loved.find((r) => r.kind === "flight");
    if (lf) sug.push({ kind: "flight", title: `Return to ${lf.details.to}`, why: `You loved your trip to ${lf.details.to} in ${month(lf.details.when || lf.created_at)}.`, from: lf.details.from || ap || "", to: lf.details.to || "", when: "", until: "", guests: lf.details.guests || "", pref: lf.details.pref || "", notes: allergies ? "Catering: " + allergies : "" });
    const ld = loved.find((r) => r.kind === "dining");
    if (ld) sug.push({ kind: "dining", title: `A table at ${ld.details.to}`, why: `You loved dinner there in ${month(ld.details.when || ld.created_at)}.`, from: "", to: ld.details.to, when: "", until: "", guests: ld.details.guests || "", pref: ld.details.pref || "", notes: allergies });
    const ly = loved.find((r) => r.kind === "yacht");
    if (ly && sug.length < 3) sug.push({ kind: "yacht", title: "Another day on the water", why: `You loved the ${ly.details.pref || "charter"} from ${ly.details.from || "the marina"}.`, from: ly.details.from || "", to: ly.details.to || "", when: "", until: "", guests: ly.details.guests || "", pref: ly.details.pref || "", notes: allergies });
    if (car && sug.length < 3 && ap) sug.push({ kind: "car", title: `Car to ${ap}`, why: `Your ${car} for your next departure.`, from: get(p, "about", "residence") || "", to: ap, when: "", until: "", guests: "", pref: car, notes: get(p, "ground", "driver") || "" });
    return { learned: { summary: bits.join(" ") || "Tell us a little more, and rate a few bookings, and we will start to anticipate what you need.", likes, dislikes }, suggestions: sug.slice(0, 3) };
  }
  function localDraft(text) {
    const t = text.toLowerCase();
    const kind = /\b(car|driver|pick ?up|chauffeur|ride)\b/.test(t) ? "car" : /\b(yacht|boat|charter|sail)/.test(t) ? "yacht" : /\b(fly|flight|jet|plane)/.test(t) ? "flight" : /\b(hotel|stay|suite|room)/.test(t) ? "hotel" : /\b(dinner|lunch|table|restaurant|brunch|reservation)/.test(t) ? "dining" : "other";
    const pre = prefillFor(kind), n = t.match(/\bfor (\d{1,2})\b/);
    return { ...pre, guests: n ? n[1] : pre.guests, notes: [text, pre.notes].filter(Boolean).join("\n"), reply: "I have started this from your note and filled in your usual preferences. Please check the details before sending.", kind };
  }

  // ---------- state ----------
  const state = { session: null, profile: null, learned: {}, requests: [], busy: false };

  function prefillFor(kind) {
    const p = state.profile || {};
    const allergies = list(get(p, "dining", "allergies")).join(", ");
    const d = { from: "", to: "", when: "", until: "", guests: "", pref: "", notes: "" };
    if (kind === "car") Object.assign(d, { from: get(p, "about", "residence"), pref: get(p, "ground", "car"), notes: get(p, "ground", "driver") });
    if (kind === "flight") Object.assign(d, { from: list(get(p, "travel", "airports"))[0] || "", pref: get(p, "travel", "aircraft"), notes: allergies ? "Catering: " + allergies : "" });
    if (kind === "yacht") Object.assign(d, { from: list(get(p, "yacht", "marinas"))[0] || "", pref: get(p, "yacht", "size"), notes: [get(p, "yacht", "notes"), allergies && "Allergies: " + allergies].filter(Boolean).join(". ") });
    if (kind === "hotel") Object.assign(d, { pref: [list(get(p, "hotels", "loves"))[0], get(p, "hotels", "room")].filter(Boolean).join(", ") });
    if (kind === "dining") Object.assign(d, { notes: allergies ? "Allergies: " + allergies : "" });
    return d;
  }

  // ---------- views ----------
  const out = $("p-out"), app = $("p-app");
  function show(signedIn) { out.hidden = signedIn; app.hidden = !signedIn; }
  const greet = () => { const hr = new Date().getHours(); return hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening"; };
  const firstName = () => (get(state.profile, "about", "name") || "").split(" ")[0];
  const fmtWhen = (v) => { if (!v) return ""; const d = new Date(v); return isNaN(d) ? v : d.toLocaleString("en-US", v.length > 10 ? { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" } : { weekday: "short", month: "short", day: "numeric" }); };
  const summaryLine = (r) => { const d = r.details || {}; return d.from && d.to ? `${d.from} → ${d.to}` : d.to || d.from || (d.notes || "").slice(0, 70); };

  function tagInput(id, values) {
    const wrap = h("div", { class: "tagin" });
    const input = h("input", { id, type: "text", placeholder: "Type and press Enter" });
    const vals = list(values).slice();
    const draw = () => {
      wrap.querySelectorAll(".tag").forEach((t) => t.remove());
      vals.forEach((v, i) => wrap.insertBefore(h("span", { class: "tag" }, v, h("button", { type: "button", "aria-label": "Remove " + v, onclick: () => { vals.splice(i, 1); draw(); } }, "×")), input));
    };
    const add = () => { input.value.split(",").map((s) => s.trim()).filter(Boolean).forEach((v) => { if (!vals.includes(v)) vals.push(v); }); input.value = ""; draw(); };
    input.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); } else if (e.key === "Backspace" && !input.value && vals.length) { vals.pop(); draw(); } });
    input.addEventListener("blur", add);
    wrap.append(input); draw();
    wrap.value = () => { add(); return vals.slice(); };
    return wrap;
  }

  function renderProfile(first) {
    const p = state.profile || {};
    const controls = {};
    const form = h("form", { class: "pform", onsubmit: async (e) => {
      e.preventDefault();
      const next = {};
      for (const s of SECTIONS) { next[s.id] = {}; for (const q of s.qs) { const c = controls[s.id + "." + q.key]; next[s.id][q.key] = q.type === "tags" ? c.value() : c.value.trim(); } }
      btn.disabled = true; btn.textContent = "Saving…";
      try { await store.saveProfile(next); state.profile = next; await relearn(); renderDash(); scrollTo(0, 0); }
      catch (err) { btn.disabled = false; btn.textContent = "Save"; msg.textContent = "We could not save just now. Please try again."; }
    } });
    for (const s of SECTIONS) {
      const fs = h("fieldset", { class: "psec" }, h("legend", {}, s.title));
      for (const q of s.qs) {
        const id = `q-${s.id}-${q.key}`, val = get(p, s.id, q.key);
        const c = q.type === "tags" ? tagInput(id, val) : q.type === "textarea" ? h("textarea", { id, rows: 3 }) : h("input", { id, type: q.type });
        if (q.type !== "tags") c.value = val || "";
        if (q.hint && q.type !== "tags") c.placeholder = q.hint;
        controls[s.id + "." + q.key] = c;
        fs.append(h("div", { class: "f" + (q.type === "textarea" ? " full" : "") }, h("label", { for: id }, q.label), c, q.hint && q.type === "tags" ? h("small", {}, q.hint) : null));
      }
      form.append(fs);
    }
    const btn = h("button", { class: "btn", type: "submit" }, first ? "Save and continue" : "Save");
    const msg = h("p", { class: "fine", role: "status" });
    form.append(h("div", { class: "pform-acts" }, btn, first ? null : h("button", { class: "btn ghost", type: "button", onclick: renderDash }, "Cancel"), msg));
    app.replaceChildren(h("section", { class: "band gut" }, h("div", { class: "wrap narrow" },
      h("span", { class: "label" }, first ? "Welcome to CŪRŌ" : "Your profile"),
      h("h1", { class: "ptitle" }, first ? "Tell us about your world." : "Your preferences"),
      h("p", { class: "lede" }, "Skip anything you like. The more you share, the less you will ever have to explain, and every booking you rate teaches us more."),
      h("p", { class: "fine" }, "Please keep passport numbers, payment details and alarm codes out of the portal; the office collects those securely."),
      form)));
  }

  function kindButtons() {
    return h("div", { class: "kinds", role: "group", "aria-label": "Make a request" },
      Object.entries(KINDS).map(([k, v]) => h("button", { class: "kind", type: "button", onclick: () => openRequest(k, prefillFor(k)) }, h("span", { html: v.icon }), v.label)));
  }

  function renderDash() {
    const L = state.learned || {};
    const askIn = h("textarea", { id: "ask-in", rows: 2, maxlength: 1000, placeholder: "e.g. A car to PBI on Friday at 6, then the usual jet to Teterboro" });
    const askBtn = h("button", { class: "btn", type: "button" }, "Draft my request");
    const askMsg = h("p", { class: "fine", role: "status" });
    askBtn.onclick = async () => {
      const text = askIn.value.trim(); if (!text) return askIn.focus();
      askBtn.disabled = true; askMsg.textContent = "Drafting…";
      try { const d = await ai("draft", text); askMsg.textContent = ""; openRequest(KINDS[d.kind] ? d.kind : "other", d, d.reply); askIn.value = ""; }
      catch (_) { const d = localDraft(text); askMsg.textContent = ""; openRequest(d.kind, d, d.reply); }
      askBtn.disabled = false;
    };

    const ant = h("div", { class: "ant-list", id: "ant-list" });
    const sugs = list(L.suggestions);
    if (!sugs.length) ant.append(h("p", { class: "muted" }, state.busy ? "Thinking about what you might need…" : "As you make and rate requests, ideas for what is next will appear here."));
    sugs.forEach((s) => ant.append(h("article", { class: "sug" },
      h("span", { class: "sug-k" }, (KINDS[s.kind] || KINDS.other).label),
      h("h3", {}, s.title), h("p", {}, s.why),
      h("button", { class: "tlink", type: "button", onclick: () => openRequest(KINDS[s.kind] ? s.kind : "other", s) }, "Request this"))));

    const reqs = h("div", { class: "req-list" });
    if (!state.requests.length) reqs.append(h("p", { class: "muted" }, "No requests yet. Choose a request type above, or just tell us what you need."));
    state.requests.forEach((r) => {
      const rate = r.status === "completed"
        ? h("div", { class: "rate", role: "group", "aria-label": "How was it?" }, r.rating ? h("span", { class: "rated" }, RATINGS[r.rating]) : [h("span", { class: "muted" }, "How was it?"), ...Object.entries(RATINGS).map(([k, v]) => h("button", { type: "button", class: "chip", onclick: async (e) => { e.target.disabled = true; await store.rate(r.id, k); r.rating = k; await relearn(); renderDash(); } }, v))])
        : (!LIVE && r.status !== "cancelled" ? h("button", { class: "demo-adv", type: "button", onclick: async () => { await store.demoAdvance(r.id); await refresh(); } }, "Demo: mark completed") : null);
      reqs.append(h("article", { class: "req" },
        h("div", { class: "req-k", html: (KINDS[r.kind] || KINDS.other).icon }),
        h("div", { class: "req-main" },
          h("div", { class: "req-top" }, h("strong", {}, (KINDS[r.kind] || KINDS.other).label), h("span", { class: "pill s-" + r.status }, STATUS[r.status] || r.status)),
          h("p", {}, summaryLine(r)),
          h("p", { class: "muted" }, [fmtWhen(r.details?.when), r.details?.pref].filter(Boolean).join(" · ")),
          r.office_note ? h("p", { class: "note" }, r.office_note) : null,
          rate)));
    });

    app.replaceChildren(h("section", { class: "band gut dash" }, h("div", { class: "wrap" },
      h("div", { class: "dash-hd" },
        h("div", {}, h("span", { class: "label" }, "Client portal"), h("h1", { class: "ptitle" }, `${greet()}${firstName() ? ", " + firstName() : ""}.`)),
        h("div", { class: "dash-acts" }, h("button", { class: "tlink", type: "button", onclick: () => renderProfile(false) }, "Your preferences"), h("button", { class: "tlink", type: "button", onclick: signOut }, "Sign out"))),
      LIVE ? null : h("p", { class: "demo-note" }, "Demo mode: everything you enter stays in this browser. Connect the portal to go live (see README)."),
      h("div", { class: "askbox" }, h("label", { for: "ask-in" }, "Tell us what you need"), h("div", { class: "askrow" }, askIn, askBtn), askMsg),
      h("span", { class: "label" }, "Or choose"),
      kindButtons(),
      h("div", { class: "dash-grid" },
        h("div", { class: "panel" }, h("div", { class: "panel-h" }, h("span", { class: "label" }, "Anticipated for you"), h("button", { class: "tlink", type: "button", onclick: async () => { await relearn(); renderDash(); } }, "Refresh")), ant),
        h("div", { class: "panel" }, h("div", { class: "panel-h" }, h("span", { class: "label" }, "What we have learned")),
          h("p", { class: "learned" }, L.summary || "Your profile and the bookings you rate build a picture of how you like things done."),
          list(L.likes).length ? h("div", {}, h("small", { class: "k" }, "Loves"), h("div", { class: "chips-s" }, list(L.likes).map((x) => h("span", {}, x)))) : null,
          list(L.dislikes).length ? h("div", {}, h("small", { class: "k" }, "Avoid"), h("div", { class: "chips-s no" }, list(L.dislikes).map((x) => h("span", {}, x)))) : null)),
      h("h2", { class: "sec-h small" }, "Your requests"),
      reqs)));
  }

  // ---------- request dialog ----------
  const dlg = $("req-dlg");
  function openRequest(kind, pre, note) {
    let cur = kind;
    const form = h("form", { method: "dialog", class: "reqform" });
    const body = h("div", { class: "reqfields" });
    const vals = { ...prefillFor(kind), ...Object.fromEntries(Object.entries(pre || {}).filter(([, v]) => v)) };
    const draw = () => {
      body.replaceChildren(...KINDS[cur].fields.map((f) => {
        const id = "r-" + f.key;
        const c = f.type === "textarea" ? h("textarea", { id, rows: 3 }) : h("input", { id, type: f.type, placeholder: f.ph || null, min: f.type === "number" ? 1 : null });
        let v = vals[f.key] || "";
        if (f.type === "date") v = String(v).slice(0, 10);
        if (f.type === "datetime-local" && /^\d{4}-\d{2}-\d{2}$/.test(v)) v += "T09:00";
        c.value = v; c.oninput = () => { vals[f.key] = c.value; };
        return h("div", { class: "f" + (f.type === "textarea" ? " full" : "") }, h("label", { for: id }, f.label), c);
      }));
      seg.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === cur)));
    };
    const seg = h("div", { class: "seg", role: "group", "aria-label": "Type of request" }, Object.entries(KINDS).map(([k, v]) => h("button", { type: "button", "data-k": k, onclick: () => { cur = k; draw(); } }, v.label)));
    const status = h("p", { class: "fine", role: "status" });
    const send = h("button", { class: "btn", type: "submit" }, "Send to the office");
    form.append(
      h("div", { class: "dlg-hd" }, h("h2", {}, "New request"), h("button", { class: "xbtn", type: "button", "aria-label": "Close", onclick: () => dlg.close() }, "×")),
      note ? h("p", { class: "ainote" }, note) : null,
      seg, body,
      h("p", { class: "fine" }, "The office confirms every request personally. Your saved preferences are filled in where we have them."),
      h("div", { class: "pform-acts" }, send, h("button", { class: "btn ghost", type: "button", onclick: () => dlg.close() }, "Cancel")), status);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const details = {};
      KINDS[cur].fields.forEach((f) => { const v = (vals[f.key] || "").toString().trim(); if (v) details[f.key] = v; });
      if (!Object.keys(details).length) { status.textContent = "Add a few details first."; return; }
      send.disabled = true; status.textContent = "Sending…";
      try { await store.addRequest(cur, details); dlg.close(); await refresh(); toast("Sent. The office will confirm personally."); }
      catch (_) { send.disabled = false; status.textContent = "We could not send that just now. Please try again or call the office."; }
    });
    dlg.replaceChildren(form); draw(); dlg.showModal();
    const firstEmpty = [...body.querySelectorAll("input,textarea")].find((x) => !x.value) || body.querySelector("input,textarea");
    firstEmpty && firstEmpty.focus();
  }
  function toast(t) { const el = $("p-toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 4000); }

  // ---------- flow ----------
  async function relearn() {
    state.busy = true;
    try {
      const d = await ai("anticipate");
      if (d && d.learned) { state.learned = { ...d.learned, suggestions: list(d.suggestions).slice(0, 3), updated_at: new Date().toISOString() }; await store.saveLearned(state.learned); }
    } catch (_) {
      const d = localAnticipate(); state.learned = { ...d.learned, suggestions: d.suggestions };
    }
    state.busy = false;
  }
  async function refresh() { state.requests = await store.requests(); renderDash(); }
  async function enter() {
    state.session = await store.session();
    if (!state.session) return show(false);
    show(true);
    app.replaceChildren(h("section", { class: "band gut" }, h("div", { class: "wrap" }, h("p", { class: "muted" }, "Opening your profile…"))));
    try {
      const row = await store.load();
      state.requests = await store.requests();
      if (!row || !row.profile || !Object.keys(row.profile).length) return renderProfile(true);
      state.profile = row.profile; state.learned = row.learned || {};
      renderDash();
      if (!state.learned.summary) { await relearn(); renderDash(); }
      openPending();
    } catch (_) {
      app.replaceChildren(h("section", { class: "band gut" }, h("div", { class: "wrap" }, h("p", {}, "We could not open your profile just now. Please refresh, or call the office."))));
    }
  }
  // links from The Collection: members.html?request=yacht&pref=...&to=...
  const PENDING = "curo-pending-request";
  (() => {
    const q = new URLSearchParams(location.search), k = q.get("request");
    if (!k || !KINDS[k]) return;
    try { sessionStorage.setItem(PENDING, JSON.stringify({ kind: k, pref: (q.get("pref") || "").slice(0, 200), to: (q.get("to") || "").slice(0, 200) })); } catch (_) {}
    history.replaceState(null, "", location.pathname);
  })();
  function openPending() {
    let p = null;
    try { p = JSON.parse(sessionStorage.getItem(PENDING) || "null"); sessionStorage.removeItem(PENDING); } catch (_) {}
    if (p && KINDS[p.kind]) { const pre = prefillFor(p.kind); openRequest(p.kind, { ...pre, pref: p.pref || pre.pref, to: p.to || pre.to }); }
  }

  async function signOut() { await store.signOut(); state.profile = null; state.learned = {}; state.requests = []; show(false); scrollTo(0, 0); }

  $("signin-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = $("signin-email").value.trim(), msg = $("signin-msg");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg.textContent = "Please enter a valid email address."; return; }
    msg.textContent = "One moment…";
    try {
      const r = await store.signIn(email);
      if (r === "sent") msg.textContent = "Check your email for a secure sign-in link. You can close this page.";
      else { msg.textContent = ""; await enter(); scrollTo(0, 0); }
    } catch (_) { msg.textContent = "We could not send the link just now. Please try again."; }
  });

  const ex = $("demo-example");
  if (LIVE) document.querySelectorAll(".demo-only").forEach((x) => x.remove());
  else if (ex) ex.addEventListener("click", async () => { await demoStore.seed(exampleClient()); await enter(); scrollTo(0, 0); });

  function exampleClient() {
    const ago = (days, hr = 10) => { const d = new Date(); d.setDate(d.getDate() - days); d.setHours(hr, 0, 0, 0); return d.toISOString(); };
    const loc = (iso) => iso.slice(0, 16);
    const req = (days, kind, details, rating) => ({ id: "ex" + days + kind, kind, details: { ...details, when: details.when || loc(ago(days)) }, status: "completed", rating, created_at: ago(days + 6) });
    return {
      session: { email: "example@client.test" },
      profile: {
        about: { name: "Alexandra Whitmore", phone: "", residence: "Palm Beach", household: "Husband James; children Olivia (12) and Theo (9); a golden retriever, Biscuit" },
        travel: { airports: ["PBI", "TEB"], aircraft: "Gulfstream G650", destinations: ["Aspen", "St. Barths", "Nantucket"], avoid: ["Las Vegas"], rhythm: "Aspen over Presidents' Day, Nantucket in July, New York for the autumn" },
        hotels: { loves: ["The Little Nell", "Le Toiny"], avoids: ["Large convention hotels"], room: "High floor, connecting rooms for the children, no feather pillows" },
        dining: { loves: ["Italian", "Japanese omakase"], dislikes: ["Cilantro"], allergies: ["Shellfish (Theo)"], restaurants: ["Sant Ambroeus", "Buccan"] },
        ground: { car: "Black Escalade", driver: "Quiet ride, still water, two booster seats" },
        yacht: { size: "90–110 ft motor yacht", marinas: ["Palm Beach Yacht Club"], notes: "Paddleboards and a chef" },
        more: { anything: "Anniversary on June 14. James prefers early departures." },
      },
      learned: {},
      requests: [
        req(300, "flight", { from: "PBI", to: "Aspen (ASE)", guests: "4", pref: "Gulfstream G650", notes: "Catering: no shellfish" }, "loved"),
        req(296, "hotel", { to: "Aspen", when: loc(ago(296)).slice(0, 10), until: loc(ago(290)).slice(0, 10), guests: "4", pref: "The Little Nell, connecting rooms" }, "loved"),
        req(150, "yacht", { from: "Palm Beach Yacht Club", to: "Peanut Island", guests: "8", pref: "100 ft Azimut", notes: "Chef, paddleboards" }, "loved"),
        req(120, "dining", { to: "Buccan", guests: "6", pref: "Corner table", notes: "Allergies: shellfish" }, "fine"),
        req(60, "hotel", { to: "New York", guests: "2", pref: "Large Midtown hotel" }, "not_again"),
        req(25, "car", { from: "Palm Beach", to: "PBI", guests: "4", pref: "Black Escalade" }, "loved"),
      ],
    };
  }

  (async () => {
    try { if (LIVE) await liveStore.init(); } catch (_) {
      $("signin-msg").textContent = "Sign-in is unavailable just now. Please call the office.";
      return;
    }
    if (LIVE && sb) sb.auth.onAuthStateChange((ev) => { if (ev === "SIGNED_IN" && !state.session) enter(); });
    enter();
  })();
})();
