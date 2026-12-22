// Cases « Eastern Mediterranean » (client 2026-12-22) : chaque case ouvre
// /charters/destinations/eastern-mediterranean/<slug>, avec les bateaux publies de ses
// sous-regions (admin : region « Est Méditerranée » + sous-regions `keys`).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-22/eastern-med-cards';
const ph = (slug) => ({ photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}-filtered.webp` });

export const EASTERN_MED_GROUPS = [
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
