// Pacific Ocean (client 2026-12-27, « destination_pacific_ocean.docx ») : destinations Pacifique
// hors Oceania. Chaque case ouvre /charters/destinations/pacific-ocean/<slug> avec les bateaux
// publies de ses sous-regions (admin : region « Océan Pacifique » + sous-region(s) `keys`).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-27/pacific-cards';

// Regions : zones [nom, lat, lng, cle admin]. Positions approximatives (« Destinations by Region »).
export const PACIFIC_REGIONS = [
  { card: 'hawaii', name: 'Hawaii', key: 'hawaii',
    zones: [['Oahu', 21.47, -157.98, 'hawaii-oahu'], ['Maui', 20.8, -156.33, 'hawaii-maui'], ['Kauai', 22.06, -159.5, 'hawaii-kauai'], ['Big Island', 19.6, -155.52, 'hawaii-big-island'], ['Lanai', 20.83, -156.92, 'hawaii-lanai'], ['Molokai', 21.13, -157.02, 'hawaii-molokai']] },
  { card: 'galapagos-ecuador', name: 'Galápagos — Ecuador', key: 'galapagos-ecuador',
    zones: [['Santa Cruz', -0.74, -90.31, 'galapagos-ecuador-santa-cruz'], ['Isabela', -0.95, -90.97, 'galapagos-ecuador-isabela'], ['San Cristóbal', -0.9, -89.61, 'galapagos-ecuador-san-cristobal'], ['Fernandina', -0.37, -91.55, 'galapagos-ecuador-fernandina']] },
  { card: 'chile-easter-island', name: 'Chile — Easter Island', key: 'chile-easter-island',
    zones: [['Hanga Roa', -27.15, -109.43, 'chile-easter-island-hanga-roa'], ['Anakena', -27.07, -109.32, 'chile-easter-island-anakena']] },
  // Pas de case : ses bateaux vont dans la case Chile — Easter Island (client 2026-12-27).
  { card: 'chile-easter-island', name: 'Chile — Patagonia & Fjords', key: 'chile-patagonia-fjords',
    zones: [['Cape Horn', -55.98, -67.27, 'chile-patagonia-fjords-cape-horn'], ['Tierra del Fuego', -54.0, -69.0, 'chile-patagonia-fjords-tierra-del-fuego'], ['Patagonian channels', -49.0, -74.5, 'chile-patagonia-fjords-patagonian-channels']] },
  { card: 'colombia-pacific', name: 'Colombia — Pacific', key: 'colombia-pacific',
    zones: [['Bahía Solano', 6.22, -77.41, 'colombia-pacific-bahia-solano'], ['Nuquí', 5.71, -77.27, 'colombia-pacific-nuqui'], ['Gorgona', 2.97, -78.18, 'colombia-pacific-gorgona']] },
];

// Cases : bateaux de la case, de ses regions et de leurs sous-regions. Pas de version floue
// fournie : photo reelle pour les deux etats.
const card = (slug, name) => {
  const regs = PACIFIC_REGIONS.filter((r) => r.card === slug);
  const keys = [...new Set(regs.flatMap((r) => [r.key, ...r.zones.map((z) => z[3])]))];
  return { slug, name, photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}.webp`, keys,
    places: regs.flatMap((r) => r.zones.map((z) => [z[0]])) };
};

// Ordre de la grille (variante A du client).
export const PACIFIC_GROUPS = [
  card('hawaii', 'Hawaii'),
  card('galapagos-ecuador', 'Galápagos — Ecuador'),
  card('colombia-pacific', 'Colombia — Pacific'),
  card('chile-easter-island', 'Chile — Easter Island'),
];
