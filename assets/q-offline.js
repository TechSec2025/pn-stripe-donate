// Q's built-in answers, used when the AI service is not connected (for example on a static preview host).
// Each entry: words to look for, the answer, and an optional suggestion card.
window.mcmOffline = (() => {
  const S = (tier, services) => ({ show: true, tier, services, reason: "" });
  const A = [
    { k: ["move", "moving", "relocat", "cross", "country", "downsiz"], a: "Yes. Chris plans and oversees moves into and out of Florida, including from across the country: packing and preparation, the transition of the household, and setting up the new home with trusted local providers. The best next step is a free consultation to walk through your timing.", r: S("Estate management", ["Estate management"]) },
    { k: ["trip", "travel", "vacation", "flight", "airport"], a: "Chris coordinates the logistics around your travel and arrivals: airport transfers, cars ready, the house opened and stocked, and guests, chefs or catering arranged. Airlines and travel providers handle the travel itself, and Chris makes sure everything at home is ready around it.", r: S("Estate management", ["Estate management"]) },
    { k: ["ready", "arrive", "arrival", "season", "open the house", "before we"], a: "Yes. Before you arrive for the season, the house is aired and checked, the AC set, the pool ready, the pantry stocked, florals in place, cars washed and any staff or vendors scheduled. When you leave, the home is closed and secured properly.", r: S("Home watch", ["Home watch", "Estate management"]) },
    { k: ["hurricane", "storm", "weather", "flood", "generator", "emergency"], a: "Every home gets a tailored Hurricane Preparation Binder and an Emergency Response Plan built with local providers. When a storm threatens, the plan is put into action and the home secured; afterwards it is inspected as soon as it is safe and repairs are coordinated, even if you are out of state.", r: S("Hurricane & emergency", ["Hurricane & emergency"]) },
    { k: ["away", "watch", "check", "vacant", "empty", "summer", "inspect"], a: "Home watch means scheduled visits while you are away: mechanical systems, security, water and irrigation checked, with a report and photos by text or email after every visit. Mail, packages and short-trip pet care can be included too.", r: S("Home watch", ["Home watch"]) },
    { k: ["contractor", "vendor", "maintenance", "repair", "renovat", "project", "manage"], a: "Chris oversees maintenance, contractors and projects on site, with trusted providers from Palm Beach Island to the Treasure Coast who can usually reach your property within 12 hours. You have one person who sees the whole picture.", r: S("Estate management", ["Estate management"]) },
    { k: ["chef", "guest", "party", "cater", "shopping", "event"], a: "Yes. When you have guests or are entertaining, Chris arranges chefs, catering and shopping so everything is in place before anyone arrives.", r: S("Estate management", ["Estate management"]) },
    { k: ["car", "vehicle", "detail", "registration"], a: "Vehicle care can be coordinated as part of estate management: servicing, detailing and registration renewals, with the cars ready before you arrive.", r: null },
    { k: ["cost", "price", "fee", "how much", "rate", "charge"], a: "Fees depend on the property and the services you need, so they are discussed in a free consultation. Contractor costs are paid directly by the homeowner.", r: null },
    { k: ["area", "where", "jupiter", "palm beach", "treasure", "stuart", "hobe"], a: "MCM serves Palm Beach Island, Jupiter Island and the Treasure Coast, including oceanfront, Intracoastal and seasonal residences.", r: null },
    { k: ["portal", "chief of staff", "assistant", "login", "log in", "account", "invoice", "bill"], a: "Clients and their chiefs of staff have a private portal to request services in two taps and see work completed, invoices, open items, the schedule, vehicles and household preferences. Chris and the team are notified the moment a request is sent.", r: null },
    { k: ["consult", "estate manager", "career", "train", "become", "business"], a: "Chris consults for aspiring and experienced estate managers and new homeowners, drawing on more than 25 South Florida properties worth over $300 million: protocols, staff training, moves and managing multiple estates.", r: S("Consulting", ["Consulting"]) },
    { k: ["who", "chris", "experience", "about", "qualif", "nhwa", "dema"], a: "Christopher M. Milu began as a caretaker and became an estate manager, served as Chapter President of his local Domestic Estate Managers Association chapter, and is a member of the National Home Watch Association.", r: null },
  ];
  const none = { reply: "Good question. Chris would be glad to answer that personally. You can book a free consultation with the form on this page, or email chris.m.milu@gmail.com.", recommendation: { show: false, tier: "Not sure yet", services: [], reason: "" }, suggestions: ["Do you help with moves?", "Hurricane prep", "Book a consultation"] };
  return (text) => {
    const t = String(text || "").toLowerCase();
    if (/\b911\b|fire|break.?in|burst|right now|emergency now/.test(t)) return { ...none, reply: "If this is happening now, please call 911 first, then contact Chris directly at chris.m.milu@gmail.com." };
    let best = null, score = 0;
    for (const e of A) { const s = e.k.filter((k) => t.includes(k)).length; if (s > score) { score = s; best = e; } }
    if (!best) return none;
    return { reply: best.a, recommendation: best.r || none.recommendation, suggestions: ["Get the house ready for us", "Help with a move", "Book a consultation"] };
  };
})();
