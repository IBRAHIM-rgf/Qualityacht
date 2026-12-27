// Cases « East Asia » (client 2026-12-11) : chaque case ouvre
// /charters/destinations/east-asia/<slug>, avec les bateaux publies de ses sous-regions
// dans l'admin (region « Asie de l'Est » + sous-region(s) `keys`, liste du 2026-12-09).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-11/east-asia-cards';
const ph = (slug) => ({ photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}-filtered.webp` });

export const EAST_ASIA_GROUPS = [
  { slug: 'hong-kong', name: 'Hong Kong', ...ph('hong-kong'),
    keys: ['hong-kong-island-victoria-harbour', 'hong-kong-sai-kung-eastern-waters', 'hong-kong-lantau-western-waters', 'hong-kong-lamma-southern-islands', 'hong-kong-cross-boundary-routes'],
    places: ['Hong Kong Island & Victoria Harbour', 'Sai Kung & Eastern Waters', 'Lantau & Western Waters', 'Lamma & Southern Islands', 'Cross-boundary Routes'] },
  { slug: 'japan', name: 'Japan', ...ph('japan'),
    keys: ['japan-okinawa-ryukyu', 'japan-seto-inland-sea', 'japan-tokyo-kanto', 'japan-kyushu', 'japan-hokkaido'],
    places: ['Okinawa & Ryukyu Islands', 'Seto Inland Sea', 'Tokyo & Kanto', 'Kyushu', 'Hokkaido'] },
  { slug: 'south-korea', name: 'South Korea', ...ph('south-korea'),
    keys: ['south-korea-jeju', 'south-korea-southern-coast', 'south-korea-yellow-sea'],
    places: ['Jeju', 'Southern Coast', 'Yellow Sea'] },
  { slug: 'southern-china', name: 'Southern China', ...ph('southern-china'),
    keys: ['china-hainan-sanya', 'china-hainan-east-northeast', 'china-guangdong-greater-bay-area', 'china-macao-connection', 'china-fujian-coast'],
    places: ['Hainan — Sanya', 'Hainan — East & Northeast Coast', 'Guangdong & Greater Bay Area', 'Macao Connection', 'Fujian Coast'] },
  { slug: 'taiwan', name: 'Taiwan', ...ph('taiwan'),
    keys: ['taiwan-penghu', 'taiwan-south-coast', 'taiwan-eastern-coast'],
    places: ['Penghu Islands', 'Southern Coast', 'Eastern Coast'] },
];

// « Destinations by Region » (client 2026-12-27, PDF East Asia) : regions et sous-regions,
// zones [nom, lat, lng, cle admin] — memes cles admin que les cases ci-dessus.
export const EAST_ASIA_REGIONS = [
  { card: 'japan', name: 'Japan',
    zones: [['Okinawa & Ryukyu Islands', 26.33, 127.8, 'japan-okinawa-ryukyu'], ['Seto Inland Sea', 34.3, 133.3, 'japan-seto-inland-sea'], ['Tokyo & Kanto', 35.45, 139.65, 'japan-tokyo-kanto'], ['Kyushu', 32.75, 129.87, 'japan-kyushu'], ['Hokkaido', 43.06, 141.35, 'japan-hokkaido']] },
  { card: 'hong-kong', name: 'Hong Kong (SAR)',
    zones: [['Hong Kong Island & Victoria Harbour', 22.29, 114.17, 'hong-kong-island-victoria-harbour'], ['Sai Kung & Eastern Waters', 22.38, 114.27, 'hong-kong-sai-kung-eastern-waters'], ['Lantau & Western Waters', 22.26, 113.95, 'hong-kong-lantau-western-waters'], ['Lamma & Southern Islands', 22.2, 114.12, 'hong-kong-lamma-southern-islands'], ['Cross-boundary Routes', 22.3, 113.9, 'hong-kong-cross-boundary-routes']] },
  { card: 'southern-china', name: 'Mainland Southern China',
    zones: [['Hainan — Sanya', 18.25, 109.5, 'china-hainan-sanya'], ['Hainan — East & Northeast Coast', 19.6, 110.8, 'china-hainan-east-northeast'], ['Guangdong & Greater Bay Area', 22.5, 113.9, 'china-guangdong-greater-bay-area'], ['Macao Connection', 22.2, 113.55, 'china-macao-connection'], ['Fujian Coast', 24.48, 118.1, 'china-fujian-coast']] },
  { card: 'taiwan', name: 'Taiwan',
    zones: [['Penghu Islands', 23.57, 119.58, 'taiwan-penghu'], ['Southern Coast', 21.95, 120.78, 'taiwan-south-coast'], ['Eastern Coast', 23.98, 121.6, 'taiwan-eastern-coast']] },
  { card: 'south-korea', name: 'South Korea',
    zones: [['Jeju', 33.5, 126.53, 'south-korea-jeju'], ['Southern Coast', 34.75, 127.75, 'south-korea-southern-coast'], ['Yellow Sea', 37.45, 126.6, 'south-korea-yellow-sea']] },
];
