// Answer-first "Top picks" blocks for list pages that people reach from "best X in Honolulu" searches.
// Hand-written per page. Every pick was checked on Dec 20, 2026 against an official source (the
// restaurant's own site or booking page) or a dated 2026 article, and against Honolulu Magazine's
// running 2026 closure list. Do not add a pick without a source; do not copy menu or review text.
// `slug` links our own page (must be an open restaurant in data/restaurants.json). `url` is the official site.
// Sponsored listings are never editorial picks (they still show, labeled, in the list below the picks).

export const CHECKED = '2026-12-20';

const HALE = { label: 'Honolulu Magazine, 2026 Hale ʻAina Awards (reader vote, announced June 9, 2026)', url: 'https://www.honolulumagazine.com/hale-aina-award-winners-the-best-restaurants-in-hawaii/' };
const CLOSED_LIST = { label: 'Honolulu Magazine running list of 2026 Oʻahu closures', url: 'https://www.honolulumagazine.com/oahu-restaurants-closed-this-year-2026/' };

export const PICKS = {
  '/best-tacos/': {
    title: 'Best Tacos in Honolulu: Taquerias & Taco Counters',
    h1: 'Best tacos in Honolulu',
    description: 'Where to get tacos in Honolulu: the 2026 Hale ʻAina Mexican winner, birria tacos near Waikīkī and North Shore fish tacos. Hours checked Dec 2026.',
    checked: '2026-12-31',
    checkedNote: 'Tlacuaches808 and the award results were last checked December 20, 2026; we could not confirm Tlacuaches808’s prices or hours.',
    glance: true,
    intro: 'Short answer: in Waikīkī, go to Tlacuaches808 or Jalapeños 808 for birria tacos with consomé. For fish and shrimp tacos, drive to Da Seafood Cartel in ʻAiea or Haleʻiwa, the 2026 Hale ʻAina Gold winner for Best Mexican. Downtown on a weekday, it is Lahaina Tacos. We chose these from awards, official menus and location, not from our own tastings.',
    picks: [
      { name: 'Da Seafood Cartel', best: 'Fish and shrimp tacos; 2026 award winner', near: 'ʻAiea and Haleʻiwa', cost: 'Most tacos $10.95–11.95', menu: 'https://daseafoodcartel.com/aiea-da-seafood-cartel-food-menu', price: '$$', area: 'ʻAiea and Haleʻiwa', where: '98-380 Kamehameha Hwy, ʻAiea · 66-526 Kamehameha Hwy, Haleʻiwa', why: 'Readers voted it Gold for Best Mexican in the 2026 Hale ʻAina Awards, and a Best Seafood finalist.', order: 'Beer-battered fish or shrimp tacos, the Taco Cabo (grilled beef and shrimp), or the smoked marlin Taco Chando. The ʻAiea menu adds 3% to card payments.', hours: 'Daily 11 am–7 pm (official site).', url: 'https://daseafoodcartel.com/' },
      { name: 'Tlacuaches808', best: 'Birria tacos near the Hilton Hawaiian Village', near: 'Waikīkī, ʻEwa end', cost: 'Prices not confirmed', area: 'Eaton Square, ʻEwa end of Waikīkī', where: 'Eaton Square, Hobron Lane', why: 'Small street-style taqueria a short walk from the Hilton Hawaiian Village end of Waikīkī, built around birria.', order: 'Birria tacos with a cup of consomé for dipping, flautas, or the four-filling taco sampler if you can’t decide.', url: 'https://www.tlacuaches808.com/' },
      { name: 'Jalapeños 808', best: 'Quesabirria in central Waikīkī', near: 'Waikīkī and Liliha', cost: '$5.75–7.50 a taco', menu: 'https://jalapenos808.com/menu/', slug: 'jalapenos-808-waikiki', area: 'Waikīkī and Liliha', where: 'Royal Hawaiian Center food court, 2201 Kalākaua Ave · Liliha food court, 414 N School St', why: 'Counter service in a central Waikīkī food court; the site promises handmade tortillas.', order: 'Three quesabirrias with consomé ($21.75), a single birria taco ($7.25), or the Tuesday taco special.', price: '$', hours: '11 am–9 pm (official site).', url: 'https://jalapenos808.com/' },
      { name: 'Lahaina Tacos', best: 'Weekday lunch downtown', near: 'Downtown Honolulu', cost: 'Taco prices not confirmed', area: 'Downtown Honolulu', where: 'Pioneer Plaza food court, 900 Fort Street Mall, #190', why: 'The Haro family, from Lahaina on Maui, cooks family recipes at this takeout lunch counter.', order: 'Tacos on a Tuesday: buy three and rice and beans are free. Chile relleno with beans and rice is $15.25.', hours: 'Mon–Fri 10:30 am–2 pm (official site). Closed weekends.', url: 'https://lahainatacos.com/' },
      { name: 'Pupukea Grill', best: 'Vegan tacos on a North Shore beach day', near: 'Pūpūkea, North Shore', cost: '$$ ($15–30)', slug: 'pupukea-grill', area: 'Pūpūkea, North Shore', where: '59-680 Kamehameha Hwy', why: 'Food-truck stop on the Pūpūkea stretch of Kamehameha Highway; an easy beach-day lunch.', order: 'Cauliflower walnut tacos, or a spicy tuna poke bowl.', price: '$$', hours: 'Tue–Sun 11 am–5 pm, closed Monday (official site).', url: 'https://pupukeagrill.com/' },
    ],
    alsoVoted: 'La Birria and Aloha Amigo tied for Silver in Best Mexican in 2026, and Los Chaparros was a finalist. We could not confirm their current hours from an official page in December 2026, so they are not in the picks yet.',
    sources: [HALE, CLOSED_LIST],
  },

  '/brunch-honolulu/': {
    title: 'Best Brunch in Honolulu: Award Winners & Weekend Tips',
    h1: 'Best brunch in Honolulu',
    description: 'Honolulu’s best brunch: Café Kaila (2026 Hale ʻAina Gold), Koko Head Cafe, Mud Hen Water, Hau Tree on the beach and Orchids’ Sunday buffet. Dec 2026.',
    checked: '2026-12-31',
    checkedNote: 'Award results were last checked December 20, 2026.',
    glance: true,
    intro: 'Short answer: Café Kaila is the 2026 reader-voted winner for Best Brunch, with most plates $12–22. For brunch on the beach, book Hau Tree. For a splurge, Orchids’ Sunday buffet is $125 per adult. Koko Head Cafe serves brunch every day, and Mud Hen Water on weekends only. We chose these from awards, official menus and hours, not from our own visits.',
    picks: [
      { name: 'Café Kaila', best: 'Pancakes and benedicts; 2026 winner', near: 'Kapahulu–Kaimukī', cost: 'Most plates $12–22', menu: 'https://cafe-kaila-hawaii.com/', slug: 'cafe-kaila', area: 'Kapahulu–Kaimukī (Market City)', where: '2919 Kapiʻolani Blvd', why: 'Gold for both Best Breakfast and Best Brunch in the 2026 Hale ʻAina Awards, plus Silver for service.', order: 'Buttermilk pancakes ($12), a benedict ($14.50–18) or cinnamon French toast ($13), all from the posted menu.', price: '$$', hours: 'Mon–Fri 7 am–6 pm, Sat–Sun 7 am–3 pm (official site). Breakfast is served all day.', url: 'https://cafe-kaila-hawaii.com/' },
      { name: 'Koko Head Cafe', best: 'Island-style brunch on a weekday', near: 'Kaimukī', cost: '$$ ($15–30)', slug: 'koko-head-cafe', area: 'Kaimukī', where: '1120 12th Ave', why: 'Chef Lee Anne Wong’s island-style brunch house, open every morning for brunch.', order: 'Cornflake French toast, the Koko moco, or ricotta pancakes.', price: '$$', hours: 'Mon–Fri 8 am–1 pm, Sat–Sun 8 am–2 pm (official site).', url: 'https://www.kokoheadcafe.com/' },
      { name: 'Mud Hen Water', best: 'Weekend-only brunch', near: 'Kaimukī', cost: '$$$ ($30–60)', slug: 'mud-hen-water', area: 'Kaimukī', where: '3452 Waiʻalae Ave', why: 'Kaimukī dinner restaurant that also opens for weekend brunch.', order: 'The beet poke is the dish it is best known for. See the current brunch menu on its site.', price: '$$$', hours: 'Brunch Sat–Sun 9:30 am–2 pm; closed Monday (official site).', url: 'https://mudhenwater.com/' },
      { name: 'Hau Tree', best: 'Brunch on the beach, any day', near: 'Diamond Head end of Waikīkī', cost: 'Benedicts $26–37', menu: 'https://www.kaimana.com/dine/hau-tree/', slug: 'hau-tree', area: 'Kaimana Beach, Diamond Head end of Waikīkī', where: 'Kaimana Beach Hotel, 2863 Kalākaua Ave', why: 'Gold for Best Outdoor Dining and Bronze for Best Hotel Brunch in 2026; tables sit on the sand line under the hau tree.', order: 'Eggs benedict ($28), loco moco ($31) or calamansi ricotta pancakes ($24). Reserve online and ask for a table near the water.', price: '$$$', hours: 'Brunch Mon–Fri 8 am–1 pm, Sat–Sun 7:30 am–1:30 pm (hotel site).', url: 'https://www.kaimana.com/dine/hau-tree/' },
      { name: 'Orchids at Halekulani', best: 'Sunday buffet splurge', near: 'Waikīkī', cost: '$125 adult, $67 child 5–10', menu: 'https://www.halekulani.com/menus/sunday-brunch-menu/', slug: 'orchids-halekulani', area: 'Waikīkī', where: 'Halekulani, 2199 Kalia Rd', why: 'Silver for Best Hotel Brunch and Best Buffet in 2026; the classic Sunday brunch with a Diamond Head view.', order: 'The buffet has carving, omelet, sushi and raw-bar stations. Tax and a 20% gratuity are added to the $125 adult price.', price: '$$$$', hours: 'Sunday 9 am, last seating 2 pm (official site). A card is required to reserve, and there is a dress code.', url: 'https://www.halekulani.com/dining/orchids/' },
    ],
    alsoVoted: 'Tangö Contemporary Café (Silver, Best Brunch), Over Easy in Kailua (Bronze) and Egghead Café (finalist) also placed in 2026. Plumeria Beach House at The Kāhala won Best Hotel Brunch. We could not confirm their brunch hours from an official page in December 2026.',
    sources: [HALE, CLOSED_LIST],
  },

  '/cuisine/seafood/': {
    title: 'Best Seafood in Honolulu: From Azure to Pier 38',
    h1: 'Best seafood in Honolulu',
    description: 'Best seafood in Honolulu: Azure (2026 Hale ʻAina Gold), Nico’s Pier 38, 53 By The Sea, poke counters and shrimp trucks, with hours checked Dec 2026.',
    intro: 'Short answer: for a special dinner, Azure on Waikīkī Beach (2026 Gold, Best Seafood); for fresh fish at local prices, Nico’s Pier 38 at the fish auction pier; for poke to go, Fresh Catch.',
    picks: [
      { name: 'Azure', slug: 'azure-royal-hawaiian', area: 'Waikīkī', where: 'The Royal Hawaiian, 2259 Kalākaua Ave', why: 'Gold for Best Seafood in the 2026 Hale ʻAina Awards; beachfront room at the Pink Palace.', order: 'The three-, four- or five-course menu; there is also a keiki menu.', price: '$$$$', hours: 'Wed–Sun 5:30–9:30 pm, last seating 8:30 pm. Valet validated (official site).', url: 'https://www.azurewaikiki.com/' },
      { name: 'Nico’s Pier 38', slug: 'nicos-pier-38', area: 'Honolulu Harbor (Pier 38)', where: '1129 N Nimitz Hwy', why: 'Silver for Best Seafood in 2026; sits beside the Honolulu fish auction, with a fish market next door.', order: 'Furikake pan-seared ahi, or poke from the market counter.', price: '$$', hours: 'Restaurant 6:30 am–9 pm; fish market 6:30 am–5 pm (official site).', url: 'https://nicospier38.com/' },
      { name: '53 By The Sea', slug: '53-by-the-sea', area: 'Kakaʻako waterfront', where: '53 Ahui St', why: 'Bronze for Best Seafood and Gold for Most Romantic in 2026; Waikīkī and Diamond Head views across the water.', order: 'The chef’s tasting menu, or dinner à la carte; a brunch menu was added this year.', price: '$$$$', hours: 'Christmas Eve, Christmas and New Year’s Eve prix fixe menus are bookable (official site).', url: 'https://www.53bythesea.com/' },
      { name: 'Fresh Catch', slug: 'fresh-catch-kaimuki', area: 'Kapahulu and Kāneʻohe', where: '1113 Kapahulu Ave · 45-1002 Kamehameha Hwy, Kāneʻohe', why: 'Poke and seafood counter for a cheap, very fresh lunch.', order: 'Ahi poke bowl, smoked marlin, furikake salmon.', price: '$', hours: 'Kapahulu Tue–Sat 10 am–6 pm, Sun 10 am–5 pm, closed Monday (official site).', url: 'https://freshcatchhawaii.com/' },
      { name: 'Giovanni’s Shrimp Truck', slug: 'giovannis-shrimp-truck', area: 'Kahuku, Haleʻiwa and Kakaʻako', where: '56-505 Kamehameha Hwy, Kahuku (original truck)', why: 'The garlic shrimp plate that started the North Shore shrimp-truck run.', order: 'Shrimp scampi (garlic), or hot & spicy. Plates were $18.50 on the menu in December 2026.', price: '$$', hours: 'Kahuku daily 10:30 am–6:30 pm (official site).', url: 'https://www.giovannisshrimptruck.com/' },
      { name: 'Da Seafood Cartel', area: 'ʻAiea and Haleʻiwa', where: '98-380 Kamehameha Hwy, ʻAiea', why: 'Best Seafood finalist and Best Mexican Gold in 2026: Mexican-style seafood.', order: 'Anything from the seafood side of the menu.', hours: 'Daily 11 am–7 pm (official site).', url: 'https://daseafoodcartel.com/' },
    ],
    sources: [HALE, CLOSED_LIST],
  },

  '/best-food-trucks/': {
    title: 'Best Food Trucks on Oʻahu: Shrimp, Tacos & Poke',
    h1: 'Best food trucks in Honolulu & Oʻahu',
    description: 'Oʻahu food trucks worth the drive: Giovanni’s garlic shrimp in Kahuku and Haleʻiwa, Pupukea Grill by Sharks Cove and shrimp in town. Checked Dec 2026.',
    intro: 'Short answer: the best food trucks on Oʻahu are on the North Shore. Start with garlic shrimp at Giovanni’s in Kahuku or Haleʻiwa, then lunch at Pupukea Grill. Lines peak from noon to 2 pm.',
    picks: [
      { name: 'Giovanni’s Shrimp Truck', slug: 'giovannis-shrimp-truck', area: 'Kahuku, Haleʻiwa and Kakaʻako', where: 'Kahuku: 56-505 Kamehameha Hwy · Haleʻiwa: 66-472 Kamehameha Hwy · Kakaʻako: 458 Keawe St', why: 'The original graffiti-covered Kahuku truck; the in-town Kakaʻako stand saves the North Shore drive.', order: 'Shrimp scampi (garlic) or hot & spicy, with the garlic dog on the side. Plates $18.50 in December 2026.', price: '$$', hours: 'Kahuku daily 10:30 am–6:30 pm; Haleʻiwa daily 10:30 am–5 pm; Kakaʻako Sun–Thu 11 am–8 pm, Fri–Sat 11 am–9 pm. Closed Thanksgiving and Christmas Day (official site).', url: 'https://www.giovannisshrimptruck.com/' },
      { name: 'Pupukea Grill', slug: 'pupukea-grill', area: 'Pūpūkea, North Shore', where: '59-680 Kamehameha Hwy', why: 'Lighter bowls and tacos than the shrimp trucks, on the Pūpūkea stretch near Sharks Cove.', order: 'Spicy tuna poke bowl, the Local Bowl, or cauliflower walnut tacos.', price: '$$', hours: 'Tue–Sun 11 am–5 pm, closed Monday (official site).', url: 'https://pupukeagrill.com/' },
      { name: 'Fumi’s Kahuku Shrimp', area: 'Ala Moana Center', where: 'Makai Food Court, 1450 Ala Moana Blvd, Suite 1160B', why: 'A long-running Kahuku shrimp name that moved from its truck to Ala Moana Center in spring 2025; the easy option if you are not driving north.', order: 'Garlic butter shrimp, or the hot & spicy.', url: 'https://fumiskahukushrimp.com/' },
    ],
    alsoVoted: 'Most North Shore trucks post hours only on Instagram. If you are building a day around them, check the morning you go; weather and surf days change hours.',
    sources: [CLOSED_LIST],
  },

  '/best/ramen/': {
    title: 'Best Ramen in Honolulu: 2026 Award Winners & Late Bowls',
    h1: 'Best ramen in Honolulu',
    description: 'Best ramen in Honolulu: Onoya (2026 Hale ʻAina Gold), Goma Tei’s tan tan, ROKC in Waikīkī, Tanaka and MENSHO in Kapolei. Hours checked Dec 2026.',
    intro: 'Short answer: Onoya Ramen won Gold in 2026 and has shops on King Street and in Kapahulu. Goma Tei’s tan tan ramen is the classic; ROKC in Waikīkī is the late-night bowl with a cocktail. Several 2026 closures (Jinya, Ramen Bario, Manichi, Miyoshi) are no longer options.',
    picks: [
      { name: 'Onoya Ramen', area: 'Mōʻiliʻili (King St) and Kapahulu', where: '1785 S King St · 611 Kapahulu Ave', why: 'Gold for Best Ramen in the 2026 Hale ʻAina Awards.', hours: 'King St: Mon–Fri 11 am–2 pm and 5–10 pm, Sat–Sun 11 am–10 pm (official site).', url: 'https://onoyaramen.com/' },
      { name: 'Goma Tei', area: 'Ala Moana, Kāhala and Pearlridge', where: 'Ala Moana Center · Kāhala Mall · Pearlridge', why: 'Silver for Best Ramen in 2026; noodles made in house daily, broth simmered for a full day.', order: 'Tan tan ramen (spicy sesame), the shop’s signature.', price: '$$', url: 'https://www.gomatei.com/' },
      { name: 'ROKC Hawaiʻi', slug: 'rokc-hawaii', area: 'Waikīkī (Beach Walk)', where: '280 Beach Walk, Suite 106', why: 'Bronze for Best Ramen and Gold (tie) for Best Bar in 2026; a cocktail bar with a short ramen list.', order: 'Tokyo or Sapporo ramen with a cocktail.', price: '$$$', hours: '5–11 pm, closed Sundays at opening (Aloha State Daily, Jan 2026). Check ROKC’s Instagram for current hours.', url: 'https://alohastatedaily.com/2026/01/02/popular-new-york-city-cocktail-bar-is-open-in-honolulu' },
      { name: 'Tanaka Ramen & Izakaya', area: 'Ala Moana, Pearlridge, Kapolei, Mililani, Windward Mall', where: 'Ala Moana Center, 1450 Ala Moana Blvd #2054', why: 'Best Ramen finalist in 2026; the easiest of the award picks to find, in most big Oʻahu malls.', hours: 'Ala Moana: Sun–Fri 11 am–9 pm, Sat 11 am–9:30 pm (official site).', url: 'https://www.tanakaramen.com/locations/' },
      { name: 'MENSHO Hawaiʻi', slug: 'mensho-kapolei', area: 'Kapolei (Ka Makana Aliʻi)', where: '91-5431 Kapolei Pkwy, Suite 1009', why: 'First Hawaiʻi shop of the Tokyo ramen brand; added lunch in September 2026.', order: 'Shrimp G.K.O. ramen (a Hawaiʻi-only bowl) or the signature creamy chicken ramen; corn wings to start.', price: '$$', hours: 'Daily noon–10 pm, walk-ins only (Aloha State Daily, Oct 2, 2026).', url: 'https://alohastatedaily.com/2026/10/02/this-michelin-recognized-ramen-restaurant-is-now-open-for-lunch/' },
    ],
    sources: [HALE, CLOSED_LIST, { label: 'Aloha State Daily on MENSHO lunch, Oct 2, 2026', url: 'https://alohastatedaily.com/2026/10/02/this-michelin-recognized-ramen-restaurant-is-now-open-for-lunch/' }],
  },

  '/sushi-honolulu/': {
    title: 'Best Sushi in Honolulu: Omakase, Bowls & Award Winners',
    h1: 'Best sushi in Honolulu',
    description: 'Best sushi in Honolulu: Yohei (2026 Hale ʻAina Gold), omakase at Hiro No Uchi and Hihimanu, Zigu in Waikīkī and Totoya bowls. Checked Dec 2026.',
    intro: 'Short answer: Yohei Sushi won Gold for Best Sushi and Best Overall Japanese in 2026. For a booked omakase, Hiro No Uchi in Chinatown runs two seatings a night. Note: Sushi ii, the 2026 Silver winner, closed in July 2026.',
    picks: [
      { name: 'Yohei Sushi', slug: 'yohei-sushi', area: 'Kalihi and Kāhala', where: '1111 Dillingham Blvd · 4210 Waiʻalae Ave (Kūʻono Marketplace)', why: 'Gold for Best Sushi and Best Overall Japanese in 2026; now has a second shop in Kāhala.', order: 'Omakase at the counter, or chirashi.', price: '$$$', url: 'https://www.yoheisushi.com/' },
      { name: 'Hiro No Uchi', area: 'Chinatown', where: '25 N King St', why: 'Chinatown sushi room built around set dinner seatings.', order: 'Book a seating ahead; check the site for the current menu and price.', price: '$$$$', hours: 'Two dinner seatings daily, 5:30 and 7:30 pm (official site).', url: 'https://hironouchi.com/' },
      { name: 'Hihimanu Sushi', area: 'Kaimukī', where: '3040 Waiʻalae Ave, A-2', why: 'Kaimukī sushi spot with timed lunch and dinner seatings.', hours: 'Seatings at lunch and dinner; see the site for times.', url: 'https://hihimanusushi.com/' },
      { name: 'Zigu', slug: 'zigu', area: 'Waikīkī', where: '413 Seaside Ave', why: 'Best Sushi finalist and Silver for Best Izakaya and Overall Japanese in 2026; sushi alongside a full izakaya menu.', order: 'Sushi plus a few hot izakaya plates and sake.', price: '$$$', hours: 'Daily from 4 pm (official site).', url: 'https://www.zigu.us/' },
      { name: 'Totoya Hawaiʻi', slug: 'totoya-hawaii-ala-moana', area: 'Ala Moana, Kaimukī and ʻAiea', where: '436 Piʻikoi St (Ala Moana) · 1127 12th Ave (Kaimukī)', why: 'Not a sushi bar: a raw-fish rice-bowl shop, and the lowest-priced pick on this page.', order: 'Negitoro or seafood donburi; bowls ran $21.90–$41.90 on the posted menu.', price: '$$', hours: 'Daily 11 am–2:30 pm and 5–8:30 pm (official site).', url: 'https://www.totoyahawaii.com/' },
    ],
    alsoVoted: 'Yanagi Sushi took Bronze in 2026. Its web address no longer loads, so we could not confirm current hours; call before you go.',
    sources: [HALE, CLOSED_LIST],
  },

  '/cuisine/mediterranean/': {
    title: 'Best Mediterranean Restaurants in Honolulu & Waikīkī',
    h1: 'Best Mediterranean food in Honolulu',
    description: 'Mediterranean restaurants in Honolulu: Istanbul (2026 Hale ʻAina Gold) in Kakaʻako, Botanico in Waikīkī and Lady Elaine in Mānoa, checked Dec 2026.',
    intro: 'Short answer: Istanbul Hawaiʻi in Kakaʻako won Gold for Best Mediterranean in 2026. In Waikīkī, Botanico is the Italian-Mediterranean pick with validated parking. Leila in Kaimukī closed in January 2026.',
    picks: [
      { name: 'Istanbul Hawaiʻi', slug: 'istanbul-kakaako', area: 'Kakaʻako', where: '1108 Auahi St', why: 'Gold for Best Mediterranean in the 2026 Hale ʻAina Awards.', order: 'A mezze platter to share, sourdough pide, and the chicken tagine.', price: '$$$', url: 'https://www.istanbulhawaii.com/' },
      { name: 'Botanico Waikīkī', slug: 'botanico-waikiki', area: 'Waikīkī', where: '2250 Kalākaua Ave, Suite 101', why: 'Best Mediterranean finalist and Silver for Best New Restaurant in 2026.', order: 'Come for the 3–5 pm happy hour, or the late happy hour from 8:30 pm.', price: '$$$', hours: 'Daily 3 pm–midnight; dinner from 5 pm, last orders 10:30 pm. Three hours of validated parking at Waikiki Shopping Plaza (official site).', url: 'https://www.botanicowaikiki.com/' },
      { name: 'Lady Elaine', area: 'Mānoa', where: 'Mānoa Marketplace', why: 'Bronze for Best Mediterranean in 2026; part of the Lovers & Fighters group in the valley.', url: 'https://www.loversxfighters.com/' },
    ],
    alsoVoted: 'Olive Tree Café took Silver in 2026. Its old web address is for sale, so we could not confirm hours online.',
    sources: [HALE, CLOSED_LIST],
  },

  '/cuisine/izakaya/': {
    title: 'Best Izakaya in Honolulu: Late Kitchens & Sake',
    h1: 'Best izakaya in Honolulu',
    description: 'Honolulu izakaya picks: Zigu in Waikīkī (2026 Hale ʻAina Silver), Tane Vegan Izakaya and Tanaka Ramen & Izakaya, with hours checked Dec 2026.',
    intro: 'Short answer: Zigu in Waikīkī is the most-awarded izakaya you can confirm open right now. Tane is the vegan one. Izakaya Harumi won Gold in 2026, but we could not confirm its hours online.',
    picks: [
      { name: 'Zigu', slug: 'zigu', area: 'Waikīkī', where: '413 Seaside Ave', why: 'Silver for Best Izakaya, Best Overall Japanese and Best Late-Night Eats in 2026; cooks Japanese-style with Hawaiʻi ingredients.', order: 'Mentaiko pasta, wagyu, fresh fish, and a sake flight.', price: '$$$', hours: 'Daily from 4 pm, happy hour 4–6 pm (official site).', url: 'https://www.zigu.us/' },
      { name: 'Tane Vegan Izakaya', area: 'Mōʻiliʻili', where: '2065 S Beretania St', why: 'Silver for Best Vegetarian and an izakaya finalist in 2026; plant-based sushi and small plates.', url: 'https://www.tanevegan.com/' },
      { name: 'Tanaka Ramen & Izakaya', area: 'Shopping-center locations around Oʻahu', where: 'Ala Moana Center (#2054); more shops at Pearlridge, Kapolei, Mililani and Windward Mall', why: 'The casual take: izakaya small plates and drinks next to the ramen, open from late morning, so it works for an early dinner.', hours: 'Opens 11 am at Ala Moana, closing 9 pm most nights (9:30 pm Saturday).', url: 'https://www.tanakaramen.com/locations/' },
    ],
    alsoVoted: 'Izakaya Harumi (Gold) and Izakaya Naru (Bronze) also placed in 2026; we could not confirm their hours from an official page in December 2026.',
    sources: [HALE, CLOSED_LIST],
  },
};
