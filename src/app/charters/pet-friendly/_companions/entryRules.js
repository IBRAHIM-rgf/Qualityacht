// ══ Pet-Friendly — regles d'entree des chiens et chats en yacht (client 2026-12-09) ══
// Source : tableau P du fichier client « carte-animaux-yacht-v3.html ».
// Pour modifier : changer une ligne de COUNTRIES (statut, note, sources).
//   ids  = codes pays ISO 3166 numeriques (contours de public/data/world-countries-110m.geojson)
//   pin  = [longitude, latitude] pour les iles / petits pays non dessines sur la carte
//   group = libelle regroupe dans la liste (ex. « European Union »)

export const LAST_CHECKED = 'December 8, 2026';

export const STATUSES = {
  ok: { label: 'Welcome · standard paperwork', color: '#ACB0CD' },
  permit: { label: 'Welcome · permit or extra forms in advance', color: '#5F7FB0' },
  restricted: { label: 'Strict · quarantine, stay on board or approved routes only', color: '#C2622A' },
  no: { label: 'Not accepted', color: null }, // hachures argent sur graphite
  unk: { label: 'Not verified yet', color: '#0E2438' },
};
export const STATUS_ORDER = ['ok', 'permit', 'restricted', 'no'];

const SRC = {
  eu: [['MBY: taking your pet to Europe by boat', 'https://www.mby.com/specials/everything-you-need-to-know-about-taking-your-pet-to-europe-by-boat-136346']],
  ca: [['Canada Border Services Agency: travelling with animals', 'https://www.cbsa-asfc.gc.ca/services/fpa-apa/animals-animaux-eng.html']],
  mx: [['Mexico: pet import requirements (March 2026)', 'https://embamex.sre.gob.mx/austria/images/Stories/CONSULAR/VISAS/2026_2_ANEXO_FAQ_mascotas_ENG.pdf'], ['Mexico: procedure for importing pets', 'https://embamex.sre.gob.mx/rumania/en/pets']],
  us: [['CDC: dog importation FAQ', 'https://www.cdc.gov/importation/dogs/faqs.html']],
  bs: [['Pet Travel: Bahamas import requirements', 'https://www.pettravel.com/immigration/bahamas.cfm'], ['Bahamas.com FAQ', 'https://www.bahamas.com/faq']],
  uk: [['GOV.UK: sailing a pleasure craft arriving in the UK', 'https://www.gov.uk/guidance/sailing-a-pleasure-craft-that-is-arriving-in-the-uk'], ['GOV.UK: travel routes for pets', 'https://www.gov.uk/bring-pet-to-great-britain/travel-routes-pets']],
  yacht: [['Pet Travel: pets on a private yacht', 'https://www.pettravel.com/information/pet-travel-by-sea/pet-travel-on-a-private-yacht/']],
  au: [['Australian Government: animals on vessels', 'https://www.agriculture.gov.au/biosecurity-trade/import/goods/live-animals/animals-on-vessels']],
  sc: [['Noonsite: Seychelles, pets', 'https://noonsite.com/place/seychelles/view/pets'], ['Pet Travel: Seychelles requirements', 'https://www.pettravel.com/?p=2567']],
  mu: [['Noonsite: Mauritius, pets', 'https://www.noonsite.com/place/mauritius/view/pets']],
  mv: [['Pet Travel: Maldives requirements', 'https://www.pettravel.com/?p=2255']],
  fj: [['Noonsite: Fiji, changing formalities for visiting yachts', 'https://www.noonsite.com/?p=1157011']],
  vu: [['Vanuatu Biosecurity: notice to masters', 'https://biosecurity.gov.vu/images/Notices/Notice_to_Masters.pdf']],
  gal: [['Yachting World: cruising with pets', 'https://www.yachtingworld.com/cruising/cruising-with-pets-your-guide-to-sailing-with-your-furry-friend-163110']],
};

const EU = 'Dogs and cats need an ISO microchip, a rabies vaccination and an EU pet passport or an animal health certificate. Arriving by your own boat from outside the EU, you must enter through an approved Travellers’ Point of Entry. Dogs entering Ireland, Malta, Finland and Norway also need a tapeworm treatment.';

const EU_MEMBERS = [['040', 'Austria'], ['056', 'Belgium'], ['100', 'Bulgaria'], ['191', 'Croatia'], ['196', 'Cyprus'], ['203', 'Czechia'], ['208', 'Denmark'], ['233', 'Estonia'], ['246', 'Finland'], ['250', 'France'], ['276', 'Germany'], ['300', 'Greece'], ['348', 'Hungary'], ['372', 'Ireland'], ['380', 'Italy'], ['428', 'Latvia'], ['440', 'Lithuania'], ['442', 'Luxembourg'], ['528', 'Netherlands'], ['616', 'Poland'], ['620', 'Portugal'], ['642', 'Romania'], ['703', 'Slovakia'], ['705', 'Slovenia'], ['724', 'Spain'], ['752', 'Sweden']];

