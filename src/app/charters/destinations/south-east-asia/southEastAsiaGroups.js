// Cases « South East Asia » (client 2026-12-16) : chaque case ouvre
// /charters/destinations/south-east-asia/<slug>, avec les bateaux publies de sa sous-region
// dans l'admin (region « Asie du Sud-Est » + sous-region `keys`).
// Zones de chaque pays (document du client 2026-12-17) : une case admin par zone, en plus
// de la case du pays. `places` : [nom, lat, lng] — positions approximatives (« Destinations by Region »).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-16/south-east-asia-cards';
const ph = (slug) => ({ photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}-filtered.webp` });

export const SOUTH_EAST_ASIA_GROUPS = [
  { slug: 'philippines', name: 'Philippines', ...ph('philippines'),
    keys: ['sea-philippines', 'sea-philippines-palawan', 'sea-philippines-el-nido', 'sea-philippines-bacuit-bay', 'sea-philippines-coron', 'sea-philippines-cebu', 'sea-philippines-visayas', 'sea-philippines-boracay', 'sea-philippines-manila-bay'],
    places: [['Palawan', 9.84, 118.74], ['El Nido', 11.18, 119.39], ['Bacuit Bay', 11.15, 119.35], ['Coron', 12.0, 120.2], ['Cebu', 10.32, 123.89], ['Visayas', 10.7, 123.5], ['Boracay', 11.97, 121.92], ['Manila Bay', 14.52, 120.77]] },
  { slug: 'borneo', name: 'Borneo', ...ph('borneo'),
    keys: ['sea-borneo', 'sea-borneo-malaysian-borneo', 'sea-borneo-sabah-coast', 'sea-borneo-sarawak-coast', 'sea-borneo-indonesian-borneo', 'sea-borneo-kalimantan', 'sea-borneo-brunei-bay'],
    places: [['Malaysian Borneo', 4.0, 114.5], ['Sabah coast', 5.98, 116.07], ['Sarawak coast', 1.55, 110.34], ['Indonesian Borneo', 0.0, 114.0], ['Kalimantan', -1.0, 113.9], ['Brunei Bay', 5.0, 115.2]] },
  { slug: 'thailand', name: 'Thailand', ...ph('thailand'),
    keys: ['sea-thailand', 'sea-thailand-phuket', 'sea-thailand-andaman-sea', 'sea-thailand-phang-nga-bay', 'sea-thailand-krabi', 'sea-thailand-phi-phi', 'sea-thailand-similan-islands', 'sea-thailand-koh-samui', 'sea-thailand-gulf-of-thailand'],
    places: [['Phuket', 7.88, 98.39], ['Andaman Sea', 8.5, 97.5], ['Phang Nga Bay', 8.27, 98.5], ['Krabi', 8.09, 98.91], ['Phi Phi', 7.74, 98.77], ['Similan Islands', 8.65, 97.64], ['Koh Samui', 9.51, 100.01], ['Gulf of Thailand', 10.5, 101.0]] },
  { slug: 'malaysia', name: 'Malaysia', ...ph('malaysia'),
    keys: ['sea-malaysia', 'sea-malaysia-langkawi', 'sea-malaysia-andaman-sea', 'sea-malaysia-penang', 'sea-malaysia-tioman', 'sea-malaysia-east-coast-islands', 'sea-malaysia-malaysian-borneo'],
    places: [['Langkawi', 6.35, 99.8], ['Andaman Sea', 6.0, 98.5], ['Penang', 5.41, 100.33], ['Tioman', 2.79, 104.17], ['East Coast islands', 5.0, 103.4], ['Malaysian Borneo', 4.0, 114.5]] },
  { slug: 'vietnam', name: 'Vietnam', ...ph('vietnam'),
    keys: ['sea-vietnam', 'sea-vietnam-ha-long-bay', 'sea-vietnam-lan-ha-bay', 'sea-vietnam-bai-tu-long-bay', 'sea-vietnam-nha-trang', 'sea-vietnam-khanh-hoa', 'sea-vietnam-phu-quoc', 'sea-vietnam-mekong-delta'],
    places: [['Ha Long Bay', 20.91, 107.18], ['Lan Ha Bay', 20.76, 107.07], ['Bai Tu Long Bay', 21.05, 107.45], ['Nha Trang', 12.24, 109.2], ['Khanh Hoa', 12.25, 109.05], ['Phu Quoc', 10.29, 103.98], ['Mekong Delta', 10.0, 105.8]] },
  { slug: 'myanmar', name: 'Myanmar', ...ph('myanmar'),
    keys: ['sea-myanmar', 'sea-myanmar-mergui-archipelago', 'sea-myanmar-myeik', 'sea-myanmar-kawthaung', 'sea-myanmar-irrawaddy-delta'],
    places: [['Mergui Archipelago', 11.5, 98.2], ['Myeik', 12.44, 98.6], ['Kawthaung', 9.98, 98.55], ['Irrawaddy Delta', 16.5, 95.0]] },
];
