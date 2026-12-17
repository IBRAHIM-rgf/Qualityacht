// Indonesie — regions et zones (liste du client 2026-12-17). Une case admin par region et par
// zone (region « Indonesia »). `places` : [nom, lat, lng] — positions approximatives
// (section « Destinations by Region »). Cases (client 2026-12-17) : photos floue / reelle, chaque case
// ouvre /charters/destinations/indonesia/<slug> avec les bateaux de ses `keys`.
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-17/indonesia-cards';
const ph = (slug) => ({ photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}-filtered.webp` });

export const INDONESIA_GROUPS = [
  { slug: 'java', name: 'Java', ...ph('java'),
    keys: ['id-java', 'id-java-jakarta', 'id-java-yogyakarta', 'id-java-karimunjawa-islands'],
    places: [['Jakarta', -6.1, 106.83], ['Yogyakarta', -7.8, 110.36], ['Karimunjawa Islands', -5.85, 110.45]] },
  { slug: 'kalimantan', name: 'Kalimantan', ...ph('kalimantan'),
    keys: ['id-kalimantan', 'id-kalimantan-derawan-islands'],
    places: [['Derawan Islands', 2.28, 118.24]] },
  { slug: 'lesser-sunda-islands', name: 'Lesser Sunda Islands', ...ph('lesser-sunda-islands'),
    keys: ['id-lesser-sunda-islands', 'id-lesser-sunda-islands-bali', 'id-lesser-sunda-islands-lombok', 'id-lesser-sunda-islands-gili-islands', 'id-lesser-sunda-islands-flores', 'id-lesser-sunda-islands-komodo', 'id-lesser-sunda-islands-alor'],
    places: [['Bali', -8.65, 115.22], ['Lombok', -8.65, 116.32], ['Gili Islands', -8.35, 116.04], ['Flores', -8.66, 121.08], ['Komodo', -8.55, 119.49], ['Alor', -8.25, 124.75]] },
  { slug: 'maluku-islands', name: 'Maluku Islands', ...ph('maluku-islands'),
    keys: ['id-maluku-islands', 'id-maluku-islands-ambon', 'id-maluku-islands-banda-islands'],
    places: [['Ambon', -3.7, 128.18], ['Banda Islands', -4.53, 129.9]] },
  { slug: 'sulawesi', name: 'Sulawesi', ...ph('sulawesi'),
    keys: ['id-sulawesi', 'id-sulawesi-lembeh-strait', 'id-sulawesi-togean-islands', 'id-sulawesi-tana-toraja'],
    places: [['Lembeh Strait', 1.45, 125.23], ['Togean Islands', -0.4, 121.9], ['Tana Toraja', -3.0, 119.85]] },
  { slug: 'sumatra', name: 'Sumatra', ...ph('sumatra'),
    keys: ['id-sumatra', 'id-sumatra-mentawai-islands', 'id-sumatra-banyak-islands'],
    places: [['Mentawai Islands', -1.5, 99.1], ['Banyak Islands', 2.15, 97.3]] },
  { slug: 'western-new-guinea', name: 'Western New Guinea', ...ph('western-new-guinea'),
    keys: ['id-western-new-guinea', 'id-western-new-guinea-raja-ampat', 'id-western-new-guinea-misool', 'id-western-new-guinea-wayag', 'id-western-new-guinea-waisai'],
    places: [['Raja Ampat', -0.5, 130.5], ['Misool', -1.88, 130.1], ['Wayag', 0.17, 130.04], ['Waisai', -0.43, 130.82]] },
];
