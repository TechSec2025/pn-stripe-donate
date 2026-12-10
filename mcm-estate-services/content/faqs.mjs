// The FAQ page (faq.html) and its FAQPage structured data are built from this file.
// Each answer opens with a direct, quotable sentence (what search and AI answer
// engines lift as the answer), then adds detail. Keep facts in step with
// api/_knowledge.js. Run `node build.mjs` after editing.

export const FAQ_GROUPS = [
  {
    id: "faq-about",
    title: "About MCM Estate Services",
    items: [
      ["What is MCM Estate Services?", "MCM Estate Services is an estate and property management firm led by estate manager Christopher M. Milu, serving luxury homes on Palm Beach Island, Jupiter Island and the Treasure Coast in Florida. It offers home watch, estate and property management, hurricane and emergency planning, and consulting for estate managers."],
      ["Who is Christopher M. Milu?", "Christopher (Chris) M. Milu is a South Florida estate manager who began as a caretaker and worked his way up to managing multiple estates. He has managed more than 25 South Florida properties worth over $300 million, has worked for and with politicians, celebrities and other VIPs, and served as Chapter President of his local Domestic Estate Managers Association (DEMA) chapter."],
      ["What types of homes does MCM look after?", "MCM looks after full-time and seasonal luxury residences, including oceanfront and Intracoastal estates, for high-net-worth homeowners and their families. Many clients are away for part of the year and want one trusted person overseeing the property."],
      ["Is MCM a member of the National Home Watch Association?", "Yes. MCM Estate Services is a member of the National Home Watch Association (NHWA) and follows its training and industry standards."],
      ["What makes MCM different from a property management company?", "MCM manages the whole household rather than a rental portfolio. Chris personally oversees every provider and anticipates what the home and family need, from maintenance and guests to storm preparation, so the owner deals with one person who knows the house."],
    ],
  },
  {
    id: "faq-services",
    title: "Estate & property management",
    items: [
      ["What does an estate manager do?", "An estate manager oversees everything a home needs to run well: maintenance, contractors, vendors, projects, staff and household services. The owner deals with one trusted person instead of dozens of providers."],
      ["What is home watch?", "Home watch is a scheduled visual inspection of a home while the owner is away, looking for leaks, AC failures, security issues, storm damage and anything that has changed. MCM sends a report after every visit by text or email."],
      ["How often are home watch visits?", "Visit frequency is set for each home, often weekly, depending on the property, the season and whether anyone is in residence. Chris recommends a schedule in the free consultation."],
      ["Do you supervise contractors and renovations?", "Yes. MCM coordinates and supervises contractors on site, manages vendors and oversees projects and renovations to the owner's standard, whether the family is home or away."],
      ["How quickly can someone get to my property?", "MCM's trusted providers can usually reach a property in less than 12 hours, whatever the problem. For an emergency happening now, call 911 first, then Chris."],
      ["Can you arrange chefs, catering and shopping for guests?", "Yes. MCM arranges chefs, catering, shopping and household staff when guests are coming, and makes sure the house is ready before they arrive."],
      ["Do you manage the family's cars?", "Yes. MCM can coordinate servicing, detailing and registration for the family's vehicles, and have cars washed and ready for arrivals. Details are confirmed in the consultation."],
      ["Can you manage more than one home?", "Yes. Chris manages multiple estates and can oversee several properties for one family, keeping schedules, providers and records for each home in one place."],
    ],
  },
  {
    id: "faq-season",
    title: "Season readiness, moves & travel",
    items: [
      ["Can you get the house ready before we arrive for the season?", "Yes. Before a family arrives, MCM opens the house: aired and checked, AC set, pool ready, pantry stocked, florals in place, cars washed, and staff and vendors scheduled. When the family leaves, the house is closed properly for the months away."],
      ["Do you help clients move across the country?", "Yes. Chris plans and oversees moves into and out of Florida, including from across the country: packing and preparation, the transition of the household, and setting up the new home with trusted local providers. Specifics are confirmed in the consultation."],
      ["Do you help with downsizing or moving an estate?", "Yes. Moving, downsizing and transitioning a household or estate is part of Chris's work, and also a topic he teaches estate managers through MCM's consulting."],
      ["Do you organize trip planning?", "MCM coordinates the logistics around a family's travel and arrivals, such as airport transfers, cars ready, the house ready, and guests and chefs arranged. Airlines, charter operators and travel providers deliver the travel itself."],
    ],
  },
  {
    id: "faq-storms",
    title: "Hurricanes & emergencies",
    items: [
      ["When is hurricane season in Florida?", "The Atlantic hurricane season runs from June 1 to November 30. Homes on the Palm Beach and Treasure Coast are best prepared, and their plans reviewed, before June."],
      ["What is a Hurricane Preparation Binder?", "A Hurricane Preparation Binder is a plan tailored to one home that sets out, step by step, how it is prepared for a storm, with the providers, contacts and tasks involved. MCM builds one for each client home and reviews it before every season."],
      ["What is an Emergency Response Plan?", "An Emergency Response Plan (ERP) sets out how a home responds to emergencies such as leaks, power failures or security incidents. MCM develops each plan with local service providers so help arrives quickly."],
      ["What happens to my home if a hurricane hits while I am away?", "MCM prepares the home before the storm (shutters, outdoor furniture, generator and the steps in your binder), inspects it as soon as it is safe afterwards, sends a photo report, and coordinates repairs and insurance documentation."],
    ],
  },
  {
    id: "faq-areas",
    title: "Areas served",
    items: [
      ["Which areas does MCM Estate Services serve?", "MCM serves Palm Beach Island, Jupiter Island and the Treasure Coast of Florida, including Hobe Sound, Stuart and nearby waterfront communities. Homes elsewhere in Palm Beach County can ask about availability."],
      ["Do you offer estate management in Palm Beach?", "Yes. MCM provides estate management, home watch and hurricane preparation for luxury homes on Palm Beach Island, between the Atlantic and the Lake Worth Lagoon."],
      ["Do you offer home watch on Jupiter Island?", "Yes. MCM provides home watch, estate management and storm preparation for private oceanfront estates on Jupiter Island."],
      ["Do you serve the Treasure Coast?", "Yes. MCM serves waterfront and seasonal homes along the Treasure Coast, from Hobe Sound and Stuart northward."],
    ],
  },
  {
    id: "faq-working",
    title: "Working with MCM",
    items: [
      ["How much does estate management cost?", "Fees depend on the property and the services you need, and are agreed in a free consultation. Contractor and provider costs are separate and paid directly by the homeowner."],
      ["How do I get started?", "Book a free consultation through the form on this site or by email to chris.m.milu@gmail.com. Chris answers every enquiry personally and in confidence, then visits the property and recommends a plan."],
      ["Can my chief of staff or assistant work with MCM for us?", "Yes. Owners, assistants, family offices and chiefs of staff can each work with Chris directly and each have their own sign-in to the client portal."],
      ["What is the MCM client portal?", "The client portal is a private website where clients and their chiefs of staff see work done at each property, invoices paid, open items, the schedule, vehicles and preferences, and send service requests that alert Chris's team immediately."],
      ["Who is Q?", "Q is MCM's AI assistant on this website. Q answers questions about services, moves, season readiness, trip planning and hurricane preparation at any hour, and Chris follows up personally. Please keep alarm codes and account details for Chris directly."],
      ["Do you offer consulting for estate managers?", "Yes. Chris consults and trains aspiring and experienced estate managers, people launching their own estate management company, and new high-net-worth homeowners, covering protocols, staff training, moves and managing multiple estates."],
    ],
  },
];
