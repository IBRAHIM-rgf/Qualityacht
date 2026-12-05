// ══ Fish Catalog — especes et destinations (client 2026-12-05) ══
// Donnees fournies par le client (prototype « Species & Destinations »), rattachees aux
// 17 destinations du site (memes identifiants que lib/regionConfig.js).
// `coords` = point approximatif de la destination sur la carte du monde.

export const FISH_DESTINATIONS = [
  { id: 'arctic', name: 'Arctic', coords: [71, 18], zones: 'Norway · Iceland · Greenland',
    fish: ['Cod', 'Haddock', 'Coalfish', 'Pollock', 'Common Ling', 'Wolffish', 'Halibut', 'Lumpfish', 'Porbeagle', 'Greenland Shark', 'Atlantic Mackerel'] },
  { id: 'northern-europe', name: 'Northern Europe', coords: [56, 4], zones: 'North Sea · Baltic · British Isles',
    fish: ['European Seabass', 'Pollock', 'Cod', 'Haddock', 'Coalfish', 'Common Ling', 'Atlantic Mackerel', 'Bluefish', 'Tope', 'Bull Huss', 'Thornback Ray', 'Black Seabream', 'Gurnard'] },
  { id: 'west-mediterranean', name: 'West Mediterranean', coords: [40.5, 5.5], zones: 'Nice · French Riviera · Balearics · Italy',
    fish: ['Bluefin Tuna', 'Albacore', 'Little Tunny', 'Swordfish', 'Sailfish', 'Mahi Mahi', 'Dentex', 'Gilt-head Seabream', 'European Seabass', 'Dusky Grouper', 'Almaco Jack', 'Atlantic Mackerel', 'Conger Eel', 'Common Pandora', 'Scorpionfish', 'Meagre'] },
  { id: 'east-mediterranean', name: 'East Mediterranean', coords: [36, 25], zones: 'Greece · Turkey · Cyprus · Levant',
    fish: ['Bluefin Tuna', 'Swordfish', 'Mahi Mahi', 'Dentex', 'Gilt-head Seabream', 'European Seabass', 'Grouper', 'Almaco Jack', 'Little Tunny', 'Amberjack', 'LSU (Lichia amia) Leerfish'] },
  { id: 'caribbean', name: 'Caribbean', coords: [15.5, -66], zones: 'Antilles · Cuba · Dominican Republic',
    fish: ['Blue Marlin', 'White Marlin', 'Sailfish', 'Mahi Mahi', 'Wahoo', 'Yellowfin Tuna', 'Blackfin Tuna', 'Barracuda', 'Jacks', 'Snappers', 'Groupers', 'Tarpon', 'Cobia', 'Queenfish', 'Tripletail', 'Nassau Grouper'] },
  { id: 'bahamas', name: 'Bahamas', coords: [24.5, -76.5], zones: 'Exumas · Bimini · Abaco',
    fish: ['Blue Marlin', 'White Marlin', 'Sailfish', 'Wahoo', 'Mahi Mahi', 'Blackfin Tuna', 'Bonefish', 'Permit', 'Tarpon', 'Barracuda', 'Mutton Snapper', 'Yellowtail Snapper', 'Grouper', 'Queenfish'] },
  { id: 'north-america', name: 'North America', coords: [36, -96], zones: 'Florida · California · New England',
    fish: ['Striped Bass', 'Blue Marlin', 'White Marlin', 'Sailfish', 'Bluefin Tuna', 'Albacore', 'Mahi Mahi', 'Wahoo', 'King Mackerel', 'Rockfish', 'Tautog', 'Sheepshead', 'Mako Shark', 'Thresher Shark', 'Bluefish', 'Calico Bass'] },
  { id: 'central-america', name: 'Central America', coords: [11, -86], zones: 'Costa Rica · Panama · Mexico',
    fish: ['Black Marlin', 'Blue Marlin', 'Sailfish', 'Mahi Mahi', 'Roosterfish', 'Snook', 'Tarpon', 'Wahoo', 'Yellowfin Tuna', 'Cobia', 'Crevalle Jack', 'Cubera Snapper'] },
  { id: 'africa', name: 'Africa', coords: [2, 18], zones: 'Morocco · Senegal · South Africa',
    fish: ['Black Marlin', 'Striped Marlin', 'Sailfish', 'Wahoo', 'Yellowfin Tuna', 'Almaco Jack', 'Malabar Grouper', 'Giant Trevally', 'Pickhandle Barracuda', 'Leerfish / Garrick', 'Seabreams'] },
  { id: 'indian-ocean', name: 'Indian Ocean', coords: [-6, 64], zones: 'Maldives · Seychelles · Mauritius',
    fish: ['Blue Marlin', 'Black Marlin', 'Sailfish', 'Wahoo', 'Yellowfin Tuna', 'Dogtooth Tuna', 'Giant Trevally (GT)', 'Groupers', 'Snappers', 'Emperors', 'Bonefish', 'Permit', 'Barracuda', 'Mahi Mahi'] },
  { id: 'arabian-gulf', name: 'Gulf of Oman', coords: [24, 58], zones: 'Dubai · Oman · Red Sea',
    fish: ['Hamour Grouper', 'Gulf Grouper', 'Bohar Snapper', 'Piqueted Emperor', 'Mahi Mahi', 'Wahoo', 'Yellowfin Tuna', 'Giant Trevally', 'Barracuda', 'Queenfish', 'Nurse Shark', 'Coral Trout'] },
  { id: 'indonesia', name: 'Indonesia', coords: [-4, 118], zones: 'Bali · Komodo · Raja Ampat',
    fish: ['Striped Marlin', 'Sailfish', 'Mahi Mahi', 'Wahoo', 'Yellowfin Tuna', 'Dogtooth Tuna', 'Giant Trevally (GT)', 'Coral Trout', 'Groupers', 'Snappers', 'Indo-Pacific Tarpon', 'Milkfish', 'Black Marlin'] },
  { id: 'south-east-asia', name: 'South East Asia', coords: [12, 105], zones: 'Thailand · Vietnam · Philippines',
    fish: ['Striped Marlin', 'Sailfish', 'Mahi Mahi', 'Wahoo', 'Yellowfin Tuna', 'Dogtooth Tuna', 'Giant Trevally', 'Coral Trout', 'Groupers', 'Snappers', 'Indo-Pacific Tarpon', 'Milkfish', 'Narrow-barred Spanish Mackerel'] },
  { id: 'east-asia', name: 'East Asia', coords: [33, 131], zones: 'Japan · Korea · China coast',
    fish: ['Blue Marlin', 'Striped Marlin', 'Sailfish', 'Yellowfin Tuna', 'Bigeye Tuna', 'Mahi Mahi', 'Wahoo', 'Amberjack (Yellowtail)', 'Japanese Amberjack', 'Rockfish', 'Spanish Mackerel'] },
  { id: 'pacific-ocean', name: 'Pacific Ocean', coords: [-15, -150], zones: 'Hawaii · French Polynesia · Fiji · Tahiti',
    fish: ['Blue Marlin', 'Black Marlin', 'Striped Marlin', 'Mahi Mahi', 'Wahoo', 'Yellowfin Tuna', 'Dogtooth Tuna', 'Giant Trevally (GT)', 'Groupers', 'Coral Trout', 'Snappers', 'Skipjack Tuna', 'Milkfish', 'Hawaiian Grouper'] },
  { id: 'oceania', name: 'Oceania', coords: [-28, 152], zones: 'Great Barrier Reef · NSW · New Zealand',
    fish: ['Black Marlin', 'Striped Marlin', 'Dogtooth Tuna', 'Giant Trevally', 'Malabar Grouper', 'Dhufish', 'Hapuka', 'Samson Fish', 'Blue Cod', 'Morwong', 'Nannygai', 'Striped Trumpeter', 'Blue Warehou', 'Tarakihi', 'Red Emperor'] },
  { id: 'antarctica', name: 'Antarctica', coords: [-57, -62], zones: 'Sub-Antarctic expeditions',
    fish: ['Patagonian Toothfish', 'Icefish', 'Antarctic Cod', 'Greenland Shark'] },
];

