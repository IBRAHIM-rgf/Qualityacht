// Cases « Central America » (client 2026-12-07) : chaque case ouvre
// /charters/destinations/central-america/<slug>, avec les bateaux publies de ses
// sous-regions dans l'admin (region « Amérique Centrale » + sous-region(s) `keys`).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-06/central-america-cards';
const ph = (slug) => ({ photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}-filtered.webp` });

export const CENTRAL_AMERICA_GROUPS = [
  { slug: 'panama', name: 'Panama', keys: ['panama-caribbean', 'panama-pacific'], ...ph('panama'),
    places: ['Guna Yala / San Blas Islands', 'Bocas del Toro', 'Panama City', 'Pearl Islands', 'Coiba National Park', 'Gulf of Chiriquí'] },
  { slug: 'nicaragua', name: 'Nicaragua', keys: ['nicaragua'], ...ph('nicaragua'),
    places: ['San Juan del Sur', 'Pacific Coast', 'Corn Islands'] },
  // heroPosition : hero cadre sur la grenouille (client 2026-12-21).
  { slug: 'costa-rica', name: 'Costa Rica', keys: ['costa-rica-north-pacific', 'costa-rica-central-south-pacific'], ...ph('costa-rica'), heroPosition: '75% 0%',
    places: ['Gulf of Papagayo', 'Tamarindo', 'Osa Peninsula', 'Drake Bay', 'Golfo Dulce'] },
  { slug: 'el-salvador', name: 'El Salvador', keys: ['el-salvador'], ...ph('el-salvador'),
    places: ['Pacific Coast'] },
  { slug: 'belize', name: 'Belize', keys: ['belize'], ...ph('belize'),
    places: ['Ambergris Caye', 'Caye Caulker', 'Turneffe Atoll', 'Lighthouse Reef', 'Great Blue Hole'] },
  { slug: 'brazil', name: 'Brazil', keys: ['brazil-costa-verde', 'brazil-rio-coast', 'brazil-sao-paulo-coast', 'brazil-bahia', 'brazil-special-expeditions'], ...ph('brazil'),
    places: ['Angra dos Reis', 'Ilha Grande', 'Paraty', 'Rio de Janeiro', 'Búzios', 'Salvador'] },
  { slug: 'guatemala', name: 'Guatemala', keys: ['guatemala'], ...ph('guatemala'),
    places: ['Río Dulce', 'Caribbean Coast'] },
  { slug: 'honduras', name: 'Honduras', keys: ['honduras'], ...ph('honduras'),
    places: ['Bay Islands', 'Roatán', 'Utila'] },
];
