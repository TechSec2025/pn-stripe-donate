// Content for the service pages. Edit the words here, then run `node build.mjs`
// to regenerate the HTML pages, the shared header/footer and sitemap.xml.
// Wording is based on Chris Milu's current site (chrismilu.com). Lines marked
// GUESS in the README are reasonable assumptions to confirm with Chris.

export const SITE = {
  name: "MCM Estate Services",
  url: "https://www.chrismilu.com",
  phone: "(561) 555-0187", // PLACEHOLDER: no phone number is published on the current site
  phoneHref: "+15615550187",
  email: "chris.m.milu@gmail.com",
  instagram: "https://www.instagram.com/mcm_estate_services/",
  linkedin: "https://www.linkedin.com/company/mcm-estate-services-consulting/",
  areas: ["Palm Beach Island", "Jupiter Island", "The Treasure Coast"],
};

export const PAGES = [
  {
    slug: "home-watch-palm-beach",
    seoTitle: "Home Watch in Palm Beach & Jupiter Island | MCM Estate Services",
    nav: "Home Care & Home Watch",
    need: "Home watch",
    label: "Home Care & Home Watch",
    title: "Home Watch & Home Care on Palm Beach Island, Jupiter Island & the Treasure Coast",
    metaDescription:
      "Home watch and home care for full-time, seasonal and ocean-side residences: scheduled visual inspections, welfare checks with reports by text or email, mail and package retrieval, and pet watching.",
    h1: "Your home cared for, whether you are in residence or away.",
    hero: "page-property",
    heroAlt: "Modern white home with a long pool",
    lede:
      "Regular, careful eyes on your property, with a clear report after every visit. A National Home Watch Association member, serving Palm Beach Island to the Treasure Coast.",
    intro:
      "Florida homes do not wait for their owners to come back. A slow leak, a tripped breaker, an irrigation fault or a failed AC unit can become an expensive problem in a few days of summer heat. Home watch means someone who knows your house walks it on a schedule, looks for the obvious and the not-so-obvious, and tells you exactly what was found. When something needs attention, the right provider is called right away.",
    services: [
      {
        id: "home-watch-visits",
        name: "Home watch visits",
        text: "Scheduled visual inspections of the home while you travel, inside and out, looking for anything that has changed since the last visit. Each visit ends with a report sent to you by text or email.",
        includes: ["Interior and exterior walk-through", "Mechanical systems, AC and water checked", "Security, doors and windows checked", "Irrigation, pool and grounds looked over", "Report with photographs after each visit"],
      },
      {
        id: "welfare-checks",
        name: "Welfare checks & reporting",
        text: "Need to know the house is fine after a storm, a power cut or a neighbour's call? A welfare check gets someone on site, with a detailed report sent straight to your phone or inbox.",
        includes: ["On-request property checks", "Detailed reports by text or email", "Issues passed to the right provider immediately"],
      },
      {
        id: "mail-packages",
        name: "Mail, packages & PO box",
        text: "Packages collected before they sit on the doorstep, PO box retrieval and mail forwarding to wherever you are spending the season.",
        includes: ["Package retrieval and safe storage", "PO box collection", "Mail forwarding on your schedule"],
      },
      {
        id: "pet-watching",
        name: "Pet watching for short trips",
        text: "For short trips away, your pets are looked in on and cared for at home, so they keep their routine while you travel.",
        includes: ["Visits on an agreed schedule", "Feeding and fresh water", "A quick update with each visit"],
      },
      {
        id: "arrival-readiness",
        name: "Arrivals, departures & guests",
        text: "The house aired, checked and ready when you arrive, and secured when you leave. When guests are coming, chefs, catering and shopping can be arranged so everything is in place.",
        includes: ["Opening and closing the home", "Pantry shopping before arrival", "Chefs and catering arranged for guests", "Contractors scheduled around your stay"],
      },
    ],
    process: [
      ["Walk-through", "Chris visits the home with you and notes its systems, quirks and providers."],
      ["Visit plan", "How often, what to check and how you would like to receive reports."],
      ["Routine visits", "Visits carried out on schedule, with a report each time."],
      ["Follow-up", "Anything found is handled with trusted local providers, and you are kept informed."],
    ],
    band: { img: "beach-wide", alt: "Morning light over the Atlantic surf", quote: "Found on a quiet Tuesday, not when you get home." },
    tiers: [
      ["On its own", "Home watch is available on its own, at a frequency set around your travel."],
      ["With estate management", "Visits become part of full estate oversight, with contractors managed for you."],
      ["With a storm plan", "Pair home watch with a hurricane binder and emergency response plan."],
    ],
    faqs: [
      ["What is home watch?", "Home watch is a regular visual inspection of a home while the owner is away, looking for obvious issues such as leaks, AC failures, security problems or storm damage, with a report to the owner after each visit."],
      ["How will I hear about each visit?", "You receive a report after each visit by text or email, whichever you prefer. Anything that needs attention is flagged and the right provider is called."],
      ["Are you a member of the National Home Watch Association?", "Yes. MCM Estate Services is a member of the National Home Watch Association and follows its training and industry standards."],
      ["Which areas do you cover?", "Palm Beach Island, Jupiter Island and the Treasure Coast."],
    ],
    ask: "We're away for most of the summer. Can someone check on the house regularly?",
    related: ["estate-home-management", "hurricane-emergency-planning", "estate-manager-consulting"],
  },
  {
    slug: "estate-home-management",
    seoTitle: "Estate & Property Management, Palm Beach | MCM Estate Services",
    nav: "Estate & Property Management",
    need: "Estate management",
    label: "Estate & Property Management",
    title: "Estate & Property Management for Palm Beach Island & Jupiter Island Homes",
    metaDescription:
      "White-glove estate and home management for large estates and high-net-worth homes from Palm Beach Island to the Treasure Coast: maintenance, contractor coordination and supervision, vendor management and household services.",
    h1: "Oversee. Manage. Maintain.",
    hero: "page-estate",
    heroAlt: "White villa with a pool and garden",
    lede:
      "Every aspect of your property, interior and exterior, looked after with a white-glove approach, whether you are home or away.",
    intro:
      "A significant home has projects, vendors, maintenance schedules and people coming and going. Chris has managed large estates and high-net-worth homes for years, and works with general contractors and specialist providers from Palm Beach Island to the Treasure Coast who know these properties. You have one trusted person who sees the whole picture and holds every provider to the standard your home deserves.",
    services: [
      {
        id: "maintenance",
        name: "Interior & exterior maintenance",
        text: "Routine and preventive care for the house and grounds, planned so small issues are handled before they grow, and the home always presents as it should.",
        includes: ["Maintenance calendar for each property", "Mechanical, pool, irrigation and landscape oversight", "Seasonal checks and servicing", "Records kept for warranties and insurance"],
      },
      {
        id: "contractors",
        name: "Contractor coordination & supervision",
        text: "General contractors and trades who serve Palm Beach Island to the Treasure Coast, scheduled, supervised on site and held to scope and schedule, so you do not have to chase anyone.",
        includes: ["The right contractor for each job", "On-site supervision", "Progress updates in the way you prefer", "Sign-off before work is considered finished"],
      },
      {
        id: "vendors",
        name: "Vendor management",
        text: "Direct access to providers experienced with large estates. The network can usually reach your property in less than 12 hours, whatever the problem.",
        includes: ["Trusted pool, AC, generator, landscape and marine providers", "Vendors vetted and overseen", "Fast response when something goes wrong"],
      },
      {
        id: "projects",
        name: "Projects & renovations",
        text: "From a replaced roof to a full renovation, Chris acts as your representative on site, coordinating trades and keeping the project moving.",
        includes: ["Owner's representation on site", "Coordination with your architect or designer", "Schedule and budget tracking", "Handover and punch list"],
      },
      {
        id: "household-services",
        name: "Household & guest services",
        text: "Chefs, catering and shopping arranged for guests, deliveries received, and the household running smoothly whether you are in residence or not.",
        includes: ["Chefs and catering for guests", "Shopping and deliveries", "Staff and service schedules coordinated"],
      },
    ],
    process: [
      ["Consultation", "A free conversation about your home, how it runs today and what you need."],
      ["Property walk-through", "Systems, providers, keys and schedules recorded in one place."],
      ["Plan in place", "Maintenance calendar set and the right providers lined up."],
      ["Ongoing oversight", "Day-to-day management, reachable by text, phone or email."],
    ],
    band: { img: "palm-beach", alt: "Garden villa with a reflecting pool among palms", quote: "The house runs the same way whether you are upstairs or a world away." },
    tiers: [
      ["Single residence", "Full oversight of one home, full-time or seasonal."],
      ["Multiple properties", "Chris manages multiple estates and can coordinate across several homes."],
      ["Add home watch", "Scheduled visits and reports are part of every management plan."],
    ],
    faqs: [
      ["What does an estate manager do?", "An estate manager oversees everything a home needs to run well: maintenance, contractors, vendors, projects and household services, so the owner deals with one trusted person instead of dozens of providers."],
      ["Do you work with homes on Palm Beach Island?", "Yes. Chris works with homes from Palm Beach Island and Jupiter Island to the Treasure Coast, including ocean-side and seasonal residences."],
      ["How quickly can a provider get to my property?", "The provider network can usually reach a property in less than 12 hours, whatever the problem."],
      ["Who pays the contractors?", "Contractors are engaged for your property and paid by you. Their costs are separate from MCM's management fee, which is discussed in your consultation."],
    ],
    ask: "We have a large home on Palm Beach Island and need someone to manage contractors and maintenance. How does that work?",
    related: ["home-watch-palm-beach", "hurricane-emergency-planning", "estate-manager-consulting"],
  },
  {
    slug: "hurricane-emergency-planning",
    seoTitle: "Hurricane Preparation & Emergency Plans | MCM Estate Services",
    nav: "Emergency Response & Planning",
    need: "Hurricane & emergency",
    label: "Emergency Response & Planning",
    title: "Hurricane Preparation Binders & Emergency Response Plans | Palm Beach",
    metaDescription:
      "Hurricane preparation binders and Emergency Response Plans (ERPs) tailored to each home, built with local service providers for Florida weather and the emergencies homeowners face.",
    h1: "A plan for every storm, written before the season starts.",
    hero: "page-coast",
    heroAlt: "Calm Atlantic shoreline at sunrise",
    lede:
      "Hurricane Preparation Binders and Emergency Response Plans built for your home, so everyone knows exactly what to do when Florida weather turns.",
    intro:
      "Atlantic hurricane season runs from June 1 to November 30, and the time to plan is long before a storm is named. Chris prepares a Hurricane Preparation Binder tailored to each home, and an Emergency Response Plan with local service providers that covers the emergencies homeowners actually face, from storms and flooding to power, water and security problems.",
    services: [
      {
        id: "hurricane-binder",
        name: "Hurricane Preparation Binder",
        text: "A single binder for your home that sets out exactly how it is prepared for a storm: what gets secured, in what order, by whom, and who to call.",
        includes: ["Property walk-through and storm checklist", "Shutters, outdoor furniture and loose items", "Generator, pool and utilities steps", "Contacts for every provider involved"],
      },
      {
        id: "emergency-response-plan",
        name: "Emergency Response Plan (ERP)",
        text: "An ERP developed with local service providers, covering the range of emergencies a homeowner can face, so the response is fast and nobody is improvising.",
        includes: ["Water leaks and flooding", "Power and generator failures", "AC failure in summer heat", "Security incidents and alarms", "Clear contact tree for family and providers"],
      },
      {
        id: "storm-activation",
        name: "Storm preparation & recovery",
        text: "When a storm threatens, the plan is put into action and the home secured. Afterwards, the property is inspected as soon as it is safe, and repairs coordinated with trusted providers.",
        includes: ["Plan activated when a watch or warning is issued", "Home secured and checked before landfall", "Post-storm inspection and photo report", "Repairs and insurance documentation coordinated"],
      },
    ],
    timeline: {
      title: "How a storm season works",
      steps: [
        ["Before June 1", "Binder and Emergency Response Plan reviewed; providers and supplies confirmed."],
        ["Storm named", "Official forecasts watched; providers put on notice."],
        ["Watch or warning", "Plan activated: home secured, outdoor items stored, systems prepared."],
        ["After the storm", "Inspection when safe, report to you and repairs coordinated."],
      ],
    },
    timelineLabel: "Hurricane season · June 1 to November 30",
    process: [
      ["Walk-through", "The home, its systems and its weak points recorded."],
      ["Binder & ERP", "Your Hurricane Preparation Binder and Emergency Response Plan written."],
      ["Review", "Plans walked through with you, your family and staff."],
      ["Each season", "Updated before every hurricane season, and put into action when needed."],
    ],
    band: { img: "beach-wide", alt: "Sunrise over the Atlantic", quote: "The best storm plan is the one written on a calm day." },
    tiers: [
      ["On its own", "A binder and ERP can be prepared for any home."],
      ["With home watch", "Pair your plan with scheduled visits through the season."],
      ["With estate management", "Storm preparation and recovery handled as part of full oversight."],
    ],
    faqs: [
      ["When is hurricane season in Florida?", "The Atlantic hurricane season runs from June 1 to November 30. Plans are best prepared and reviewed before it starts."],
      ["What is a Hurricane Preparation Binder?", "A binder tailored to one home that sets out how it is prepared for a storm, step by step, with the providers and contacts involved."],
      ["What is an Emergency Response Plan?", "An Emergency Response Plan (ERP) sets out how a home responds to emergencies such as leaks, power failures or security incidents, developed with local service providers so help arrives quickly."],
      ["Can you help if I am out of state when a storm hits?", "Yes. Storm preparation, post-storm inspection and repair coordination can all be handled while you are away."],
    ],
    ask: "Can you put together a hurricane plan for our home before the season starts?",
    related: ["home-watch-palm-beach", "estate-home-management", "estate-manager-consulting"],
  },
  {
    slug: "estate-manager-consulting",
    seoTitle: "Estate Manager Consulting & Training | MCM Estate Services",
    nav: "Consulting",
    need: "Consulting",
    label: "Consulting & Training",
    title: "Estate Manager Consulting & Training | South Florida",
    metaDescription:
      "Consulting and training for experienced and aspiring estate managers and new high-net-worth homeowners, from an estate manager with more than 25 South Florida properties worth over $300 million.",
    h1: "Consulting for estate managers, from one who has done the work.",
    hero: "page-consult",
    heroAlt: "Grand estate with a lit pool at dusk",
    lede:
      "For aspiring and experienced estate managers, and for new high-net-worth homeowners learning to run a significant home.",
    intro:
      "Chris's consulting draws on experience managing more than 25 South Florida properties worth over $300 million. It focuses on productivity, delegating well, and anticipating and meeting client needs. Whether you want to enter the field, sharpen the skills you have or start your own estate management company, the advice is practical and drawn from real estates.",
    services: [
      {
        id: "career",
        name: "Enter the field, build skills, launch a business",
        text: "Guidance for anyone who wants to become an estate manager, strengthen their current practice, or start their own estate management company.",
        includes: ["How to become an estate manager", "Strengthening existing skills", "Starting your own estate management business"],
      },
      {
        id: "protocols",
        name: "Estate protocols & procedures",
        text: "Concise procedures for routine home maintenance, landscaping, vehicles, vendors, emergency response, security and more, so the estate runs the same way every time.",
        includes: ["Maintenance and landscaping procedures", "Vehicle and vendor protocols", "Emergency response and security procedures"],
      },
      {
        id: "staff",
        name: "Staff oversight & training",
        text: "Building a positive, professional work environment, and training staff well so standards hold when you are not in the room.",
        includes: ["Staff training", "Clear roles and expectations", "A positive, professional household culture"],
      },
      {
        id: "moving",
        name: "Moving or downsizing a client or estate",
        text: "Planning and overseeing the packing, preparation and transition of a home or estate, from first inventory to the final walk-through.",
        includes: ["Move planning and scheduling", "Packing and preparation oversight", "Transition of staff, vendors and systems"],
      },
      {
        id: "multiple-estates",
        name: "Managing multiple estates",
        text: "Running several properties adds a layer of complexity that takes years to learn. Consulting shares the systems and habits that make it work.",
        includes: ["Systems for several properties", "Prioritising and delegating", "Keeping standards consistent across homes"],
      },
    ],
    process: [
      ["Conversation", "What you want to achieve, and where you are today."],
      ["Focus areas", "The topics that will make the biggest difference for you."],
      ["Working sessions", "Practical guidance, procedures and tools you can use straight away."],
      ["Follow-up", "Support as you put it into practice."],
    ],
    band: { img: "estate-villa", alt: "Modern villa with a pool", quote: "Anticipate the need before the client has to ask." },
    tiers: [
      ["Aspiring managers", "Learn what the role really involves and how to enter the field."],
      ["Working managers", "Sharpen skills, procedures and staff leadership."],
      ["New homeowners", "Learn how to run a significant home and the team around it."],
    ],
    faqs: [
      ["Who is estate management consulting for?", "Aspiring and experienced estate managers, people starting their own estate management company, and new high-net-worth homeowners who want to understand how to run their home."],
      ["What experience is the consulting based on?", "Chris has managed more than 25 South Florida properties worth over $300 million, worked for and with VIPs, and served as a board member and then Chapter President of his local Domestic Estate Managers Association chapter."],
      ["What topics can consulting cover?", "Estate protocols and procedures, staff oversight and training, moving or downsizing a client or estate, managing multiple estates, and building your own estate management business."],
    ],
    ask: "I'm an estate manager thinking of starting my own company. Can you help?",
    related: ["estate-home-management", "home-watch-palm-beach", "hurricane-emergency-planning"],
  },
];