export const COUNTRIES = [
  ...EU_MEMBERS.map(([id, name]) => ({ ids: [id], name, status: 'ok', note: EU, sources: SRC.eu, group: 'European Union' })),
  { ids: [], name: 'Malta', status: 'ok', note: EU, sources: SRC.eu, pin: [14.4, 35.9], group: 'European Union' },
  { ids: [], name: 'Monaco', status: 'ok', note: `${EU} Monaco follows the same pet rules.`, sources: SRC.eu, pin: [7.4, 43.7], group: 'European Union' },
  { ids: ['578'], name: 'Norway', status: 'ok', note: 'Similar to the EU: microchip, rabies vaccination and health documents. Dogs also need a tapeworm treatment. Check the Norwegian Food Safety Authority before you sail.', sources: SRC.eu },
  { ids: ['756'], name: 'Switzerland', status: 'ok', note: 'Similar to the EU: microchip, rabies vaccination and a pet passport or health certificate. Check the Swiss authorities before you sail.', sources: SRC.eu },
  { ids: ['124'], name: 'Canada', status: 'ok', note: 'A rabies vaccination certificate is required for cats and dogs (from 3 months of age). No quarantine. Pets coming back to Canada must meet the same rules.', sources: SRC.ca },
  { ids: ['484'], name: 'Mexico', status: 'ok', note: 'Your pet gets a physical inspection on arrival at the port. From the USA or Canada, no health certificate or vaccination record is requested. From other countries: a health certificate (not older than 15 days), a vaccination record and a recent parasite treatment.', sources: SRC.mx },
  { ids: ['840'], name: 'United States', status: 'permit', note: 'Dogs: a CDC Dog Import Form receipt (free, valid 6 months), a microchip and a minimum age of 6 months. Extra rules apply if the dog was in a high-risk rabies country in the last 6 months. Cats: no CDC form, but they must appear healthy on arrival.', sources: SRC.us },
  { ids: ['044'], name: 'The Bahamas', status: 'permit', note: 'An import permit is required before you arrive, even if your pets never leave the boat. One fee covers all pets on board, and it can take several weeks. You also need proof of rabies vaccination and a health certificate. Banned breeds: Pit Bull, Presa Canario, Cane Corso, American Bulldog, Staffordshire Terrier, and Savannah, Chausie and Bengal cats.', sources: SRC.bs, pin: [-77.4, 25.0] },
  { ids: [], name: 'Mauritius', status: 'permit', note: 'Yachts with pets on board must apply for an import permit at least 3 months in advance. Without a permit, animals are taken into quarantine until the yacht leaves, or must stay confined on board under a signed undertaking.', sources: SRC.mu, pin: [57.55, -20.25] },
  { ids: [], name: 'Saint Lucia', status: 'permit', note: 'Expect a microchip, proof of rabies vaccination, a health certificate and a rabies titer test. Cruisers report that Saint Lucia is fairly strict and asks for an import permit.', sources: [...SRC.yacht, ...SRC.gal], pin: [-60.98, 13.9] },
  { ids: [], name: 'Saint Kitts', status: 'permit', note: 'Expect a microchip, proof of rabies vaccination, a health certificate and a rabies titer test.', sources: SRC.yacht, pin: [-62.75, 17.35] },
  { ids: ['826'], name: 'United Kingdom', status: 'restricted', note: 'Great Britain only accepts pets through approved routes. By private boat, only from Ireland or Northern Ireland. Arriving on your own yacht from anywhere else can mean refused entry or up to 4 months of quarantine. You cannot bring your pet back from the EU on your own boat.', sources: SRC.uk },
  { ids: ['554'], name: 'New Zealand', status: 'restricted', note: 'Cats and dogs arriving on yachts must meet New Zealand’s import requirements. Pets stay secured on board at an approved port until biosecurity clearance, and must remain on board if they do not meet the requirements. Anchoring out is the other option.', sources: SRC.yacht },
  { ids: ['548'], name: 'Vanuatu', status: 'restricted', note: 'Pets must stay confined on board in a place approved by an Agriculture Quarantine Officer. Yachts carrying pets must not anchor alongside the wharf.', sources: SRC.vu, pin: [168.3, -17.7] },
  { ids: [], name: 'Seychelles', status: 'restricted', note: 'An import permit is required for every cat and dog, with a rabies titer test and quarantine of 14 days (from rabies-free or controlled countries) or 180 days (from high-rabies countries). Yachts with pets can visit other islands only if the pets stay confined on board. Banned breeds: Shar Pei, Staffordshire Bull Terrier, Tibetan Mastiff, Tosa Inu.', sources: SRC.sc, pin: [55.45, -4.68] },
  { ids: [], name: 'Barbados', status: 'restricted', note: 'Pets are not allowed ashore, and you may be asked to anchor out instead of tying up at the dock.', sources: SRC.yacht, pin: [-59.55, 13.17] },
  { ids: [], name: 'French Polynesia', status: 'restricted', note: 'Pets are prohibited without quarantine or advance rabies titer tests.', sources: SRC.yacht, pin: [-149.5, -17.6] },
  { ids: [], name: 'Hawaii', status: 'restricted', note: 'Pets are prohibited without quarantine or advance rabies titer tests.', sources: SRC.yacht, pin: [-157.8, 21.3] },
  { ids: ['036'], name: 'Australia', status: 'no', note: 'Dogs and cats arriving on a yacht without a valid import permit are not permitted. Animals that do not comply can be directed for export or destruction.', sources: SRC.au },
  { ids: ['242'], name: 'Fiji', status: 'no', note: 'Biosecurity Fiji has suspended the importation and quarantine of cats and dogs on vessels. Pets can only be considered by air freight with a permit, followed by 7 days of quarantine.', sources: SRC.fj, pin: [178.0, -17.8] },
  { ids: [], name: 'Maldives', status: 'no', note: 'Dogs are prohibited. Cats must enter through Malé airport, so pets cannot be brought in by yacht.', sources: SRC.mv, pin: [73.5, 3.2] },
  { ids: [], name: 'Galápagos (Ecuador)', status: 'no', note: 'Pets are strictly forbidden in the Galápagos.', sources: SRC.gal, pin: [-90.5, -0.7] },
];
