// Northern Europe (client 2026-12-08) : 8 groupes de destinations (document du client).
// Chaque case ouvre /charters/destinations/arctic-northern-europe/<slug> avec les bateaux
// publies de la sous-region (admin : region « Europe du Nord » + sous-region `key`).
// `places` : [nom, lat, lng] — positions approximatives (grille « Destinations by Region »).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-08/northern-europe-cards';
const ph = (slug) => ({ photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}-filtered.webp` });

export const NORTHERN_EUROPE_GROUPS = [
  { slug: 'baltic-sea', name: 'Baltic Sea', key: 'ne-baltic-sea', ...ph('baltic-sea'),
    places: [['Sweden', 58.5, 17.0], ['Tallinn, Estonia', 59.44, 24.75], ['Denmark', 55.68, 12.57], ['Finland', 60.17, 24.94], ['St. Petersburg', 59.94, 30.31], ['The Baltics', 57.0, 22.5]] },
  { slug: 'british-isles', name: 'British Isles', key: 'ne-british-isles', ...ph('british-isles'),
    places: [['London', 51.51, -0.13], ['Western Scotland', 56.5, -5.8], ['Scilly Isles', 49.93, -6.32], ['The South West Coast', 50.3, -4.5], ['Glasgow', 55.86, -4.25], ['Edinburgh', 55.95, -3.19], ['Loch Lomond', 56.08, -4.6], ['Sound of Mull', 56.53, -5.9], ['St Mary’s, Scilly Isles', 49.92, -6.29], ['Tresco Abbey Gardens, Scilly Isles', 49.95, -6.33], ['Cornwall', 50.27, -5.05], ['Land’s End', 50.07, -5.71], ['Falmouth', 50.15, -5.07], ['Dartmoor National Park', 50.57, -3.92]] },
  { slug: 'greenland', name: 'Greenland', key: 'ne-greenland', ...ph('greenland'),
    places: [['Nuuk', 64.18, -51.69], ['Kangerlussuaq', 67.01, -50.69], ['Jakobshavn Icefjord', 69.17, -50.0]] },
  { slug: 'iberia', name: 'Iberia', key: 'ne-iberia', ...ph('iberia'),
    places: [['Bilbao', 43.26, -2.93], ['Porto', 41.15, -8.61], ['Lisbon', 38.72, -9.14]] },
  { slug: 'iceland', name: 'Iceland', key: 'ne-iceland', ...ph('iceland'),
    places: [['Reykjavik', 64.15, -21.94], ['Snaefellsnes Peninsula', 64.87, -23.5], ['Vatnajökull National Park', 64.4, -16.8]] },
  { slug: 'the-netherlands', name: 'The Netherlands', key: 'ne-the-netherlands', ...ph('the-netherlands'),
    places: [['Amsterdam', 52.37, 4.9], ['Delft', 52.01, 4.36], ['Waddenzee', 53.25, 5.2]] },
  { slug: 'northern-france', name: 'Northern France', key: 'ne-northern-france', ...ph('northern-france'),
    places: [['La Rochelle', 46.16, -1.15], ['Brittany', 48.2, -2.9], ['Paris', 48.86, 2.35], ['Normandy', 49.2, -0.4]] },
  { slug: 'scandinavia', name: 'Scandinavia', key: 'ne-scandinavia', ...ph('scandinavia'),
    places: [['Norwegian Fjords', 61.1, 6.5], ['Stockholm', 59.33, 18.07], ['Copenhagen', 55.68, 12.57], ['West Coast Sweden', 58.0, 11.6]] },
];
