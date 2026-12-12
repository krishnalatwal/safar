/**
 * Travel Stories (Phase 3 blog). Seeded editorial content written in the
 * Safar voice; each story links to the related package. Body is a list of
 * blocks: { h } heading, { p } paragraph, { quote } pull-quote.
 */

const img = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const stories = [
  {
    slug: 'kerala-backwaters-guide',
    title: 'The slow lane: a first-timer’s guide to the Kerala backwaters',
    excerpt:
      'Houseboats, village canals and the best breakfast in India. Everything we tell our travellers before their first night on the water in Alleppey.',
    category: 'Guides',
    author: 'Rohan Pillai',
    authorRole: 'South India lead',
    date: '2026-11-18',
    readMinutes: 6,
    image: img('1602216056096-3b40cc0c9944'),
    relatedPackage: 'kerala-backwaters',
    body: [
      { p: 'There is a moment, about twenty minutes after your houseboat pushes off from the Alleppey jetty, when the engine note drops, the canal narrows, and the whole of Kerala seems to exhale. Coconut palms lean over black, mirror-still water. A kingfisher stitches the bank together. Someone on a passing canoe is carrying a bicycle, a goat and what appears to be an entire wedding’s worth of bananas. This is the backwaters working as they have for centuries — and it is why we never rush this part of the trip.' },
      { h: 'Houseboat or village stay?' },
      { p: 'First-timers always ask. Our honest answer: one night on a private houseboat, because waking up on the water with mist over the paddy fields is a memory you will keep for decades. But the canals around Kainakary and Champakulam — where our boats moor for the night — are where the real life is. Walk the bund paths at dusk, when the toddy shops open and the church bells and temple drums answer each other across the water.' },
      { p: 'A word on boats: the big kettuvallam houseboats look romantic in photos, but the smaller one- and two-bedroom boats get into the narrower canals where the villages actually are. We book private boats only — no sharing with strangers, no fixed menu. Tell the crew you like your food spicy (or not) and they will cook like family.' },
      { quote: 'In Kerala, lunch is not a meal. It is an event that happens to involve rice.' },
      { h: 'What you will eat' },
      { p: 'Karimeen pollichathu — pearl spot fish wrapped in banana leaf — is the dish people write home about, but the quiet star is the humble breakfast: appam with vegetable stew, or puttu with kadala curry, eaten on deck while the canal slides past. On shore, look for thattukada stalls serving kappa (tapioca) with fish curry. If a place has no signboard and a queue of auto drivers, you have found the right one.' },
      { h: 'When to come' },
      { p: 'October to March is the classic window: dry, green after the monsoon, and cool enough to sit on deck all afternoon. December and January book out early — houseboats especially. The monsoon months (June to August) are dramatic and half the price, but the boats do not cruise in heavy rain, so we only run the backwaters then as part of a longer, flexible plan.' },
      { h: 'Three mistakes to avoid' },
      { p: 'One: doing Alleppey as a day trip from Kochi. You will spend four hours in a car to see the widest, busiest canal at its worst. Two: packing a suitcase you cannot lift — boat gangplanks are narrow, and you will be glad of a soft bag. Three: filling every hour. The backwaters reward the traveller who brings a book, a camera, and absolutely no agenda for the afternoon.' },
      { p: 'Our Kerala journey pairs the houseboat night with Fort Kochi’s colonial lanes and two days in Munnar’s tea gardens — the hills after the water make both feel sharper. If you have five days and want to understand why they call it God’s own country, that is the route.' },
    ],
  },
  {
    slug: 'manali-in-winter',
    title: 'Manali in winter: snow, silence and the Atal Tunnel',
    excerpt:
      'The crowds go home, the Beas runs turquoise, and the Atal Tunnel opens a second Himalaya. Why our guides secretly prefer Manali between December and February.',
    category: 'Guides',
    author: 'Tenzin Angmo',
    authorRole: 'Himalaya trip leader',
    date: '2026-12-02',
    readMinutes: 5,
    image: img('1626621341517-bbf3d9990a23'),
    relatedPackage: 'manali-himalaya',
    body: [
      { p: 'Ask anyone in Manali when the town is at its best and, after checking you are not about to tell a busload of people, they will say winter. The Mall Road empties. Woodsmoke hangs over Old Manali at dusk. The deodar forest around the Hadimba temple holds its snow in perfect, hushed layers, and the Beas — brown and furious in summer — runs clear and green between banks of ice.' },
      { h: 'The tunnel changed everything' },
      { p: 'The Atal Tunnel, nine kilometres under the Rohtang Pass, means Lahaul valley is now a day trip instead of an expedition. You leave Manali’s pine forests, spend twelve minutes in the dark, and emerge into a different world: a high, stark desert of brown mountains and frozen waterfalls, prayer flags snapping over Sissu village, the Chandra river locked in blue ice. Our travellers consistently call it the single most dramatic drive of their lives — and it did not exist as a winter option before 2020.' },
      { quote: 'In summer Manali shows you its face. In winter it shows you its bones.' },
      { h: 'What winter actually feels like' },
      { p: 'Days are bright and cold — think 5 to 12 degrees in the sun, dropping below zero at night. Snow falls a few times a month in town, more often in Solang and above. Roads occasionally close for a morning while the BRO clears them; we build slack into every winter departure and reshuffle days rather than cancel them. Pack for a Delhi January, then add one serious layer: thermals, a proper down jacket, waterproof shoes with grip, and gloves you can use a phone with.' },
      { h: 'The quiet joys' },
      { p: 'Winter Manali is a town of small pleasures. Siddu — steamed Himachali bread stuffed with walnut paste — at a dhaba near the bus stand. Trout at a riverside café with the windows fogged. A bonfire by the Beas with the group, stars like salt overhead. And the walks: the forest path to Jogini waterfall, half-frozen and thundering; the old lanes of Naggar with the castle empty but for you and the caretaker’s cat.' },
      { p: 'One honest warning: if your heart is set on Rohtang Pass itself, winter is not your season — it sleeps under metres of snow until late spring. What you get instead is the valley the pass used to guard, without a single traffic jam. We know which trade we would make.' },
      { p: 'Our six-day Himalaya journey runs through winter with heated cottages, a Lahaul day via the tunnel, and village walks led by guides who grew up in the Kullu valley. Bring layers; we will bring the chai.' },
    ],
  },
  {
    slug: 'rajasthan-seven-days',
    title: 'Rajasthan in seven days without rushing',
    excerpt:
      'Jaipur, Jodhpur, Udaipur — three royal cities, two long drives, and the pacing secrets that stop a week in Rajasthan feeling like a checklist.',
    category: 'Itineraries',
    author: 'Arjun Malhotra',
    authorRole: 'Founder & route designer',
    date: '2026-10-27',
    readMinutes: 7,
    image: img('1477587458883-47145ed94245'),
    relatedPackage: 'royal-rajasthan',
    body: [
      { p: 'Rajasthan is where good itineraries go to die. The state is the size of Germany, every city has a fort that deserves half a day, and the temptation is to add “just one more stop” until the trip becomes a slideshow seen through a car window. Seven days, three cities, done slowly — here is how we pace it, and why.' },
      { h: 'Jaipur: start early, finish in the bazaars' },
      { p: 'The single best decision in Jaipur is arriving at Amber Fort when the gates open. By nine the courtyard is a festival; at eight it is yours, with the mist still on Maota Lake and the parakeets loud in the ramparts. Give the City Palace and Jantar Mantar the late morning, then surrender the afternoon to the old city — Johari Bazaar for jewellery, Bapu Bazaar for textiles, and a lassi at Lassiwala that will recalibrate your standards forever.' },
      { h: 'The drive is part of the trip' },
      { p: 'Jaipur to Jodhpur is five and a half hours, and Jodhpur to Udaipur five. Amateurs apologise for these drives; we plan around them. A stepwell stop where the geometry drops forty feet into cool shadow. A highway dhaba where the dal baati churma is better than any hotel’s. And on the Udaipur leg, the Ranakpur Jain temples — 1,444 marble pillars, no two alike — which travellers routinely name the surprise highlight of the whole week.' },
      { quote: 'In Rajasthan, the road between the palaces is not dead time. It is where the state actually lives.' },
      { h: 'Jodhpur: one fort, done properly' },
      { p: 'Mehrangarh is, for our money, the finest fort in India — and it rewards slowness. Take the audio guide, climb to the ramparts where the cannonballs from a Jaipur attack are still embedded, then walk down into the blue lanes of the old city as the light turns. The clock-tower market at dusk, with the fort floodlit above it, is the photograph you will frame.' },
      { h: 'Udaipur: end on the water' },
      { p: 'Every good Rajasthan week should end in Udaipur, because after forts and bazaars your nervous system needs a lake. The City Palace in the morning, a boat on Lake Pichola at golden hour when the Lake Palace turns the colour of honey, and dinner on a rooftop with the ghats lit below. It is the softest landing in Indian travel.' },
      { h: 'What we deliberately leave out' },
      { p: 'Jaisalmer, Pushkar, Bikaner, Ranthambore — all wonderful, none of them in this week. Adding any one of them costs you a full day somewhere else and turns two relaxed evenings into two late arrivals. If you have ten days, we will happily build you the longer arc. With seven, depth beats breadth every time.' },
    ],
  },
  {
    slug: 'bali-on-a-budget',
    title: 'Bali on a budget: what things actually cost',
    excerpt:
      'The island of temples can be a ₹3,000-a-day trip or a ₹30,000 one. A clear-eyed breakdown of where money goes in Bali — and where it should not.',
    category: 'Tips',
    author: 'Sara Thomas',
    authorRole: 'Head of operations',
    date: '2026-11-05',
    readMinutes: 6,
    image: img('1537996194471-e657df975ab4'),
    relatedPackage: 'bali-island',
    body: [
      { p: 'Bali has a split personality. One Bali charges ₹800 for a smoothie bowl in Canggu; the other serves nasi campur — rice, vegetables, sambal, a little chicken — for ₹120 at a warung where the owner’s grandmother is doing the cooking. Both are real. Which Bali you get depends almost entirely on where you base yourself and who is doing your booking.' },
      { h: 'Where the money goes' },
      { p: 'For a five-day trip, the honest breakdown looks like this: a good Ubud resort with a pool and breakfast runs ₹3,500–5,000 a night for two. A private driver for a full day — the single best value on the island — is around ₹2,800. Temple entries are small (₹150–300 each). The Nusa Penida fast boat plus island tour is the one big-ticket day, roughly ₹4,500 a person, and worth every rupee. Food, if you mix warungs with the occasional nice dinner, lands near ₹1,200 a day.' },
      { quote: 'In Bali, money buys you privacy and timing — not better temples. The temples are the same for everyone.' },
      { h: 'Base in Ubud, not the beach strip' },
      { p: 'This is our firmest advice. Kuta and Seminyak are where Bali’s prices and traffic peak. Ubud — jungle, rice terraces, the island’s cultural heart — is cheaper, calmer, and central enough to day-trip to Uluwatu’s cliffs or the east-coast temples. You can always spend a beach day in the south; you do not need to sleep there.' },
      { h: 'The traps' },
      { p: 'Three to watch. First, “free” temple sarongs that are not free — carry small notes and agree prices before photos. Second, money changers with rates too good to be true; use banks and ATMs. Third, booking activities through hotel desks at double the street price. A good local guide — the kind we travel with — quietly removes all three traps from your trip, which is most of what you are paying us for.' },
      { h: 'What to splurge on' },
      { p: 'A spa afternoon in Ubud (₹1,500 for ninety minutes that would cost ₹6,000 in Mumbai). The kecak fire dance at Uluwatu at sunset. One seafood dinner on Jimbaran beach with your feet in the sand. And the early boat to Nusa Penida, before the day-trip crowds reach Kelingking Beach — timing, again, is the real luxury.' },
      { p: 'Our five-day Bali escape bundles the resort, driver, guide, Penida day and temple fees into one price with no on-trip surprises — which, after the flights, is usually cheaper than assembling the same trip yourself. Either way, go. Just go to the right Bali.' },
    ],
  },
  {
    slug: 'packing-for-the-himalayas',
    title: 'Packing for the Himalayas: the 7 kg list our guides swear by',
    excerpt:
      'One soft bag, three layers, zero regrets. Tenzin’s field-tested packing list for a week in the mountains — and the five things to leave at home.',
    category: 'Tips',
    author: 'Tenzin Angmo',
    authorRole: 'Himalaya trip leader',
    date: '2026-09-14',
    readMinutes: 4,
    image: img('1506905925346-21bda4d32df4'),
    relatedPackage: 'manali-himalaya',
    body: [
      { p: 'Every season I watch the same scene at the Manali bus stand: a traveller wrestling a 28-inch hard suitcase over gravel, while my group walks past with one soft duffel each. The mountains punish overpacking in small ways all week — stairs, jeep transfers, narrow cottage doors. Seven kilograms is not minimalism for its own sake. It is freedom.' },
      { h: 'The three-layer rule' },
      { p: 'Everything you wear should be one of three layers. Base: two merino or synthetic tees and one thermal set (never cotton — it stays wet and cold). Mid: one fleece or light insulated jacket. Shell: one proper waterproof jacket, and in winter a down jacket over everything. That is genuinely it. Add two pairs of trekking trousers, four pairs of socks, and underwear for the week — every cottage we use can wash and dry clothes overnight.' },
      { quote: 'Nobody has ever finished a Himalayan trip wishing they had packed more. The reverse happens every single week.' },
      { h: 'Feet first' },
      { p: 'If you spend money anywhere, spend it on shoes: waterproof, ankle-supporting, already broken in. New boots on day one is how blisters happen. Bring one pair of light sandals or camp shoes for evenings, and in winter, gaiters if you plan to walk in snow. Everything else is negotiable; feet are not.' },
      { h: 'The small things that matter' },
      { p: 'A headtorch (power cuts are part of mountain charm). A 1-litre bottle you actually like drinking from — altitude rewards hydration. Lip balm and sunscreen; the Himalayan sun at 2,500 metres is not the sun you know. A small dry bag for documents and electronics. And a power bank, because the best viewpoints never have plug points.' },
      { h: 'Leave these at home' },
      { p: 'Jeans — heavy, cold when wet, slow to dry. A hair dryer — every stay has one or does not need one. Full-size toiletries. “Just in case” outfits for dinners that will happen in the same fleece as everything else. And a hard suitcase. A 40-litre duffel or backpack swallows the whole list above with room for the shawl you will inevitably buy in the Manali market.' },
      { p: 'Pack light, and the mountains do the rest. Our Himalaya departures send this list again before you travel — and yes, we will gently tease the suitcase. It is tradition now.' },
    ],
  },
  {
    slug: 'goa-beyond-the-beach',
    title: 'Goa beyond the beach: Fontainhas, spice farms and the quiet south',
    excerpt:
      'Painted Portuguese lanes, a lunch cooked over wood fire, and a crescent beach where the shacks learn your name. The Goa we actually take people to.',
    category: 'Guides',
    author: 'Rohan Pillai',
    authorRole: 'South India lead',
    date: '2026-08-30',
    readMinutes: 5,
    image: img('1512343879784-a960bf40e7f2'),
    relatedPackage: 'goa-coast',
    body: [
      { p: 'Somewhere between the third beach shack and the second water-sports tout, a lot of visitors conclude that Goa is “done”. They have seen the strip. They have not seen Goa. The state is small, but it contains at least three different worlds — and the two best ones have almost nothing to do with the party beaches.' },
      { h: 'Fontainhas: a Portuguese quarter that never left' },
      { p: 'In Panjim, the old Latin Quarter of Fontainhas still runs on susegad time. Ochre and indigo houses with shell windows, a bakery that has made poee bread since before Independence, art galleries in family homes, and the little Chapel of St Sebastian at the end of a lane too narrow for cars. Go early, walk slowly, stop for coffee at a café where the owner will tell you which houses are 200 years old. It is the most beautiful hour in Goa, and it costs nothing.' },
      { h: 'The hinterland: spice farms and river country' },
      { p: 'An hour inland, Goa turns green and quiet. At the spice farms near Ponda you walk under pepper vines and vanilla orchids, learn why Goan food tastes like nowhere else in India, and sit down to a lunch — fish curry rice, sol kadhi, bebinca for dessert — cooked the slow way. Pair it with the great churches of Old Goa in the morning and you understand the state’s layers: Hindu, Portuguese, and something entirely its own.' },
      { quote: 'Goa’s secret is not a beach. It is that the beach is only the beginning.' },
      { h: 'The quiet south' },
      { p: 'Palolem’s crescent is famous now, but it has kept its soul: fishing boats drawn up on the sand, kayaks for rent by the hour, dolphins in the bay most mornings, and shacks where day two they remember your order. Go in November or February, swim before breakfast, and take the sunset boat around the headland to Butterfly Beach. This is the Goa people mean when they say they never want to leave.' },
      { h: 'How we do it in four days' },
      { p: 'One evening settling in near Candolim, a day for Fontainhas and Old Goa, a day driving south through the spice country to Palolem, and a slow last morning. No 6 am alarms, no checklist of twelve beaches. Just the Goa that Goans keep for themselves — which, it turns out, they are happy to share if you arrive curious.' },
    ],
  },
];

export const storyBySlug = (slug) => stories.find((s) => s.slug === slug);

export function formatStoryDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
