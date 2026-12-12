const img = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const HERO_IMAGE = img('1506905925346-21bda4d32df4', 2000);
export const STORY_IMAGE = img('1469854523086-cc02fe5d8800', 1400);
export const CTA_IMAGE = img('1488646953014-85cb44e25828', 1600);

export const destinations = [
  {
    slug: 'himalaya',
    name: 'The Himalaya',
    places: 'Manali · Solang · Leh',
    type: 'india',
    tagline: 'Thin air, thick silence',
    blurb:
      'Pine forests, river gorges and passes that touch the sky. Our Himalaya routes move slowly — acclimatise properly, walk often, and let the mountains set the pace.',
    bestSeason: 'Mar – Jun, Sep – Oct',
    startingPrice: 21999,
    image: img('1626621341517-bbf3d9990a23', 1200),
    highlights: ['Rohtang & Atal Tunnel', 'Old Manali cafés', 'Beas river walks', 'High-altitude monasteries'],
  },
  {
    slug: 'kerala',
    name: 'Kerala Backwaters',
    places: 'Kochi · Alleppey · Munnar',
    type: 'india',
    tagline: 'God’s own slow lane',
    blurb:
      'A houseboat drifting past coconut groves, tea gardens rolling over the Western Ghats, and some of the best food in the country. Kerala rewards people who are in no hurry at all.',
    bestSeason: 'Oct – Mar',
    startingPrice: 18999,
    image: img('1602216056096-3b40cc0c9944', 1200),
    highlights: ['Overnight houseboat', 'Munnar tea estates', 'Kathakali evening', 'Fort Kochi heritage walk'],
  },
  {
    slug: 'rajasthan',
    name: 'Royal Rajasthan',
    places: 'Jaipur · Jodhpur · Udaipur',
    type: 'india',
    tagline: 'Forts, lakes and colour',
    blurb:
      'Pink walls at sunrise, blue lanes by afternoon, and a palace floating on a lake by dusk. Rajasthan is India at its most theatrical — we just make sure you see it without the crowds.',
    bestSeason: 'Oct – Mar',
    startingPrice: 27999,
    image: img('1477587458883-47145ed94245', 1200),
    highlights: ['Amber Fort at dawn', 'Mehrangarh Fort', 'Lake Pichola boat ride', 'Old-city bazaar walk'],
  },
  {
    slug: 'goa',
    name: 'Goa',
    places: 'North Goa · Fontainhas · Palolem',
    type: 'india',
    tagline: 'Susegad, done right',
    blurb:
      'Beyond the party strip: Portuguese lanes in Fontainhas, spice farms in the hinterland, and quiet southern beaches where the shacks still know your name by day two.',
    bestSeason: 'Nov – Feb',
    startingPrice: 14999,
    image: img('1512343879784-a960bf40e7f2', 1200),
    highlights: ['Fontainhas Latin Quarter', 'Spice farm lunch', 'Palolem sunset cruise', 'Dudhsagar day trip'],
  },
  {
    slug: 'bali',
    name: 'Bali',
    places: 'Ubud · Uluwatu · Nusa Penida',
    type: 'international',
    tagline: 'The island of temples',
    blurb:
      'Jungle valleys, cliff-top temples and surf breaks — Bali is small enough to cross in a day and rich enough to fill a week. We base you in Ubud and day-trip out from there.',
    bestSeason: 'Apr – Oct',
    startingPrice: 42999,
    image: img('1537996194471-e657df975ab4', 1200),
    highlights: ['Tegalalang rice terraces', 'Uluwatu kecak dance', 'Nusa Penida cliffs', 'Sacred Monkey Forest'],
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    places: 'Downtown · Old Dubai · the desert',
    type: 'international',
    tagline: 'Skyline meets sand',
    blurb:
      'The world’s tallest building in the morning, a wooden abra across the creek by noon, and dunes by evening. Four days is exactly enough to do Dubai properly.',
    bestSeason: 'Nov – Mar',
    startingPrice: 38999,
    image: img('1512453979798-5ea266f8880c', 1200),
    highlights: ['Burj Khalifa at sunset', 'Desert safari & dinner', 'Al Fahidi old town', 'Dhow dinner cruise'],
  },
  {
    slug: 'thailand',
    name: 'Thailand',
    places: 'Bangkok · Krabi · Phi Phi',
    type: 'international',
    tagline: 'Temples, then turquoise',
    blurb:
      'Two days of Bangkok’s temples, markets and street food, then south to Krabi’s limestone cliffs and island-hopping by longtail boat. The classic first international trip, done well.',
    bestSeason: 'Nov – Apr',
    startingPrice: 34999,
    image: img('1552465011-b4e21bf6e79a', 1200),
    highlights: ['Grand Palace & Wat Pho', 'Railay Beach', 'Phi Phi island tour', 'Chatuchak market'],
  },
];

