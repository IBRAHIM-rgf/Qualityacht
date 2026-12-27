// Pacific Ocean (client 2026-12-27) : Hawaii retire d'Oceania et place ici.
// La case ouvre /charters/destinations/pacific-ocean/<slug> avec les bateaux publies de ses
// sous-regions (admin : region « Océan Pacifique » + sous-region(s) `keys`).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-20/oceania-cards';

// zones [nom, lat, lng, cle admin]
export const PACIFIC_REGIONS = [
  { card: 'hawaii', name: 'Hawaii', key: 'hawaii',
    zones: [['Oahu', 21.47, -157.98, 'hawaii-oahu'], ['Maui', 20.8, -156.33, 'hawaii-maui'], ['Kauai', 22.06, -159.5, 'hawaii-kauai'], ['Big Island', 19.6, -155.52, 'hawaii-big-island'], ['Lanai', 20.83, -156.92, 'hawaii-lanai'], ['Molokai', 21.13, -157.02, 'hawaii-molokai']] },
];

export const PACIFIC_GROUPS = PACIFIC_REGIONS.map((r) => ({
  slug: r.card,
  name: r.name,
  photo: `${D}/${r.card}.webp`,
  photoFiltered: `${D}/${r.card}-filtered.webp`,
  keys: [r.key, ...r.zones.map((z) => z[3])],
  places: r.zones.map((z) => [z[0]]),
}));
