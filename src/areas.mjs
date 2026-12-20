// Hand-written depth for the neighborhood pages people search most (Waikīkī, Ala Moana, North Shore).
// `top(ctx)` returns HTML placed above the restaurant grid. {r:slug} tokens link open restaurants
// (the build fails if one is missing or closed). Facts that can go stale carry a checked date or source.
// Checked 2026-12-20.

const byPrice = (ctx, list) => [1, 2, 3, 4].map((p) => [p, list.filter((r) => r.price === p)]).filter(([, l]) => l.length);
const tierName = { 1: 'Under $15 a person', 2: '$15–30 a person', 3: '$30–60 a person', 4: '$60 and up' };
const priceTiers = (ctx, list) => `<section class="sec" id="by-price"><h2>Waikīkī restaurants by budget</h2><div class="two-col">${byPrice(ctx, list).map(([p, l]) => `<div class="box"><h3>${ctx.price$(p)} · ${tierName[p]}</h3><p>${l.map((r) => `<a href="${r.url}">${ctx.esc(r.name)}</a>`).join(' · ')}</p></div>`).join('')}</div></section>`;

export const AREA_PAGES = {
  '/waikiki-restaurants/': {
    title: 'Waikīkī Restaurants: Where to Eat by Area & Budget',
    h1: 'Where to eat in Waikīkī',
    description: 'Where to eat in Waikīkī, block by block: beachfront dinners, cheap eats on Kūhiō, breakfast, rooftop views and late ramen. Checked Dec 2026.',
    intro: 'Waikīkī is under two miles end to end, so almost everything here is walkable from your hotel. Below: the quick picks, then the strip block by block, then every listing by budget.',
    top: (ctx, list) => `
<div class="tips"><h2>Quick answer</h2><ul>
<li><strong>Splurge dinner on the sand:</strong> {r:azure-royal-hawaiian} (2026 Hale ʻAina Gold, Best Seafood) or {r:la-mer-halekulani}. Book a week or more ahead for sunset.</li>
<li><strong>Breakfast:</strong> {r:liliha-bakery-waikiki-beach-walk} for pancakes and coco puffs, or {r:orchids-halekulani} for a view. More on our <a href="/breakfast-waikiki/">Waikīkī breakfast page</a>.</li>
<li><strong>Cheap and fast:</strong> {r:jalapenos-808-waikiki} in the Royal Hawaiian Center food court, {r:musubi-cafe-iyasume-waikiki} for musubi, {r:marugame-udon-waikiki} for udon (expect a line).</li>
<li><strong>Drinks with a view:</strong> {r:sky-waikiki} on the 19th floor (happy hour 4–6 pm daily) or {r:house-without-a-key} at sunset.</li>
<li><strong>Late:</strong> {r:rokc-hawaii} (ramen and cocktails to 11 pm) and {r:zigu} (izakaya, Silver for Best Late-Night Eats 2026).</li>
</ul></div>

<section class="sec prose" id="by-area"><h2>Waikīkī block by block</h2>
<h3>ʻEwa end: Halekulani, Beach Walk and Lewers Street</h3>
<p>The quieter west end, closest to the Hilton Hawaiian Village and Fort DeRussy beach. The Halekulani holds three of the island’s classic rooms: {r:orchids-halekulani} for breakfast and Sunday brunch, {r:la-mer-halekulani} for a formal French dinner, and {r:house-without-a-key} for sunset drinks with hula under the kiawe tree. On Beach Walk, {r:rokc-hawaii} is a small cocktail-and-ramen counter, and {r:liliha-bakery-waikiki-beach-walk} on Lewers Street brings the 1950-founded bakery’s griddle menu into Waikīkī.</p>
<h3>Central Kalākaua: Royal Hawaiian Center to the Moana</h3>
<p>The busiest stretch. {r:azure-royal-hawaiian} sits on the beach at the pink Royal Hawaiian hotel. Across the avenue, Royal Hawaiian Center has {r:tim-ho-wan-waikiki} (dim sum, 2026 Silver for Best Chinese), {r:tsurutontan-waikiki} for udon and the {r:jalapenos-808-waikiki} counter in the food court. {r:botanico-waikiki} in the Waikiki Shopping Plaza validates three hours of parking, and {r:sky-waikiki} is up on the 19th floor next door. {r:dukes-waikiki} at the Outrigger is the beach-bar classic.</p>
<h3>Kūhiō Avenue: one block inland</h3>
<p>Cheaper and less crowded than the beachfront. {r:hys-steak-house-waikiki} (2026 Gold for Best Steak) broils its steaks over kiawe wood, {r:mac-24-7-waikiki} at the Hilton Waikiki Beach is known for oversized pancakes, {r:thai-tacos-waikiki} is a taco truck at 2460 Kūhiō, and {r:zigu} is a short walk away on Seaside Avenue.</p>
<h3>Diamond Head end and Kapahulu</h3>
<p>Past the zoo, the hotels thin out and the dining gets more local. {r:tikis-grill-and-bar} overlooks Kūhiō Beach, {r:hau-tree} sits on the sand at the Kaimana Beach Hotel (2026 Gold for Best Outdoor Dining), and {r:michels-at-the-colony-surf}, a few doors along, is the long-running special-occasion room (2026 Bronze, Most Romantic). Walk ten minutes up Kapahulu Avenue for {r:ono-seafood} poke, {r:leonards-bakery} malasadas and plate lunch at {r:rainbow-drive-in-kapahulu}. See <a href="/neighborhoods/kapahulu/">Kapahulu restaurants</a>.</p>
</section>

<section class="sec prose" id="dinner"><h2>Dinner in Waikīkī</h2>
<p>For a sit-down dinner within walking distance of the hotels, book ahead from Thursday to Saturday and for any sunset table. Ocean-view rooms are on our <a href="/beach-dining-waikiki/">beach dining page</a>; for a big night out, look at {r:azure-royal-hawaiian}, {r:la-mer-halekulani}, {r:hys-steak-house-waikiki} or {r:wolfgangs-steakhouse-waikiki}. For a relaxed dinner at mid-range prices, try {r:monkeypod-kitchen-waikiki}, {r:earls-kitchen-bar-waikiki} (2026 Bronze for Best New Restaurant) or {r:roys-waikiki}.</p>
</section>

<section class="sec prose" id="faq"><h2>Waikīkī dining questions</h2>
<h3>Is there a rotating restaurant in Waikīkī?</h3>
<p>Not any more. Top of Waikiki, the revolving restaurant at the top of the Waikiki Business Plaza on Kalākaua Avenue, closed for good in 2020 after 55 years; it was Hawaiʻi’s last revolving restaurant (Honolulu Star-Advertiser, June 9, 2020). The rooftop deck at {r:sky-waikiki}, in the same building, is the closest thing to that view today.</p>
<h3>Do Waikīkī restaurants validate parking?</h3>
<p>Many hotel restaurants validate valet or self-parking, and {r:botanico-waikiki} validates three hours at the Waikiki Shopping Plaza (official site, Dec 2026). Street parking is scarce after 5 pm, so walk or ride if you can.</p>
<h3>Where can I eat cheaply in Waikīkī?</h3>
<p>Food courts and counters: Royal Hawaiian Center’s food court, musubi shops and udon counters. See <a href="/guides/eats-under-15/">eats under $15</a> and the budget list below.</p>
</section>
${priceTiers(ctx, list)}
<nav class="chips" aria-label="More Waikīkī guides"><a href="/breakfast-waikiki/">Breakfast in Waikīkī</a><a href="/beach-dining-waikiki/">Beach dining</a><a href="/best/mai-tais/">Mai tais &amp; sunset drinks</a><a href="/happy-hour-honolulu/">Happy hour</a><a href="/near-my-hotel/">Near my hotel</a><a href="/guides/near-royal-hawaiian-center/">Near Royal Hawaiian Center</a><a href="/guides/near-kapiolani-park/">Near Kapiʻolani Park</a></nav>
<h2 class="list-h">All Waikīkī restaurants in our guide</h2>`,
  },

  '/ala-moana-restaurants/': {
    title: 'Ala Moana Restaurants: In the Center & Nearby',
    h1: 'Ala Moana restaurants',
    description: 'Where to eat at Ala Moana Center and the blocks around it: ramen, dim sum, garlic shrimp, Korean BBQ and bakeries, plus 2026 closures. Checked Dec 2026.',
    intro: 'Ala Moana Center is the biggest open-air mall in Hawaiʻi and has more food than anywhere else in town. Parking in the center’s decks is free. Below: what is inside the center, what is a short walk away, and what closed this year.',
    top: (ctx, list) => `
<div class="tips"><h2>Quick answer</h2><ul>
<li><strong>Inside the center:</strong> Goma Tei for tan tan ramen (2026 Silver, Best Ramen), Tanaka Ramen &amp; Izakaya, Fumi’s Kahuku Shrimp in the Makai Food Court, and a Liliha Bakery counter.</li>
<li><strong>Sit-down Chinese:</strong> {r:jade-dynasty} for dim sum and Peking duck (2026 Gold for Best Dim Sum and Best Chinese).</li>
<li><strong>With a view:</strong> {r:signature-prime-steak-seafood}, high up in the Ala Moana Hotel next door.</li>
<li><strong>Closed in 2026:</strong> Mariposa and the Espresso Bar (Neiman Marcus closed in May) and Manichi Ramen. See the <a href="/closed/">closures list</a>.</li>
</ul></div>
<section class="sec prose" id="in-the-center"><h2>Inside Ala Moana Center</h2>
<p>The Makai Food Court is the fast option: Fumi’s Kahuku Shrimp moved here from Kahuku in spring 2025 (its official site gives Suite 1160B), so you can get North Shore-style garlic shrimp without the drive. Goma Tei serves its signature tan tan ramen and Tanaka Ramen &amp; Izakaya has a shop at #2054 (Sun–Fri 11 am–9 pm, Sat to 9:30 pm, official site). Liliha Bakery’s Ala Moana counter opens at 7 am (official site). {r:jade-dynasty} is the big sit-down room for dim sum.</p>
<h2>A short walk away</h2>
<p>Cross Kapiʻolani Boulevard to Keʻeaumoku Street for Korean barbecue and the Midtown Eats food hall at The Park on Keʻeaumoku (opened January 2026). On Piʻikoi Street, {r:totoya-hawaii-ala-moana} sells raw-fish rice bowls (walk-in only). Biryani King opened in the area in May 2026. Toward Kakaʻako, see <a href="/kakaako-restaurants/">Kakaʻako restaurants</a>; toward Waikīkī, it is about a 15-minute walk along Ala Moana Boulevard.</p>
</section>
<p class="small muted">Center hours and parking: Ala Moana Center’s own site. Restaurant hours change; check each page or the restaurant before you go. Checked December 20, 2026.</p>
<h2 class="list-h">Ala Moana restaurants in our guide</h2>`,
    nearby: { anchor: 'alamoana', radius: 1, title: 'Within a mile of Ala Moana Center' },
  },

  '/neighborhoods/north-shore/': {
    title: 'North Shore Oʻahu Restaurants: Haleʻiwa to Kahuku',
    h1: 'North Shore restaurants, Haleʻiwa to Kahuku',
    description: 'Where to eat on Oʻahu’s North Shore: Kahuku garlic shrimp trucks, Haleʻiwa town restaurants, shave ice and lunch near Sharks Cove. Checked Dec 2026.',
    intro: 'The North Shore is about an hour’s drive from Waikīkī without traffic. Food clusters in three places: Haleʻiwa town, the Pūpūkea stretch by Sharks Cove and Sunset Beach, and Kahuku’s shrimp farms and trucks.',
    top: (ctx, list) => `
<div class="tips"><h2>Quick answer</h2><ul>
<li><strong>Garlic shrimp:</strong> {r:giovannis-shrimp-truck} in Kahuku (daily 10:30 am–6:30 pm) or its Haleʻiwa truck (to 5 pm), checked on the official site in December 2026.</li>
<li><strong>Sit-down dinner:</strong> {r:haleiwa-joes-haleiwa} by the Haleʻiwa harbor bridge.</li>
<li><strong>Beach-day lunch:</strong> {r:pupukea-grill} near Sharks Cove (closed Mondays).</li>
<li><strong>Something sweet:</strong> shave ice at {r:matsumoto-shave-ice} and chocolate haupia pie at {r:teds-bakery}.</li>
<li><strong>Closed:</strong> Uncle Bo’s Haleʻiwa (late 2026) and Coffee Gallery (January 2026). See <a href="/closed/">closures</a>.</li>
</ul></div>
<section class="sec prose" id="by-area"><h2>Haleʻiwa town</h2>
<p>Haleʻiwa is the North Shore’s main street and the easiest place to park and walk. {r:haleiwa-joes-haleiwa} is the dinner-with-a-view choice beside the harbor, {r:konos-haleiwa} does kālua pork breakfast burritos, and {r:matsumoto-shave-ice} has the famous shave ice line (try it with ice cream and azuki beans). Da Seafood Cartel, the 2026 Hale ʻAina Gold winner for Best Mexican, has a Haleʻiwa location at 66-526 Kamehameha Highway (official site). Giovanni’s runs a second truck at 66-472 Kamehameha Highway.</p>
<h2>Pūpūkea and Sunset Beach</h2>
<p>The surf stretch between Waimea Bay and Sunset Beach has few sit-down options, so most people eat from trucks. {r:pupukea-grill} (Tue–Sun 11 am–5 pm) is by the Sharks Cove snorkel area. {r:teds-bakery} near Sunset Beach is the stop for pie and plate lunch.</p>
<h2>Kahuku</h2>
<p>Kahuku is where the shrimp-truck trend started, near the aquaculture farms. The original {r:giovannis-shrimp-truck} is here, and {r:kahuku-farms-cafe} serves fruit smoothies and grilled banana bread at the farm.</p>
<h2>Good to know</h2>
<ul><li>Winter surf (November to March) brings heavy weekend traffic through Haleʻiwa; leave Waikīkī early.</li><li>Many trucks post hours only on Instagram and close early on slow days.</li><li>See also <a href="/best/garlic-shrimp/">best garlic shrimp</a> and <a href="/best-food-trucks/">Oʻahu food trucks</a>.</li></ul>
</section>
<h2 class="list-h">North Shore restaurants in our guide</h2>`,
  },
};
