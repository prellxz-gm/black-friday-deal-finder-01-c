// CutList deals — first-load set: the 10 highest-scoring deals (scores are computed
// from price/was in main.js). The other 25 deals load right after first paint via
// import("./data-rest.js") and join the same ranked list. Every price below was
// checked live 27 Nov 2026 (after the 00:42 UTC opening).
// Fields: id, title, store, cat, price, was, url (store search page), checked (UTC), src.
export const deals = [
  { id: "ryobi-starter-kit", title: "Ryobi ONE+ 18V Starter Kit, 3/8-in Drill/Driver + 2.0Ah Battery", store: "Amazon", cat: "Tools", price: 49.88, was: 154, url: "https://www.amazon.com/s?k=Ryobi+ONE%2B+18V+Starter+Kit+drill+driver", checked: "2026-11-27T12:05:00Z", src: "Kart Deals" },
  { id: "shark-lift-away", title: "Shark Detect Lift-Away Upright Vacuum", store: "Walmart", cat: "Home", price: 144, was: 380, url: "https://www.walmart.com/search?q=Shark+Detect+Lift-Away+vacuum", checked: "2026-11-27T12:10:00Z", src: "Passionate Penny Pincher" },
  { id: "bissell-hard-floor", title: "Bissell Hard Floor Expert Bagless Canister Vacuum", store: "Amazon", cat: "Home", price: 99.99, was: 229, url: "https://www.amazon.com/s?k=Bissell+Hard+Floor+Expert+Bagless+Canister+Vacuum", checked: "2026-11-27T12:05:00Z", src: "Kart Deals" },
  { id: "roborock-f25", title: "Roborock F25 BX Cordless Wet/Dry Vacuum and Mop, 20000Pa", store: "Amazon", cat: "Home", price: 189.99, was: 399.99, url: "https://www.amazon.com/s?k=Roborock+F25+BX+Cordless+Wet+Dry+Vacuum+Mop", checked: "2026-11-27T12:05:00Z", src: "Kart Deals" },
  { id: "cuisinart-air-fryer-oven", title: "Cuisinart 9-Quart Air Fryer Oven with 6 Presets, AIRX-221", store: "Amazon", cat: "Kitchen", price: 99.99, was: 219.95, url: "https://www.amazon.com/s?k=Cuisinart+9-Quart+Air+Fryer+Oven+AIRX-221", checked: "2026-11-27T12:05:00Z", src: "Kart Deals" },
  { id: "barbie-newborn-pets", title: "Barbie Doll & Newborn Pets Playset", store: "Walmart", cat: "Toys", price: 10, was: 26.99, url: "https://www.walmart.com/search?q=Barbie+Doll+Newborn+Pets+Playset", checked: "2026-11-27T12:10:00Z", src: "Passionate Penny Pincher" },
  { id: "ps-vr2-charger", title: "Sony PlayStation VR2 Sense Controller Charging Station", store: "Amazon", cat: "Gaming", price: 19.99, was: 49.99, url: "https://www.amazon.com/s?k=PlayStation+VR2+Sense+Controller+Charging+Station", checked: "2026-11-27T12:05:00Z", src: "Kart Deals" },
  { id: "legion-m600-mouse", title: "Lenovo Legion M600 RGB Wireless Gaming Mouse, 16,000 DPI", store: "Amazon", cat: "Gaming", price: 37.99, was: 89.99, url: "https://www.amazon.com/s?k=Lenovo+Legion+M600+RGB+Wireless+Gaming+Mouse", checked: "2026-11-27T12:05:00Z", src: "Kart Deals" },
  { id: "technics-az80", title: "Technics EAH-AZ80 True Wireless Earbuds with Noise Cancelling", store: "Amazon", cat: "Tech", price: 94.99, was: 199.99, url: "https://www.amazon.com/s?k=Technics+EAH-AZ80+True+Wireless+Earbuds", checked: "2026-11-27T12:05:00Z", src: "Kart Deals" },
  { id: "samsonite-freeform", title: "Samsonite Freeform Hardside Carry-On Luggage with Spinner Wheels", store: "Amazon", cat: "Travel", price: 108, was: 219.99, url: "https://www.amazon.com/s?k=Samsonite+Freeform+Hardside+Carry-On+Luggage", checked: "2026-11-27T12:15:00Z", src: "BasketPrice" },
];

// Same product, two or more stores — prices verified 27 Nov 2026.
export const compare = [
  { title: "DeWalt 20V MAX Drill & Impact Driver Combo Kit DCK240C2", rows: [["Amazon", 129], ["Lowe's", 149]], note: "Amazon cheaper by $20. Popular Science, updated 27 Nov 2026." },
  { title: "Dyson V8 Cyclone Cordless Vacuum", rows: [["Amazon", 299], ["Dyson", 300], ["Walmart", 300]], note: "Amazon cheaper by $1. CNN Underscored vacuum deals, 27 Nov 2026." },
  { title: "Oura Ring 5 Smart Ring, Silver (2026)", rows: [["Best Buy", 299], ["Amazon", 299]], note: "Tie. Best Buy price verified 27 Nov (DealNews); Amazon price reported 19–21 Nov." },
];
