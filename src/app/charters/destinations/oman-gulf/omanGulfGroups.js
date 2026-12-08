// Oman & The Gulf (client 2026-12-08) : 14 groupes de destinations du client. Chaque
// destination ouvre la page de son groupe : /charters/destinations/oman-gulf/<slug>, avec les
// bateaux publies de la sous-region (admin : region « Golfe d'Oman » + sous-region `key`).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-08/oman-gulf';
// Photo d'en-tete des pages de groupe : photos du client (Oman, Emirats, mosquee du Golfe).
const OMAN = `${D}/oman.webp`;
const UAE = `${D}/uae.webp`;
const GULF = `${D}/gulf-mosque.webp`;

export const OMAN_GULF_GROUPS = [
  { slug: 'oman-muscat-coastal-bays', key: 'oman-muscat-coastal-bays', name: 'Oman — Muscat & Coastal Bays', photo: OMAN,
    places: ['Muscat', 'Mutrah Waterfront', 'Bandar Khayran', 'Jebel Sifah'] },
  { slug: 'oman-daymaniyat-islands', key: 'oman-daymaniyat-islands', name: 'Oman — Daymaniyat Islands', photo: OMAN,
    places: ['Daymaniyat Islands Nature Reserve'] },
  { slug: 'oman-musandam', key: 'oman-musandam', name: 'Oman — Musandam', photo: OMAN,
    places: ['Musandam Peninsula', 'Khasab', 'Khor Ash Sham', 'Khor Najd', 'Telegraph Island'] },
  { slug: 'oman-sur-eastern-coast', key: 'oman-sur-eastern-coast', name: 'Oman — Sur & Eastern Coast', photo: OMAN,
    places: ['Quriyat', 'Sur', 'Ras Al Jinz'] },
  { slug: 'oman-dhofar-southern-coast', key: 'oman-dhofar-southern-coast', name: 'Oman — Dhofar & Southern Coast', photo: OMAN,
    places: ['Salalah', 'Dhofar Coast', 'Hallaniyat Islands'] },
  { slug: 'uae-dubai', key: 'uae-dubai', name: 'UAE — Dubai', photo: UAE,
    places: ['Dubai', 'Dubai Marina', 'Jumeirah Coast', 'Palm Jumeirah', 'World Islands'] },
  { slug: 'uae-abu-dhabi', key: 'uae-abu-dhabi', name: 'UAE — Abu Dhabi', photo: GULF,
    places: ['Abu Dhabi', 'Abu Dhabi Corniche', 'Yas Island', 'Saadiyat Island', 'Nurai Island', 'Al Maya Island'] },
  { slug: 'uae-al-dhafra', key: 'uae-al-dhafra', name: 'UAE — Al Dhafra', photo: GULF,
    places: ['Sir Bani Yas Island'] },
  { slug: 'uae-ras-al-khaimah', key: 'uae-ras-al-khaimah', name: 'UAE — Ras Al Khaimah', photo: UAE,
    places: ['Ras Al Khaimah'] },
  { slug: 'uae-gulf-of-oman', key: 'uae-gulf-of-oman', name: 'UAE — Gulf of Oman', photo: UAE,
    places: ['Fujairah', 'UAE East Coast'] },
  { slug: 'qatar', key: 'qatar', name: 'Qatar', photo: GULF,
    places: ['Doha', 'West Bay', 'The Pearl-Qatar', 'Al Safliya Island', 'Al Khor', 'Al Thakira'] },
  { slug: 'bahrain', key: 'bahrain', name: 'Bahrain', photo: GULF,
    places: ['Bahrain Bay', 'Amwaj Islands', 'Jarada Island', 'Al Dar Islands', 'Hawar Islands'] },
  { slug: 'kuwait', key: 'kuwait', name: 'Kuwait', photo: GULF,
    places: ['Kuwait City', 'Kuwait Bay', 'Failaka Island', 'Kubbar Island', 'Qaruh Island', 'Umm Al Maradim', 'Al Khiran'] },
  { slug: 'saudi-arabia-gulf-coast', key: 'saudi-arabia-gulf-coast', name: 'Saudi Arabia — Gulf Coast', photo: GULF,
    places: ['Dammam', 'Al Khobar', 'Half Moon Bay', 'Jubail'] },
];

// Les 2 cases du haut (client 2026-12-08) : chaque case ouvre la page de ses bateaux,
// qui reunit les sous-regions du pays (Oman : 5, Emirats : 5).
export const OMAN_GULF_COUNTRIES = [
  { slug: 'uae', name: 'United Arab Emirates', photo: UAE,
    keys: OMAN_GULF_GROUPS.filter((g) => g.key.startsWith('uae-')).map((g) => g.key),
    places: ['Dubai', 'Abu Dhabi', 'Sir Bani Yas Island', 'Ras Al Khaimah', 'Fujairah'] },
  { slug: 'oman', name: 'Oman', photo: OMAN,
    keys: OMAN_GULF_GROUPS.filter((g) => g.key.startsWith('oman-')).map((g) => g.key),
    places: ['Muscat', 'Daymaniyat Islands', 'Musandam Peninsula', 'Sur', 'Salalah'] },
];