export const FISH_CATEGORIES = [
  { name: 'Billfish & Large Pelagics', fish: ['Blue Marlin', 'Black Marlin', 'Striped Marlin', 'White Marlin', 'Sailfish', 'Swordfish', 'Spearfish', 'Bluefin Tuna', 'Bigeye Tuna', 'Yellowfin Tuna', 'Albacore', 'Blackfin Tuna', 'Skipjack Tuna', 'Little Tunny', 'Dogtooth Tuna', 'Mahi Mahi', 'Wahoo', 'Cobia', 'Roosterfish', 'Tarpon', 'Indo-Pacific Tarpon', 'Milkfish'] },
  { name: 'Tunas, Mackerels & Jacks', fish: ['King Mackerel', 'Narrow-barred Spanish Mackerel', 'Spanish Mackerel', 'Cero Mackerel', 'Sierra Mackerel', 'Atlantic Mackerel', 'Chub Mackerel', 'Amberjack (Yellowtail)', 'Almaco Jack', 'Lesser Amberjack', 'Crevalle Jack', 'Horse-eye Jack', 'African Pompano', 'Queenfish', 'Giant Trevally (GT)', 'Bluefin Trevally', 'Golden Trevally', 'Rainbow Runner', 'Japanese Amberjack'] },
  { name: 'Barracudas & Coastal Predators', fish: ['Pacific Barracuda', 'Pickhandle Barracuda', 'Yellowmouth Barracuda', 'Garfish', 'Houndfish', 'Needlefish', 'Bluefish', 'Leerfish / Garrick', 'Snook', 'Ladyfish', 'Tripletail', 'Spadefish'] },
  { name: 'Groupers, Coral Trout & Reef Fish', fish: ['Dusky Grouper', 'Nassau Grouper', 'Goliath Grouper', 'Malabar Grouper', 'Hawaiian Grouper', 'Gulf Grouper', 'Hamour Grouper', 'Snowy Grouper', 'Warsaw Grouper', 'Scamp Grouper', 'Gag Grouper', 'Coral Trout', 'Squaretail Coral Trout', 'Maori Wrasse', 'Peacock Hind', 'Speckled Hind', 'Graysby', 'Catface Rockcod'] },
  { name: 'Snappers & Emperors', fish: ['Bohar Snapper', 'Red Snapper', 'Pink Snapper', 'Cubera Snapper', 'Mutton Snapper', 'Lane Snapper', 'Mangrove Snapper', 'Yellowtail Snapper', 'Vermilion Snapper', 'Silky Snapper', 'Onaga (Longtail Red Snapper)', 'Ehu (Shorttail Red Snapper)', 'Green Jobfish', 'Rusty Jobfish', 'Celestial Emperor', 'Spangled Emperor', 'Sweetlip Emperor', 'Red Emperor'] },
  { name: 'Seabreams & Bottom Fish', fish: ['Gilt-head Seabream', 'Common Dentex', 'Black Seabream', 'White Seabream', 'Common Pandora', 'Red Porgy', 'Scup', 'John Dory', 'Meagre', 'Gurnard', 'Tilefish', 'Morwong', 'Nannygai', 'Pearl Perch', 'Tarakihi', 'Striped Trumpeter', 'Blue Warehou', 'Dhufish', 'Hapuka', 'Samson Fish', 'Blue Cod', 'Cod', 'Haddock', 'Pollock', 'Coalfish', 'Common Ling', 'Lingcod', 'Wolffish', 'Merluza'] },
  { name: 'Seabass & Coastal Fish', fish: ['European Seabass', 'Giant Seabass', 'Striped Bass', 'White Seabass', 'Black Seabass', 'Spotted Seabass', 'Calico Bass', 'Tautog', 'Sheepshead', 'Hogfish', 'California Sheephead', 'Scorpionfish', 'Rockfish', 'Vermilion Rockfish', 'Dogfish', 'Bull Huss', 'Nursehound'] },
  { name: 'Flats & Light Tackle', fish: ['Bonefish', 'Cortez Bonefish', 'Roundjaw Bonefish', 'Permit', 'Pompano', 'Blackblotch Pompano', 'Paloma Pompano', 'Shortnose Pompano', 'Threadfin', 'Threadfin Salmon', 'White Mullet', 'Flathead Grey Mullet', 'South African Mullet'] },
];
