// Content for the service pages. Edit the words here, then run `node build.mjs`
// to regenerate the HTML pages, the shared header/footer and sitemap.xml.

export const SITE = {
  url: "https://www.curoconcierge.com",
  phone: "(561) 555-0142",
  phoneHref: "+15615550142",
  email: "office@curoconcierge.com",
};

export const PAGES = [
  {
    slug: "estate-household-management",
    nav: "Estate & Household",
    need: "Estate",
    label: "Household, Estate & Lifestyle Operations",
    title: "Estate & Household Management in Palm Beach & South Florida",
    metaDescription:
      "Estate and household management for South Florida families: vendor vetting, estate staffing and payroll coordination, vehicle and watercraft management, renovation oversight, seasonal transitions and storm preparation.",
    h1: "Your home, run precisely, whether you are in residence or not.",
    hero: "page-estate",
    heroAlt: "White modern villa with a pool",
    lede:
      "A significant home is a small organisation: staff, contractors, vehicles, boats, insurance, schedules and seasons. CŪRŌ becomes its operating office.",
    intro:
      "We take ongoing responsibility for the people and providers who keep your residences running. We find and vet them, put clear agreements in place, coordinate their work day to day and hold them to the standard you expect. You deal with one office, and the history of every property stays with us, not scattered across inboxes.",
    services: [
      {
        id: "vendor-sourcing",
        name: "Vendor sourcing, vetting & contract coordination",
        text: "Pool, landscape, pest, HVAC, generator, cleaning, pressure-washing, dock and marine contractors: we identify the right licensed and insured providers, check them before introduction and coordinate the agreement so scope, schedule and expectations are written down.",
        includes: ["Shortlists of vetted providers for each trade", "Licence and insurance checks before introduction", "Scope, schedule and terms coordinated in writing", "Ongoing performance oversight and replacement when needed"],
      },
      {
        id: "estate-staffing",
        name: "Estate staffing & payroll coordination",
        text: "From a house manager or estate couple to housekeepers, chefs, drivers and nannies, we coordinate recruitment through specialist agencies, onboarding and the day-to-day schedule, and work alongside your payroll provider so staff are paid correctly and on time.",
        includes: ["Role briefs and coordination with placement agencies", "Interview scheduling, references and onboarding", "Rotas, holiday cover and household handbooks", "Coordination with your payroll and HR providers"],
      },
      {
        id: "vehicles-watercraft",
        name: "Vehicle & watercraft management",
        text: "Cars, golf carts, tenders and yachts all need servicing, registration, insurance renewals, detailing and dockage. We keep a single calendar for every vehicle and vessel and coordinate the providers that look after them.",
        includes: ["Service, registration and renewal calendar", "Detailing, storage and dockage coordination", "Captain, crew and marine contractor coordination", "Readiness before your arrival or departure"],
      },
      {
        id: "renovation-oversight",
        name: "Property project & renovation oversight",
        text: "Whether it is a kitchen, a seawall or a full renovation, we act as your representative on site: coordinating contractors and your designer or architect, tracking schedule and budget, and keeping you informed without you having to chase.",
        includes: ["Owner's representation alongside your architect or designer", "Contractor coordination and site visits", "Progress, budget and schedule reporting", "Snagging, handover and warranty records"],
      },
      {
        id: "seasonal-transitions",
        name: "Seasonal residence transitions",
        text: "Opening a house for the season and closing it again involves dozens of small tasks. We manage the full checklist, so you arrive to a home that is aired, stocked, serviced and ready, and leave knowing it is secured.",
        includes: ["Opening and closing checklists for each property", "Staff, utilities, services and deliveries scheduled", "Pantry, florals and preferences ready for arrival", "Shipping and storage of seasonal belongings"],
      },
      {
        id: "storm-absence",
        name: "Storm preparation & absence monitoring",
        text: "South Florida homes need watching, especially between June and November. We coordinate regular checks while you are away and put a storm plan in place for each property, so nothing waits for you to be in town.",
        includes: ["Scheduled absence visits with written reports", "Storm plan for each property", "Shutters, outdoor furniture and vessels secured on activation", "Post-storm inspection and repair coordination"],
        link: { href: "property-protection-hurricane-preparedness.html", text: "See property protection" },
      },
    ],
    process: [
      ["Walk-through", "We visit each property with you or your house manager and record how it runs today."],
      ["Property file", "Providers, contracts, warranties, keys, codes held securely and calendars collected in one place."],
      ["Network in place", "Gaps filled with vetted providers; underperformers replaced."],
      ["Steady oversight", "Day-to-day coordination, with regular reporting in the format you prefer."],
    ],
    band: { img: "palm-beach", alt: "Tropical villa garden with a reflecting pool", quote: "The house runs the same way whether you are upstairs or on another continent." },
    tiers: [
      ["Foundation", "Single-property support with vendor coordination and oversight."],
      ["Premier", "Multi-property oversight, staffing coordination and vendor management."],
      ["Private Office", "Full multi-property management with comprehensive vendor and staff oversight."],
    ],
    faqs: [
      ["Do you employ the household staff?", "No. Staff are employed by your household or through your chosen agency and payroll provider. CŪRŌ coordinates recruitment, onboarding, schedules and day-to-day oversight on your behalf."],
      ["Can you manage more than one home?", "Yes. Premier includes multi-property oversight and Private Office includes full multi-property management, including homes outside South Florida."],
      ["Who pays the contractors?", "Contractors are engaged on your behalf and paid by you, under terms we coordinate. Their costs are separate from your CŪRŌ membership."],
      ["Can you take over from an existing house manager?", "Yes. We can work alongside your house manager as their support office, or take over coordination if the role is changing."],
    ],
    ask: "We have a large home in Palm Beach and need help managing staff and contractors. How would that work?",
    related: ["property-protection-hurricane-preparedness", "private-aviation-yacht-travel", "relocation-south-florida"],
  },
  {
    slug: "private-aviation-yacht-travel",
    nav: "Aviation, Yacht & Travel",
    need: "Travel",
    label: "Travel & Mobility Operations",
    title: "Private Aviation, Yacht Charter & Travel Coordination | South Florida",
    metaDescription:
      "Private jet brokerage coordination, yacht and charter coordination, secure ground transportation, itineraries, VIP reservations and travel risk planning for families in Palm Beach, Fort Lauderdale and Miami.",
    h1: "Wheels up, lines off, door to door.",
    hero: "page-travel",
    heroAlt: "Private jet with its airstair lowered",
    lede:
      "One office plans the whole journey: the aircraft, the yacht, the car waiting at the bottom of the steps and every reservation in between.",
    intro:
      "Travel is where small failures are most visible. CŪRŌ structures each trip end to end and coordinates the licensed operators who carry it out: certificated aircraft operators through brokerage partners, yacht charter and management companies, chauffeured and secure transport providers, and the venues you are visiting. You receive one itinerary and one point of contact.",
    services: [
      {
        id: "private-aviation",
        name: "Private aviation brokerage coordination",
        text: "We work with established charter brokers to source the right aircraft for each trip, compare options on safety record, cabin, range and price, and manage the details: catering, ground handling, passenger lists, pets and baggage.",
        includes: ["Aircraft options sourced through brokerage partners", "Operator and aircraft details shared before you commit", "Catering, FBO and ground handling coordination", "Support for jet card or fractional programmes you already hold"],
      },
      {
        id: "yacht-charter",
        name: "Yacht & charter coordination",
        text: "From a day on the water off Palm Beach to a week in the Bahamas or the Mediterranean, we coordinate yacht charters with reputable charter companies, and support owners with the logistics around their own vessel.",
        includes: ["Charter options matched to your group and route", "Provisioning, preferences and crew briefing", "Marina, fuel and dockage coordination", "Tender, water toys and shore-side arrangements"],
      },
      {
        id: "ground-transport",
        name: "Luxury secure ground transportation",
        text: "Chauffeured vehicles, airport transfers and longer-term drivers from vetted transport providers, with security-trained drivers available through our security partners where your profile calls for it.",
        includes: ["Airport, FBO and marina transfers", "Daily and event chauffeur services", "Security-trained drivers through partners", "Vehicle and driver details confirmed in advance"],
      },
      {
        id: "itineraries",
        name: "Itinerary structuring & logistics",
        text: "We build the itinerary as one document: flights, transfers, stays, dining and activities, with timings that actually work and contingencies already thought through. Changes are absorbed by us, not by you.",
        includes: ["Single consolidated itinerary for the whole party", "Timings, buffers and contingency options", "Documents, visas and entry requirements checklist", "Live changes managed during travel"],
      },
      {
        id: "vip-access",
        name: "VIP reservations & access management",
        text: "Restaurants, hotels, villas, events and experiences, including the reservations that are hard to get. We maintain your preferences so every booking reflects how you like to travel.",
        includes: ["Hotel, villa and restaurant reservations", "Event, sporting and cultural access", "Preference profiles for every family member", "Gifts, florals and special occasions"],
      },
      {
        id: "travel-risk",
        name: "Travel risk planning with security partners",
        text: "For destinations or travellers that need it, our security partners prepare a risk assessment and plan before departure, and we build its recommendations into the itinerary.",
        includes: ["Pre-travel threat and risk assessments", "Secure transport and accommodation choices", "Emergency contacts and medical options mapped", "Coordination with executive protection where required"],
        link: { href: "security-risk-management.html", text: "See security & risk" },
      },
    ],
    process: [
      ["Brief", "Who is travelling, when, why and how you like to travel."],
      ["Options", "Aircraft, yachts, stays and timings presented clearly, with costs from each provider."],
      ["Itinerary", "One document for the whole party, confirmed with every provider."],
      ["On the road", "We monitor the trip and handle changes as they happen."],
    ],
    band: { img: "hero-yacht", alt: "Superyacht at anchor in turquoise water", quote: "One itinerary. One number to call. Every leg already confirmed." },
    tiers: [
      ["Foundation", "Travel coordination and reservations."],
      ["Premier", "Travel and mobility coordination, reservations and event coordination."],
      ["Private Office", "Global travel and logistics coordination with high-level event planning."],
    ],
    faqs: [
      ["Do you own or operate aircraft or yachts?", "No. CŪRŌ coordinates; flights are operated by certificated aircraft operators sourced through brokerage partners, and charters are arranged with yacht charter companies. You always know who the operator is before you commit."],
      ["Is the cost of the jet or yacht included in membership?", "No. Charter, aircraft and transport costs are paid to the provider and quoted separately. Your membership covers our time coordinating them."],
      ["Can you work with my existing jet card or yacht?", "Yes. If you already hold a jet card, fractional share or your own vessel, we coordinate around it rather than replace it."],
      ["Can you arrange travel outside Florida?", "Yes. Travel coordination covers trips worldwide; Private Office adds global travel and logistics coordination as standard."],
    ],
    ask: "Can you arrange a private jet and a yacht charter for a family trip?",
    related: ["security-risk-management", "estate-household-management", "concierge-medical-coordination"],
  },
  {
    slug: "concierge-medical-coordination",
    nav: "Medical & Wellness",
    need: "Medical",
    label: "Concierge Medical & Wellness Coordination",
    title: "Concierge Medical & Wellness Coordination | Palm Beach, Miami",
    metaDescription:
      "Concierge physician coordination, specialist scheduling, executive health exams, medical travel logistics, emergency evacuation planning and private wellness scheduling for South Florida families.",
    h1: "The right physician, already arranged.",
    hero: "page-medical",
    heroAlt: "Private wellness treatment",
    lede:
      "Good care depends on access, timing and follow-through. We coordinate all three, so your family's health is never waiting on a phone call.",
    intro:
      "CŪRŌ is not a medical provider and does not give medical advice. We are the coordinating office around your care: introducing you to concierge and specialist physicians, securing appointments, organising the logistics of tests and travel, and planning in advance for the moments when speed matters most.",
    services: [
      {
        id: "concierge-physician",
        name: "Concierge physician coordination",
        text: "We introduce you to concierge and membership-based physician practices in your area, help you compare them and coordinate enrolment, records transfer and the first appointments for each family member.",
        includes: ["Introductions to concierge practices near each residence", "Enrolment and medical records transfer coordinated", "Family appointment calendar kept up to date", "Seasonal coordination between practices in different cities"],
      },
      {
        id: "specialists",
        name: "Specialist appointment scheduling",
        text: "When your physician refers you, we secure the appointment with the specialist, coordinate referrals and records, arrange transport and keep the follow-up on track.",
        includes: ["Appointments secured with referred specialists", "Referral letters, imaging and records coordinated", "Transport and companion arrangements", "Follow-up appointments and reminders"],
      },
      {
        id: "executive-health",
        name: "Executive health exam planning",
        text: "Comprehensive executive physicals are a full day or more across several departments. We book the programme you choose, prepare the schedule and handle travel and accommodation around it.",
        includes: ["Programme options presented for comparison", "Booking, pre-visit paperwork and preparation", "Travel and accommodation arranged around the day", "Results appointments scheduled with your physician"],
      },
      {
        id: "medical-travel",
        name: "Medical travel logistics",
        text: "Treatment or consultations in another city or country need careful logistics. We coordinate flights, ground transport, accommodation near the facility and the needs of anyone travelling with the patient.",
        includes: ["Flights and accessible ground transport", "Accommodation near the treatment facility", "Companion and family arrangements", "Records and appointments coordinated across facilities"],
      },
      {
        id: "medevac-planning",
        name: "Emergency medical evacuation planning",
        text: "Before you travel, we plan what would happen in a medical emergency: the nearest suitable hospitals, how you would be moved, and the membership or insurance programmes that cover evacuation, so the plan exists before it is needed.",
        includes: ["Destination medical facilities mapped before travel", "Review of evacuation memberships and insurance with your advisors", "Emergency contacts and documents prepared", "Plans shared with travelling staff and security partners"],
      },
      {
        id: "wellness",
        name: "Private clinic & wellness scheduling",
        text: "Physiotherapy, nutrition, fitness, spa and wellness programmes, at clinics or at home. We schedule them around your calendar and keep preferences on file.",
        includes: ["Private clinic and wellness appointments", "In-home practitioners coordinated", "Wellness retreats and programmes booked", "Preferences and routines kept on file"],
      },
    ],
    process: [
      ["Family profile", "Each family member's physicians, preferences and calendar, held securely."],
      ["Introductions", "Concierge and specialist practices introduced where there are gaps."],
      ["Coordination", "Appointments, records, transport and follow-up managed by one office."],
      ["Preparedness", "Travel and emergency plans in place before they are needed."],
    ],
    band: { img: "resort", alt: "Quiet resort pool among palms", quote: "Your physicians practise medicine. We make sure everything around it runs on time." },
    tiers: [
      ["Foundation", "Coordinated within your monthly concierge hours."],
      ["Premier", "Coordinated within your monthly hours, with priority response access."],
      ["Private Office", "Coordinated within your monthly hours, with elevated availability and priority access."],
    ],
    faqs: [
      ["Is CŪRŌ a medical practice?", "No. CŪRŌ does not provide medical care or advice. We coordinate access to licensed physicians, specialists and facilities, and the logistics around your care."],
      ["How do you keep medical information private?", "We hold only what is needed to coordinate appointments and logistics, share it only with providers you approve, and keep clinical records with your physicians."],
      ["What should we do in an emergency?", "Call 911 first. Then call the office, and we will coordinate everything around the emergency: family, travel, records and follow-up."],
      ["Can you coordinate care while we travel?", "Yes. We plan medical options before departure and coordinate appointments, records and logistics in other cities and countries."],
    ],
    ask: "How do you coordinate concierge medical care for a family that splits time between Palm Beach and New York?",
    related: ["private-aviation-yacht-travel", "security-risk-management", "relocation-south-florida"],
  },
  {
    slug: "security-risk-management",
    nav: "Security & Risk",
    need: "Security",
    label: "Security & Risk Management Integration",
    title: "Executive Protection & Residential Security Coordination | South Florida",
    metaDescription:
      "Executive protection coordination, estate and residential security oversight, travel threat assessments, secure transportation, crisis response and continuity planning for South Florida families.",
    h1: "Quiet protection, fully integrated.",
    hero: "page-security",
    heroAlt: "Black luxury sedan in motion",
    lede:
      "Security works best when it is part of daily life rather than bolted on. We integrate it with your household, travel and schedule.",
    intro:
      "Protective services are delivered by licensed security partners. CŪRŌ is the integrating office: we help you decide what level of security your family needs, coordinate the partners who provide it and make sure security, staff, travel and household plans work together instead of in separate silos.",
    services: [
      {
        id: "executive-protection",
        name: "Executive protection coordination",
        text: "Where your profile calls for it, we coordinate licensed close-protection professionals for principals and family members, at home, at events and when travelling, and integrate them with your drivers, staff and schedule.",
        includes: ["Needs assessed with licensed protection partners", "Protection details coordinated with your calendar", "Integration with drivers, staff and venues", "Discreet arrangements for events and travel"],
      },
      {
        id: "residential-security",
        name: "Estate & residential security oversight",
        text: "Alarm monitoring, cameras, access control, gatehouse and patrol services: we coordinate the providers, keep systems maintained and make sure staff and contractors follow the access procedures you set.",
        includes: ["Security providers coordinated and overseen", "Access procedures for staff, vendors and guests", "Quarterly systems checks", "Incident follow-up and reporting"],
        link: { href: "property-protection-hurricane-preparedness.html#security-systems-checks", text: "See quarterly systems checks" },
      },
      {
        id: "threat-assessments",
        name: "Travel threat assessments",
        text: "Before travel to unfamiliar or higher-risk destinations, our security partners assess the risks and recommend practical measures, which we build into the itinerary.",
        includes: ["Destination risk assessments from security partners", "Accommodation and route recommendations", "Local contacts and emergency options", "Briefings for travelling family and staff"],
      },
      {
        id: "secure-transport",
        name: "Secure transportation operations",
        text: "Security-trained drivers and appropriate vehicles for daily movements, school runs, events and arrivals, with routes and timings planned in advance.",
        includes: ["Security-trained drivers through partners", "Route and timing planning", "Vehicle selection for your requirements", "Coordination with protection details"],
      },
      {
        id: "crisis-continuity",
        name: "Crisis response & continuity planning",
        text: "We help you prepare for the events no one wants to plan for, from a medical emergency to a storm or a security incident, so everyone knows their role and the household keeps functioning.",
        includes: ["Household continuity plans for key scenarios", "Contact trees for family, staff and advisors", "Coordination with your legal, insurance and family office advisors", "Periodic review and rehearsal"],
      },
      {
        id: "emergency-logistics",
        name: "Emergency response logistics",
        text: "When something happens, we coordinate the response around it: transport, accommodation, communications with family and staff, and the providers needed to restore normal life.",
        includes: ["Rapid coordination of transport and accommodation", "Family and staff communications", "Provider mobilisation for repairs or recovery", "After-action review"],
      },
    ],
    process: [
      ["Confidential review", "A private conversation about your family, routines, properties and travel."],
      ["Partner assessment", "Licensed security partners assess and recommend proportionate measures."],
      ["Integration", "Security built into the household, travel and staff plans we already run."],
      ["Review", "Plans and systems reviewed as your family's needs change."],
    ],
    band: { img: "hero-jet", alt: "Private jet on the apron at sunset", quote: "The best security is the kind your guests never notice." },
    tiers: [
      ["Foundation", "Coordinated within your monthly concierge hours."],
      ["Premier", "Coordinated within your monthly hours, with priority response access."],
      ["Private Office", "Coordinated within your monthly hours, with elevated availability and priority access."],
    ],
    faqs: [
      ["Does CŪRŌ provide security officers?", "No. Protective services are provided by licensed security partners. CŪRŌ coordinates and integrates them with your household, travel and staff."],
      ["Is executive protection only for public figures?", "No. Many private families use protection selectively, for events, travel or particular periods. Our partners recommend a proportionate level."],
      ["Can you work with our existing security company?", "Yes. We can coordinate your existing providers, add the services that are missing and make sure everything works together."],
      ["How is our information kept confidential?", "Security details are shared only with the partners who need them, and discretion is a condition of every engagement we coordinate."],
    ],
    ask: "We want to review security at our home and when we travel. How do you approach that?",
    related: ["property-protection-hurricane-preparedness", "private-aviation-yacht-travel", "estate-household-management"],
  },
  {
    slug: "property-protection-hurricane-preparedness",
    nav: "Property Protection",
    need: "Property protection",
    label: "Property Protection",
    title: "Hurricane Preparedness, Home Watch & Property Inspections | Palm Beach",
    metaDescription:
      "Day-rate property inspections, hurricane preparedness plans and storm activation, and quarterly security systems checks for homes in Jupiter, Palm Beach, Fort Lauderdale and Miami.",
    h1: "Built for salt air, summer storms and long seasons away.",
    hero: "page-property",
    heroAlt: "Modern white home with an infinity pool",
    lede:
      "South Florida asks more of a home than most places. These services keep yours watched, storm-ready and secure, on their own or alongside any membership.",
    intro:
      "Many South Florida homes stand empty for months at a time, and Atlantic hurricane season runs from June 1 to November 30. Property protection gives owners regular eyes on the property, a plan for every storm and confidence that the security systems will work when they are needed.",
    services: [
      {
        id: "property-inspections",
        name: "Property inspections (day rate)",
        text: "A thorough walk-through of the residence, grounds, dock and vehicles while you are away, with a written report and photographs. Anything that needs attention is arranged with the right vendor immediately.",
        includes: ["Interior and exterior walk-through", "Water, AC, humidity and power checks", "Dock, vessel and vehicle checks", "Written photo report and vendor follow-up"],
      },
      {
        id: "hurricane-preparedness",
        name: "Hurricane preparedness",
        text: "A storm plan for each property, agreed before the season starts. When a storm is named and threatens the area, we activate it: the home is secured, vessels and vehicles are moved or protected, and after the storm we inspect and coordinate repairs.",
        includes: ["Property storm plan and contractor list before June 1", "Shutters, outdoor furniture and loose items secured", "Generators, vehicles and vessels prepared", "Post-storm inspection, photos and repair coordination"],
      },
      {
        id: "security-systems-checks",
        name: "Quarterly security systems checks",
        text: "Every quarter we test the home's security systems with your security provider, so faults are found on a calm day rather than during an incident.",
        includes: ["Cameras, recording and remote access tested", "Alarms, sensors and monitoring connection checked", "Gates, access control and lighting tested", "Faults logged and repairs coordinated"],
      },
    ],
    timeline: {
      title: "How a storm season works",
      steps: [
        ["Before June 1", "Storm plan agreed for each property; shutters, generator and contractors confirmed."],
        ["Storm named", "We monitor official forecasts and prepare to activate the plan for properties in the forecast area."],
        ["Watch or warning", "Plan activated: home secured, outdoor items stored, vehicles and vessels protected."],
        ["After the storm", "Inspection as soon as it is safe, photo report to you and repairs coordinated."],
      ],
    },
    process: [
      ["Site visit", "We walk the property and record its systems, vulnerabilities and contractors."],
      ["Plan", "Inspection frequency, storm plan and systems schedule agreed."],
      ["Routine", "Visits and checks carried out with written reports."],
      ["Response", "Issues and storms handled by the same office that knows the house."],
    ],
    band: { img: "beach-wide", alt: "Sunrise over the Atlantic surf", quote: "Found on a calm Tuesday, not during the storm." },
    tiers: [
      ["Stand-alone", "Each service is available on its own, tailored to the property."],
      ["With membership", "Can be added to Foundation, Premier or Private Office."],
      ["Members", "Storm preparation and absence monitoring are part of estate operations for members."],
    ],
    faqs: [
      ["When is hurricane season in Florida?", "The Atlantic hurricane season runs from June 1 to November 30. We agree each property's storm plan before it starts."],
      ["Do I need a membership to use property protection?", "No. Property inspections, hurricane preparedness and quarterly security systems checks are available on their own, or alongside any membership."],
      ["What happens after a hurricane?", "As soon as it is safe, we inspect the property, send you a photo report and coordinate the contractors needed for repairs and insurance documentation."],
      ["How often are property inspections?", "As often as you need. Inspections are charged at a day rate, so frequency is set around how long you are away and the season."],
    ],
    ask: "We're away for the summer. Can you look after the house and prepare it for hurricanes?",
    related: ["estate-household-management", "security-risk-management", "relocation-south-florida"],
  },
  {
    slug: "relocation-south-florida",
    nav: "Relocation",
    need: "Relocation",
    label: "New to South Florida",
    title: "Relocating to Palm Beach or Miami? Private Family Relocation Concierge",
    metaDescription:
      "Moving to Palm Beach, Jupiter, Fort Lauderdale or Miami? CŪRŌ introduces and manages the physicians, staff, vendors, security and services your family needs, through one office.",
    h1: "You don't need to know anyone. You need to know us.",
    hero: "page-relocation",
    heroAlt: "Aerial view of Brickell and Biscayne Bay",
    lede:
      "Families arriving in South Florida come without a trusted physician, house manager, captain or contractor. CŪRŌ is the introduction to all of them.",
    intro:
      "Relocation is where the value of a single office is clearest. Instead of building a network from scratch, one call at a time, you start with ours: vetted, licensed providers across every part of household life, introduced in the right order and overseen by the same team once you are settled.",
    services: [
      {
        id: "household-blueprint",
        name: "Household blueprint",
        text: "We start by understanding how your family lives: residences, staff, vehicles, boats, schooling schedules, health, travel and security. The result is a single plan for what needs to be in place and when.",
        includes: ["Confidential consultation with the family", "Property, staff and asset inventory", "Priorities for the first 30, 60 and 90 days", "One plan, one owner for every item"],
      },
      {
        id: "move-in",
        name: "Home setup & move-in coordination",
        text: "We coordinate the vendors who make a new house a home: movers and art handlers, cleaning, technology and AV, pool and landscape, and the first stock of everything you need on day one.",
        includes: ["Moving, art handling and storage coordination", "Utilities, connectivity and home technology set up", "Pool, landscape and maintenance providers in place", "Home ready and stocked for arrival"],
      },
      {
        id: "introductions",
        name: "Introductions to vetted providers",
        text: "The providers a family relies on, introduced in the right order: concierge physicians, household staff, contractors, marine services, drivers, and security where needed.",
        includes: ["Concierge physicians and specialists", "Household staff through placement agencies", "Trades, marine and vehicle providers", "Security partners where appropriate"],
      },
      {
        id: "vehicles-vessels",
        name: "Vehicles & vessels",
        text: "Bringing cars and boats to Florida means registration, insurance, servicing and dockage. We coordinate the providers and paperwork so everything is road- and water-ready.",
        includes: ["Vehicle shipping and registration coordination", "Dockage and marina arrangements", "Insurance renewals coordinated with your broker", "Servicing and detailing schedule"],
      },
      {
        id: "first-season",
        name: "Your first hurricane season",
        text: "Many new arrivals have never prepared a home for a storm. We put a plan in place before June 1 and walk you through exactly what happens if a storm threatens.",
        includes: ["Property storm plan", "Shutter and generator readiness", "Contractor list confirmed", "Clear briefing for the family and staff"],
        link: { href: "property-protection-hurricane-preparedness.html#hurricane-preparedness", text: "See hurricane preparedness" },
      },
      {
        id: "ongoing",
        name: "Ongoing oversight",
        text: "Once you are settled, the same office keeps everything running: seasonal transitions, travel, renovations and the providers we introduced, all held to the same standard.",
        includes: ["Continuity with the team that set you up", "Seasonal opening and closing", "Travel and event coordination", "Regular review as the family's needs change"],
      },
    ],
    process: [
      ["First conversation", "Private consultation: how your household runs, who lives in it and where you travel."],
      ["First weeks", "Household blueprint mapping properties, staff, vehicles, medical care and security."],
      ["First months", "Vetted providers introduced, contracted and onboarded."],
      ["Every season after", "Ongoing oversight by the same office."],
    ],
    band: { img: "fort-lauderdale", alt: "Palm-lined beach in front of waterfront towers", quote: "Start with our network instead of building your own, one phone call at a time." },
    tiers: [
      ["Foundation", "One residence and a lighter, steady set of needs."],
      ["Premier", "The usual choice for relocating families: multi-property, staff and travel."],
      ["Private Office", "Several residences, international travel and full staff and vendor oversight."],
    ],
    faqs: [
      ["We are moving to Palm Beach and don't know anyone. Where do we start?", "With a private consultation. We map how your household runs and then introduce and manage the providers you need, so you start with an established network rather than building one."],
      ["Can you help before we arrive?", "Yes. Much of the setup, from move-in coordination to physician introductions, can be in place before the family arrives."],
      ["Do you help with schools or real estate?", "We are not a real estate brokerage or education consultancy. If you need those, we can coordinate introductions to specialists and manage the logistics around them."],
      ["Which areas do you serve?", "Jupiter, Palm Beach, Fort Lauderdale, Miami and the communities between them."],
    ],
    ask: "We just moved to South Florida and don't know anyone yet. Where do we start?",
    related: ["estate-household-management", "concierge-medical-coordination", "property-protection-hurricane-preparedness"],
  },
];