export const packages = [
  {
    slug: 'kerala-backwaters',
    destinationSlug: 'kerala',
    title: 'Kerala Backwaters & Hills',
    durationDays: 5,
    price: 18999,
    rating: 4.9,
    groupSize: 'Max 12 travellers',
    image: img('1593693397690-362cb9666fc2', 1600),
    summary:
      'Five unhurried days from Fort Kochi’s colonial lanes to a private houseboat on the Alleppey backwaters, finishing among Munnar’s tea gardens.',
    itinerary: [
      { day: 1, title: 'Arrive in Kochi', details: 'Airport pickup and check-in at a heritage homestay in Fort Kochi. Evening walk past the Chinese fishing nets, then a Kathakali performance with makeup session.' },
      { day: 2, title: 'Kochi to Alleppey', details: 'Drive to Alleppey (1.5 hrs) and board your private houseboat by noon. Cruise the backwaters, village stops, and a traditional Kerala lunch and dinner on board.' },
      { day: 3, title: 'Alleppey to Munnar', details: 'Disembark after breakfast and drive into the Western Ghats (4.5 hrs), stopping at waterfalls en route. Evening at leisure in Munnar town.' },
      { day: 4, title: 'Munnar tea country', details: 'Guided walk through tea estates, visit to the tea museum and Mattupetty Dam, and a spice-garden tour. Optional ayurvedic massage in the evening.' },
      { day: 5, title: 'Return to Kochi', details: 'Slow morning, then drive back to Kochi for your flight home. Trip ends with airport drop by early evening.' },
    ],
    inclusions: ['4 nights stay (heritage homestay, houseboat, hill resort)', 'Daily breakfast + all meals on the houseboat', 'Private AC vehicle with driver', 'Kathakali show tickets', 'All tolls, parking and driver allowance'],
    exclusions: ['Flights to/from Kochi', 'Lunches & dinners except on the houseboat', 'Ayurvedic treatments', 'Personal expenses & tips'],
  },
  {
    slug: 'manali-himalaya',
    destinationSlug: 'himalaya',
    title: 'Manali & the High Himalaya',
    durationDays: 6,
    price: 21999,
    rating: 4.8,
    groupSize: 'Max 10 travellers',
    image: img('1573398643956-2b9e6ade3456', 1600),
    summary:
      'Six days in the Kullu valley — old Manali, the Atal Tunnel into Lahaul, and walks through deodar forests and riverside villages.',
    itinerary: [
      { day: 1, title: 'Arrive in Manali', details: 'Pickup from Bhuntar airport or Volvo point. Settle into a riverside cottage in Old Manali and meet the group over dinner.' },
      { day: 2, title: 'Old Manali & Hadimba', details: 'Walk the old town lanes, Hadimba Devi temple in its cedar forest, and the Manu temple. Afternoon free for café-hopping.' },
      { day: 3, title: 'Solang Valley', details: 'Ropeway ride and adventure activities in Solang (paragliding and zorbing optional). Evening bonfire by the Beas.' },
      { day: 4, title: 'Atal Tunnel & Sissu', details: 'Drive through the 9 km Atal Tunnel into Lahaul valley — Sissu waterfall, Chandra river and a very different, starker Himalaya.' },
      { day: 5, title: 'Naggar & village walk', details: 'Naggar Castle, the Roerich art gallery, and a guided walk through a traditional Himachali village with a home-cooked lunch.' },
      { day: 6, title: 'Departure', details: 'Breakfast and drop to Bhuntar airport / Volvo point. Trip ends.' },
    ],
    inclusions: ['5 nights in riverside cottages', 'Daily breakfast + 3 dinners', 'All transfers in private vehicle', 'Local guide for walks', 'Bonfire evening'],
    exclusions: ['Flights / Volvo tickets to Manali', 'Adventure activity charges', 'Rohtang Pass permit (if applicable)', 'Personal expenses & tips'],
  },
  {
    slug: 'royal-rajasthan',
    destinationSlug: 'rajasthan',
    title: 'Royal Rajasthan: Jaipur to Udaipur',
    durationDays: 7,
    price: 27999,
    rating: 4.9,
    groupSize: 'Max 12 travellers',
    image: img('1599661046289-e31897846e41', 1600),
    summary:
      'A week across three royal cities — Jaipur’s forts, Jodhpur’s blue lanes under Mehrangarh, and slow evenings on Udaipur’s lakes.',
    itinerary: [
      { day: 1, title: 'Arrive in Jaipur', details: 'Pickup and check-in at a heritage haveli. Evening at the Hawa Mahal and Johari Bazaar with a local guide.' },
      { day: 2, title: 'Amber Fort & city palace', details: 'Amber Fort early before the crowds, then Jantar Mantar and the City Palace. Evening free for shopping.' },
      { day: 3, title: 'Jaipur to Jodhpur', details: 'Drive to Jodhpur (5.5 hrs) with a stepwell stop en route. Sunset from the fort ramparts viewpoint.' },
      { day: 4, title: 'Mehrangarh & blue city', details: 'Mehrangarh Fort with audio guide, then a walk through the blue lanes of the old city and the clock-tower market.' },
      { day: 5, title: 'Jodhpur to Udaipur', details: 'Drive to Udaipur (5 hrs) via the Ranakpur Jain temples — some of the finest marble carving in India.' },
      { day: 6, title: 'Udaipur lakes & palace', details: 'City Palace, a boat ride on Lake Pichola at golden hour, and dinner at a lakeside rooftop.' },
      { day: 7, title: 'Departure', details: 'Breakfast and airport drop in Udaipur. Trip ends.' },
    ],
    inclusions: ['6 nights in heritage hotels', 'Daily breakfast', 'Private AC vehicle throughout', 'Licensed guides in each city', 'Lake Pichola boat ride'],
    exclusions: ['Flights to Jaipur / from Udaipur', 'Monument entry fees', 'Lunches & dinners', 'Personal expenses & tips'],
  },
  {
    slug: 'goa-coast',
    destinationSlug: 'goa',
    title: 'Goa Slow Coast',
    durationDays: 4,
    price: 14999,
    rating: 4.7,
    groupSize: 'Max 14 travellers',
    image: img('1614082242765-7c98ca0f3df3', 1600),
    summary:
      'Four days of the quieter Goa — Fontainhas’ painted lanes, a spice-farm lunch, and two evenings on Palolem’s crescent beach.',
    itinerary: [
      { day: 1, title: 'Arrive in Goa', details: 'Airport pickup and check-in at a boutique stay near Candolim. Sunset at the beach shack, group dinner.' },
      { day: 2, title: 'Fontainhas & Old Goa', details: 'Guided walk through the Latin Quarter, then the Basilica of Bom Jesus and Se Cathedral in Old Goa. Evening in Panjim’s cafés.' },
      { day: 3, title: 'Spice farm & Palolem', details: 'Drive south with a spice-farm tour and Goan lunch, then Palolem beach — kayak or sunset cruise (optional).' },
      { day: 4, title: 'Departure', details: 'Slow breakfast, one last swim, and airport drop. Trip ends.' },
    ],
    inclusions: ['3 nights boutique stay', 'Daily breakfast + spice-farm lunch', 'Airport transfers & sightseeing vehicle', 'Guided Fontainhas walk'],
    exclusions: ['Flights to/from Goa', 'Water sports & cruise charges', 'Other meals', 'Personal expenses & tips'],
  },
  {
    slug: 'bali-island',
    destinationSlug: 'bali',
    title: 'Bali Island Escape',
    durationDays: 5,
    price: 42999,
    rating: 4.9,
    groupSize: 'Max 12 travellers',
    image: img('1512100356356-de1b84283e18', 1600),
    summary:
      'Based in Ubud’s jungle calm, with day trips to rice terraces, cliff temples and the dramatic coast of Nusa Penida.',
    itinerary: [
      { day: 1, title: 'Arrive in Bali', details: 'Airport pickup and transfer to Ubud (1.5 hrs). Evening stroll through the art market and a welcome dinner.' },
      { day: 2, title: 'Ubud & rice terraces', details: 'Tegalalang rice terraces, Tirta Empul holy spring temple, and the Sacred Monkey Forest with a local guide.' },
      { day: 3, title: 'Uluwatu & kecak dance', details: 'Drive south to Uluwatu temple on its cliff edge, kecak fire dance at sunset, seafood dinner at Jimbaran beach.' },
      { day: 4, title: 'Nusa Penida day trip', details: 'Fast boat to Nusa Penida — Kelingking Beach viewpoint, Broken Beach and Angel’s Billabong. Return to Ubud by evening.' },
      { day: 5, title: 'Departure', details: 'Free morning for a spa session or café run, then airport drop. Trip ends.' },
    ],
    inclusions: ['4 nights in Ubud resort', 'Daily breakfast + welcome & seafood dinners', 'Private vehicle & English-speaking guide', 'Nusa Penida fast boat + island tour', 'All temple entry fees'],
    exclusions: ['International flights', 'Bali visa on arrival', 'Spa treatments', 'Personal expenses & tips'],
  },
  {
    slug: 'dubai-skyline',
    destinationSlug: 'dubai',
    title: 'Dubai Skyline & Desert',
    durationDays: 4,
    price: 38999,
    rating: 4.8,
    groupSize: 'Max 16 travellers',
    image: img('1518684079-3c830dcef090', 1600),
    summary:
      'Four days split between the future and the past — Burj Khalifa and the Marina, old Dubai’s creek and souks, and a night in the dunes.',
    itinerary: [
      { day: 1, title: 'Arrive in Dubai', details: 'Airport pickup and check-in near Deira. Evening dhow dinner cruise on Dubai Creek.' },
      { day: 2, title: 'Old & new Dubai', details: 'Al Fahidi historic district, abra ride across the creek, gold and spice souks — then Downtown for the Burj Khalifa at sunset and the fountain show.' },
      { day: 3, title: 'Desert safari', details: 'Free morning (optional Dubai Frame or Miracle Garden). Afternoon dune bashing, camel ride, and a BBQ dinner under the stars at a desert camp.' },
      { day: 4, title: 'Departure', details: 'Breakfast and airport drop. Trip ends.' },
    ],
    inclusions: ['3 nights 4-star hotel', 'Daily breakfast', 'Dhow cruise with dinner', 'Burj Khalifa 124th floor tickets', 'Desert safari with BBQ dinner'],
    exclusions: ['International flights', 'UAE tourist visa', 'Tourism Dirham fee at hotel', 'Personal expenses & tips'],
  },
  {
    slug: 'thailand-trio',
    destinationSlug: 'thailand',
    title: 'Thailand: Bangkok, Krabi & Islands',
    durationDays: 5,
    price: 34999,
    rating: 4.8,
    groupSize: 'Max 14 travellers',
    image: img('1528181304800-259b08848526', 1600),
    summary:
      'Temples and street food in Bangkok, then limestone cliffs and turquoise water around Krabi and the Phi Phi islands.',
    itinerary: [
      { day: 1, title: 'Arrive in Bangkok', details: 'Airport pickup and check-in near Sukhumvit. Evening street-food walk with a local guide.' },
      { day: 2, title: 'Bangkok temples', details: 'Grand Palace, Wat Pho’s reclining Buddha, and a longtail boat through the Thonburi canals. Evening free for markets.' },
      { day: 3, title: 'Fly to Krabi', details: 'Morning flight to Krabi (included), check in at Ao Nang. Afternoon at Railay Beach by longtail boat.' },
      { day: 4, title: 'Phi Phi island tour', details: 'Speedboat day trip — Maya Bay viewpoint, Pileh Lagoon, snorkelling stops and lunch on Phi Phi Don.' },
      { day: 5, title: 'Departure', details: 'Breakfast and transfer to Krabi airport for your flight home. Trip ends.' },
    ],
    inclusions: ['4 nights hotels (Bangkok + Ao Nang)', 'Daily breakfast', 'Bangkok–Krabi domestic flight', 'Phi Phi speedboat tour with lunch', 'Airport transfers'],
    exclusions: ['International flights', 'Thailand visa (if applicable)', 'National park fees on island tour', 'Personal expenses & tips'],
  },
];

export const testimonials = [
  {
    quote:
      'We booked the Kerala trip for our parents’ 40th anniversary. Safar handled everything — the houseboat crew even baked them a cake. They still talk about it every week.',
    name: 'Ananya Sharma',
    trip: 'Kerala Backwaters, December',
  },
  {
    quote:
      'I have done the Manali Volvo-and-hotel routine before. This was nothing like that — small group, a guide who actually knew the villages, zero tourist-trap stops.',
    name: 'Rohan Mehta',
    trip: 'Manali & the High Himalaya, June',
  },
  {
    quote:
      'First international trip with our six-year-old and I was nervous. The Bali plan had breathing room built in, and the team checked in every single day. Flawless.',
    name: 'Priya & Arjun Nair',
    trip: 'Bali Island Escape, September',
  },
];

export const formatINR = (n) => '₹' + n.toLocaleString('en-IN');

export const destinationBySlug = (slug) => destinations.find((d) => d.slug === slug);
export const packageBySlug = (slug) => packages.find((p) => p.slug === slug);
