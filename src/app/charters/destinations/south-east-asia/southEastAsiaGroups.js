// Cases « South East Asia » (client 2026-12-16) : chaque case ouvre
// /charters/destinations/south-east-asia/<slug>, avec les bateaux publies de sa sous-region
// dans l'admin (region « Asie du Sud-Est » + sous-region `keys`).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-16/south-east-asia-cards';
const ph = (slug) => ({ photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}-filtered.webp` });

export const SOUTH_EAST_ASIA_GROUPS = [
  { slug: 'philippines', name: 'Philippines', ...ph('philippines'), keys: ['sea-philippines'], places: ['Philippines'] },
  { slug: 'borneo', name: 'Borneo', ...ph('borneo'), keys: ['sea-borneo'], places: ['Borneo'] },
  { slug: 'thailand', name: 'Thailand', ...ph('thailand'), keys: ['sea-thailand'], places: ['Thailand'] },
  { slug: 'malaysia', name: 'Malaysia', ...ph('malaysia'), keys: ['sea-malaysia'], places: ['Malaysia'] },
  { slug: 'vietnam', name: 'Vietnam', ...ph('vietnam'), keys: ['sea-vietnam'], places: ['Vietnam'] },
  { slug: 'myanmar', name: 'Myanmar', ...ph('myanmar'), keys: ['sea-myanmar'], places: ['Myanmar'] },
];
