// "The Collection": what CŪRŌ arranges. Edit freely, then run `node build.mjs`.
// Keep it to classes and representative examples, never live availability or prices:
// availability changes daily and is checked by the office for each request.
// `kind` and `pref` pre-fill the client portal request form.

export const COLLECTION = {
  title: "The Collection: Yachts, Private Jets, Chauffeured Cars & Hotels",
  metaDescription:
    "Yacht charters from Palm Beach, Fort Lauderdale and Miami, private jets from light to ultra-long-range, chauffeured black car service and South Florida's finest hotels, arranged by CŪRŌ Concierge.",
  h1: "The Collection",
  lede: "Yachts, aircraft, cars and hotels, chosen for you rather than for a catalogue.",
  intro:
    "Availability in South Florida changes by the day, so we don't publish a list that is out of date by morning. Tell us the dates and the feel you want; the office checks live availability with our vetted brokers, operators and hotels and comes back with a short list we would choose ourselves.",
  sections: [
    {
      id: "yachts",
      kind: "yacht",
      label: "Yacht charter",
      title: "On the water",
      img: "hero-yacht",
      imgAlt: "Superyacht at anchor in turquoise water",
      text: "Florida's charter fleet is based in Fort Lauderdale, Palm Beach and Miami, with day trips along the Intracoastal and week-long charters to the Bahamas. Most yachts winter here and spend summer in New England or the Mediterranean, so book season dates early.",
      note: "Charters are arranged through licensed charter brokers and run by the vessel's own professional crew. Most charter yachts carry up to 12 overnight guests.",
      items: [
        { name: "Day boats & sport yachts", spec: "40–70 ft · day charters", text: "Sandbar afternoons, Peanut Island, Jupiter Inlet and sunset runs up the Intracoastal. Captain included.", pref: "Sport yacht, 40–70 ft" },
        { name: "Motor yachts", spec: "80–120 ft · crew of 4–7", text: "The South Florida favourite: a chef, a stabilised ride and room for the family, by the day or for a week in the Bahamas.", pref: "Motor yacht, 80–120 ft" },
        { name: "Superyachts", spec: "120–200 ft · crew of 8–15", text: "Private chef, beach club, tenders and water toys. The Exumas, the Abacos or Harbour Island in complete privacy.", pref: "Superyacht, 120–200 ft" },
        { name: "Explorer & 200 ft+", spec: "By arrangement", text: "For longer voyages and the most private itineraries, arranged months ahead with the owner's representatives.", pref: "Explorer yacht, 200 ft+" },
        { name: "Sailing catamarans", spec: "50–80 ft · stable and spacious", text: "Quieter days under sail, shallow anchorages and room to spread out. Loved by families with young children.", pref: "Sailing catamaran, 50–80 ft" },
        { name: "Events on board", spec: "Dockside or underway", text: "Anniversaries, boat-show weeks and private dinners, with florals, musicians and catering arranged around the yacht.", pref: "Yacht for a private event" },
      ],
    },
    {
      id: "aircraft",
      kind: "flight",
      label: "Private aviation",
      title: "In the air",
      img: "hero-jet",
      imgAlt: "Private jet on the apron at sunset",
      text: "From Palm Beach International (PBI), Fort Lauderdale Executive (FXE), Boca Raton (BCT) and Miami's Opa-locka (OPF), we match the aircraft to the trip: cabin, range, runway and who is travelling. Aircraft named below are representative of each class.",
      note: "Flights operate under the operator's own air carrier certificate (FAA Part 135) and are arranged through established charter brokers. CŪRŌ does not operate aircraft.",
      items: [
        { name: "Light jets", spec: "6–7 seats · up to ~3 hours", text: "Phenom 300 or Citation CJ4. Ideal for the Bahamas, the Carolinas or Atlanta and back the same day.", pref: "Light jet (e.g. Phenom 300)" },
        { name: "Midsize & super-midsize", spec: "8–9 seats · coast to coast", text: "Challenger 350, Citation Longitude or Praetor 600. Stand-up cabin; Palm Beach to Aspen or Los Angeles nonstop.", pref: "Super-midsize (e.g. Challenger 350)" },
        { name: "Heavy jets", spec: "12–14 seats · transatlantic", text: "Challenger 650, Falcon 900 or Gulfstream G450. A full-size cabin for the family, staff and luggage.", pref: "Heavy jet (e.g. Challenger 650)" },
        { name: "Ultra-long-range", spec: "13–19 seats · intercontinental", text: "Gulfstream G650 or G700, Global 7500. Palm Beach to Europe, South America or the Middle East with room to sleep.", pref: "Ultra-long-range (e.g. Gulfstream G650)" },
        { name: "Turboprops", spec: "6–8 seats · short runways", text: "King Air 350 or Pilatus PC-12. Efficient for the Keys, the islands and airstrips jets can't reach.", pref: "Turboprop (e.g. King Air 350)" },
        { name: "Helicopter transfers", spec: "Point to point", text: "Miami to Palm Beach above the traffic, or straight to the boat show, the polo or the yacht.", pref: "Helicopter transfer" },
      ],
    },
    {
      id: "cars",
      kind: "car",
      label: "Chauffeured cars",
      title: "On the road",
      img: "secure-car",
      imgAlt: "Black luxury sedan on the road",
      text: "Private black car service from Jupiter to Miami and wherever you travel next: airport meet-and-greet, nights out, school runs and full days at your disposal, with the driver who knows your preferences.",
      note: "Provided by licensed and insured chauffeured transportation partners. Protection-trained drivers and armoured vehicles are arranged through our security partners.",
      items: [
        { name: "Executive sedan", spec: "Up to 3 passengers", text: "Mercedes-Benz S-Class or BMW 7 Series. Quiet, discreet and ideal for meetings and dinners.", pref: "Executive sedan (S-Class)" },
        { name: "Executive SUV", spec: "Up to 6 passengers", text: "Cadillac Escalade or Chevrolet Suburban. The South Florida standard for airport runs and family days.", pref: "Black Escalade" },
        { name: "Luxury & occasion", spec: "Up to 3 passengers", text: "Rolls-Royce Ghost or Cullinan, Bentley Flying Spur. For galas, anniversaries and arrivals that matter.", pref: "Rolls-Royce" },
        { name: "Executive Sprinter", spec: "Up to 12 passengers", text: "Mercedes-Benz Sprinter with lounge seating. Group arrivals, events and golf days.", pref: "Executive Sprinter" },
        { name: "Secure transport", spec: "With security partners", text: "Armoured SUV with a protection-trained driver, advance route planning and a coordinated schedule.", pref: "Secure transport (armoured SUV)" },
        { name: "As directed", spec: "Hourly or daily", text: "A car and driver at your disposal for the day: shopping on Worth Avenue, Art Basel, the boat show.", pref: "Car and driver as directed" },
      ],
    },
    {
      id: "hotels",
      kind: "hotel",
      label: "Hotels & resorts",
      title: "Where to stay",
      img: "resort",
      imgAlt: "Resort pool and loungers at dusk",
      text: "For guests, house renovations, hurricane departures or a night away, these are among the South Florida hotels our clients ask for most. We book the right room, not just the right hotel, and carry your preferences to the front desk.",
      note: "Examples only. CŪRŌ is independent and is not affiliated with the hotels named; we book wherever suits you, in Florida and worldwide.",
      groups: [
        { area: "Palm Beach", hotels: [["The Breakers", "Palm Beach's grand oceanfront resort"], ["Four Seasons Resort Palm Beach", "Quiet, family-friendly and on the beach"], ["The Colony", "A pink Palm Beach landmark steps from Worth Avenue"], ["Eau Palm Beach Resort & Spa", "Oceanfront in Manalapan, with a celebrated spa"]] },
        { area: "Jupiter & Boca Raton", hotels: [["Jupiter Beach Resort & Spa", "Barefoot luxury on the Jupiter shoreline"], ["The Boca Raton", "A storied resort with its own beach club and marina"]] },
        { area: "Fort Lauderdale", hotels: [["Four Seasons Hotel and Residences Fort Lauderdale", "Contemporary, on the beach"], ["The Ritz-Carlton, Fort Lauderdale", "Oceanfront on Fort Lauderdale Beach"], ["Pier Sixty-Six Hotel & Marina", "For guests arriving or leaving by yacht"]] },
        { area: "Miami", hotels: [["Four Seasons Hotel at The Surf Club", "Surfside's elegant oceanfront classic"], ["Faena Hotel Miami Beach", "Theatrical and glamorous, in Mid-Beach"], ["The Setai, Miami Beach", "Calm, Asian-inspired luxury on Collins Avenue"], ["Acqualina Resort & Residences", "Sunny Isles, with a children's programme families love"]] },
      ],
    },
  ],
};
