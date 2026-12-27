// Cases « Eastern Mediterranean » (client 2026-12-22) : chaque case ouvre
// /charters/destinations/eastern-mediterranean/<slug>, avec les bateaux publies de ses
// sous-regions (admin : region « Est Méditerranée » + sous-regions `keys`).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-22/eastern-med-cards';
const ph = (slug) => ({ photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}-filtered.webp` });

// Regions et sous-regions (liste du client « destination_east_mediteranée.docx », 2026-12-27).
// Une case admin par sous-region (region « Est Méditerranée »). `zones` : [nom, lat, lng, cle admin]
// — positions approximatives (section « Destinations by Region »). `card` = case de la grille.
export const EAST_MED_REGIONS = [
  { card: 'black-sea', name: "Black Sea",
    zones: [["Bulgaria", 42.7, 27.9, 'black-sea-bulgaria'], ["Romania", 44.17, 28.65, 'black-sea-romania'], ["Russia", 44.6, 37.9, 'black-sea-russia'], ["Moldova", 47.0, 28.85, 'black-sea-moldova']] },
  { card: 'croatia', name: "Croatia",
    zones: [["Dalmatian Coast", 43.5, 16.2, 'croatia-dalmatian-coast'], ["Split", 43.51, 16.44, 'croatia-split'], ["Dubrovnik", 42.65, 18.09, 'croatia-dubrovnik'], ["Kornati", 43.83, 15.32, 'croatia-kornati']] },
  { card: 'cyprus', name: "Cyprus",
    zones: [["Limassol", 34.68, 33.04, 'cyprus-limassol'], ["Paphos", 34.77, 32.42, 'cyprus-paphos'], ["Larnaca", 34.92, 33.63, 'cyprus-larnaca']] },
  { card: 'east-italy', name: "East Italy",
    zones: [["Venice", 45.44, 12.33, 'italy-east-coast-venice'], ["Adriatic Coast", 43.6, 13.5, 'italy-east-coast-adriatic-coast']] },
  { card: 'greece', name: "Greece",
    zones: [["Cyclades", 37.1, 25.2, 'greece-cyclades'], ["Dodecanese", 36.4, 27.2, 'greece-dodecanese'], ["Santorini", 36.39, 25.46, 'greece-santorini'], ["Mykonos", 37.45, 25.33, 'greece-mykonos'], ["Zakynthos", 37.79, 20.9, 'greece-zakynthos'], ["Athens", 37.94, 23.64, 'greece-athens'], ["Crete", 35.24, 24.81, 'crete']] },
  { card: 'malta', name: "Malta",
    zones: [["Malta", 35.9, 14.51, 'malta-malta'], ["Gozo", 36.04, 14.24, 'malta-gozo'], ["Comino", 36.01, 14.33, 'malta-comino']] },
  { card: 'montenegro', name: "Montenegro",
    zones: [["Bay of Kotor", 42.43, 18.69, 'montenegro-bay-of-kotor']] },
  { card: 'north-east-africa', name: "North East Africa",
    zones: [["Alexandria, Egypt", 31.2, 29.92, 'north-east-africa-alexandria-egypt'], ["Libya", 32.89, 13.19, 'north-east-africa-libya'], ["Hammamet, Tunisia", 36.4, 10.62, 'north-east-africa-hammamet-tunisia'], ["Tabarka, Tunisia", 36.95, 8.76, 'north-east-africa-tabarka-tunisia'], ["La Galite, Tunisia", 37.53, 8.93, 'north-east-africa-la-galite-tunisia']] },
  { card: 'turkey', name: "Turkey",
    zones: [["Bodrum", 37.03, 27.43, 'turkey-bodrum'], ["Marmaris", 36.85, 28.27, 'turkey-marmaris'], ["Fethiye", 36.62, 29.12, 'turkey-fethiye'], ["Dalyan", 36.83, 28.64, 'turkey-dalyan']] },
  { card: 'emerging-destinations', name: "Emerging Destinations",
    zones: [["Vlorë, Albania", 40.47, 19.49, 'east-med-emerging-destinations-vlore-albania'], ["Himarë, Albania", 40.1, 19.74, 'east-med-emerging-destinations-himare-albania'], ["Sarandë, Albania", 39.87, 20.0, 'east-med-emerging-destinations-sarande-albania'], ["Ksamil, Albania", 39.77, 20.0, 'east-med-emerging-destinations-ksamil-albania'], ["Koper, Slovenia", 45.55, 13.73, 'east-med-emerging-destinations-koper-slovenia'], ["Adriatic Coast, Slovenia", 45.52, 13.6, 'east-med-emerging-destinations-adriatic-coast-slovenia']] },
];

const EASTERN_MED_CARDS = [
  { slug: 'greece', name: 'Greece', ...ph('greece'), keys: ['greece', 'crete'], places: [] },
  { slug: 'montenegro', name: 'Montenegro', ...ph('montenegro'), keys: ['montenegro'], places: [] },
  { slug: 'croatia', name: 'Croatia', ...ph('croatia'), keys: ['croatia'], places: [] },
  { slug: 'turkey', name: 'Turkey', ...ph('turkey'), keys: ['turkey'], places: [] },
  { slug: 'north-east-africa', name: 'North East Africa', ...ph('north-east-africa'), keys: ['egypt', 'east-tunisia'], places: [] },
  { slug: 'emerging-destinations', name: 'Emerging Destination', ...ph('emerging-destinations'), keys: ['east-med-emerging-destinations'], places: [] },
  { slug: 'malta', name: 'Malta', ...ph('malta'), keys: ['malta'], places: [] },
  { slug: 'black-sea', name: 'Black Sea', ...ph('black-sea'), keys: ['black-sea'], places: [] },
  { slug: 'east-italy', name: 'East Italy', ...ph('east-italy'), keys: ['italy-east-coast'], places: [] },
  { slug: 'cyprus', name: 'Cyprus', ...ph('cyprus'), keys: ['cyprus'], places: [] },
];

// Cases : bateaux de la case et de ses sous-regions ; hero = sous-regions (client 2026-12-27).
export const EASTERN_MED_GROUPS = EASTERN_MED_CARDS.map((g) => {
  const r = EAST_MED_REGIONS.find((x) => x.card === g.slug);
  if (!r) return g;
  return { ...g, keys: [...new Set([...g.keys, ...r.zones.map((z) => z[3])])], places: r.zones.map((z) => [z[0]]) };
});
