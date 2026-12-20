// Cases « Oceania » (client 2026-12-20) : chaque case ouvre /charters/destinations/oceania/<slug>,
// avec les bateaux publies de sa sous-region (admin : region « Océanie » + sous-region `keys`).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-20/oceania-cards';
const ph = (slug) => ({ photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}-filtered.webp` });

export const OCEANIA_GROUPS = [
  { slug: 'melanesia', name: 'Melanesia', ...ph('melanesia'), keys: ['oc-melanesia'], places: [] },
  { slug: 'new-zealand', name: 'New Zealand', ...ph('new-zealand'), keys: ['oc-new-zealand'], places: [] },
  { slug: 'australia', name: 'Australia', ...ph('australia'), keys: ['oc-australia'], places: [] },
  { slug: 'polynesia', name: 'Polynesia', ...ph('polynesia'), keys: ['oc-polynesia'], places: [] },
  { slug: 'micronesia', name: 'Micronesia', ...ph('micronesia'), keys: ['oc-micronesia'], places: [] },
  { slug: 'hawaii', name: 'Hawaii', ...ph('hawaii'), keys: ['oc-hawaii'], places: [] },
];
