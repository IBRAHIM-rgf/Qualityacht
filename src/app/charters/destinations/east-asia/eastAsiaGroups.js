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
