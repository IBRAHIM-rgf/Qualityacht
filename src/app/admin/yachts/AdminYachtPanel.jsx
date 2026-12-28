'use client';

// Admin yachts v2 — branché sur la BDD réelle.
// Structure (client 2026-10-31) : design « Calque Central Agent » — KPI + 4 onglets
// (Catalogue Ankor / Nouveau yacht / Tous les yachts / Yachts publiés) + modale édition.
// Remplace le wizard 5 étapes précédent. Pour la démo standalone : /admin/yachts-mock

import { useState, useMemo, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { getAnkorImageUrl } from '@/lib/utils';
import {
  Plus, Check, X, Eye, EyeOff, Star, Edit3, Trash2,
  Database, Globe, Loader2, Users,
} from 'lucide-react';
import { HANDICAPS_BY_CAT, HANDICAP_LABELS_FR as HANDICAP_LABELS, parseHandicaps } from '@/lib/handicaps';
import { normalizeDayCharter } from '@/lib/customPricing';
import { normalizeCharterPrices, hasAnyPrice } from '@/lib/charterPrices';
import CharterPricesEditor, { pricesToForm } from './CharterPricesEditor';
import AvailabilityCard from './AvailabilityCard';
import CatalogueView from './CatalogueView';
import { cleanCategories, normalizeAdminExtra } from '@/lib/adminCategories';
import { normalizeCharterModel } from '@/lib/charterModel';
import CharterModelEditor from './CharterModelEditor';
import { OVERRIDE_TEXT_FIELDS, normalizeOverrides, mergeSourceAndOverrides, diffOverrides, isSupportedImage } from '@/lib/yachtOverrides';
import { REGION_LABELS_FR, regionColor } from '@/lib/regionConfig';

// ════════════════════════════════════════════════════════════
// CONSTANTES
// ════════════════════════════════════════════════════════════
// Regions : source unique (identifiant, libelles FR / EN, couleur) dans lib/regionConfig.js.
const REGION_LABELS = REGION_LABELS_FR;

const SUB_REGION_LABELS = {
  'greater-antilles': 'Greater Antilles',
  'leeward-islands': 'Leeward Islands',
  'windward-islands': 'Windward Islands',
  'leeward-antilles': 'Leeward Antilles',
  'turks-caicos': 'Turks & Caicos',
  'trinidad-tobago': 'Trinidad & Tobago',
  'bvi': 'British Virgin Islands',
  'grand-cayman': 'Grand Cayman',
  'emerging-destinations': 'Emerging Destinations',
  'nassau': 'Nassau & New Providence',
  'exumas': 'Exumas',
  'abacos': 'Abacos',
  'eleuthera': 'Eleuthera & Harbour Island',
  'grand-bahama': 'Grand Bahama',
  'andros': 'Andros',
  'bimini-berry': 'Bimini & Berry Islands',
  'out-islands': 'Îles du Sud / Out Islands',
  // Amerique du Nord (client 2026-10-15) : cases de la page North America.
  'east-coast-us': 'East Coast United States',
  'west-coast-us': 'West Coast United States',
  'washington-state': 'Washington State',
  'canada': 'Canada',
  'miami': 'Miami',
  'mexico': 'Mexico',
  // Mediterranee Ouest (client 2026-10-16) : admin uniquement pour l'instant.
  'french-riviera-monaco': 'French Riviera & Monaco',
  'south-of-france': 'South of France',
  'corsica': 'Corsica',
  'sardinia': 'Sardinia',
  'balearic-islands': 'Balearic Islands',
  'spain-mainland': 'Spain — Mainland',
  'italian-riviera-liguria': 'Italian Riviera — Liguria',
  'tuscany': 'Tuscany',
  'lazio': 'Lazio',
  'campania': 'Campania',
  'amalfi-coast': 'Amalfi Coast',
  'sicily-islands': 'Sicily & Islands',
  'gibraltar': 'Gibraltar',
  'morocco': 'Morocco',
  'tunisia': 'Tunisia',
  'french-riviera-monaco-saint-tropez': "French Riviera & Monaco — Saint-Tropez",
  'french-riviera-monaco-sainte-maxime': "French Riviera & Monaco — Sainte-Maxime",
  'french-riviera-monaco-cannes': "French Riviera & Monaco — Cannes",
  'french-riviera-monaco-antibes': "French Riviera & Monaco — Antibes",
  'french-riviera-monaco-juan-les-pins': "French Riviera & Monaco — Juan-les-Pins",
  'french-riviera-monaco-nice': "French Riviera & Monaco — Nice",
  'french-riviera-monaco-villefranche-sur-mer': "French Riviera & Monaco — Villefranche-sur-Mer",
  'french-riviera-monaco-cap-ferrat': "French Riviera & Monaco — Cap Ferrat",
  'french-riviera-monaco-beaulieu-sur-mer': "French Riviera & Monaco — Beaulieu-sur-Mer",
  'french-riviera-monaco-monaco': "French Riviera & Monaco — Monaco",
  'south-of-france-cassis': "South of France — Cassis",
  'south-of-france-la-ciotat': "South of France — La Ciotat",
  'south-of-france-bandol': "South of France — Bandol",
  'south-of-france-sanary-sur-mer': "South of France — Sanary-sur-Mer",
  'south-of-france-toulon': "South of France — Toulon",
  'south-of-france-hyeres': "South of France — Hyères",
  'south-of-france-giens-peninsula': "South of France — Giens Peninsula",
  'south-of-france-porquerolles': "South of France — Porquerolles",
  'south-of-france-cavalaire-sur-mer': "South of France — Cavalaire-sur-Mer",
  'south-of-france-cap-camarat': "South of France — Cap Camarat",
  'south-of-france-frejus': "South of France — Fréjus",
  'south-of-france-saint-raphael': "South of France — Saint-Raphaël",
  'south-of-france-gulf-of-saint-tropez': "South of France — Gulf of Saint-Tropez",
  'corsica-ajaccio': "Corsica — Ajaccio",
  'corsica-bonifacio': "Corsica — Bonifacio",
  'corsica-porto-vecchio': "Corsica — Porto-Vecchio",
  'corsica-calvi': "Corsica — Calvi",
  'corsica-saint-florent': "Corsica — Saint-Florent",
  'corsica-lavezzi-islands': "Corsica — Lavezzi Islands",
  'corsica-scandola-nature-reserve': "Corsica — Scandola Nature Reserve",
  'sardinia-porto-cervo': "Sardinia — Porto Cervo",
  'sardinia-costa-smeralda': "Sardinia — Costa Smeralda",
  'sardinia-olbia': "Sardinia — Olbia",
  'sardinia-la-maddalena': "Sardinia — La Maddalena",
  'sardinia-alghero': "Sardinia — Alghero",
  'sardinia-cagliari': "Sardinia — Cagliari",
  'sardinia-villasimius': "Sardinia — Villasimius",
  'balearic-islands-mallorca': "Balearic Islands — Mallorca",
  'balearic-islands-menorca': "Balearic Islands — Menorca",
  'balearic-islands-ibiza': "Balearic Islands — Ibiza",
  'balearic-islands-formentera': "Balearic Islands — Formentera",
  'spain-mainland-costa-del-sol': "Spain — Mainland — Costa del Sol",
  'spain-mainland-marbella': "Spain — Mainland — Marbella",
  'spain-mainland-puerto-banus': "Spain — Mainland — Puerto Banús",
  'spain-mainland-barcelona': "Spain — Mainland — Barcelona",
  'spain-mainland-costa-brava': "Spain — Mainland — Costa Brava",
  'spain-mainland-valencia': "Spain — Mainland — Valencia",
  'italian-riviera-liguria-sanremo': "Italian Riviera — Liguria — Sanremo",
  'italian-riviera-liguria-portofino': "Italian Riviera — Liguria — Portofino",
  'italian-riviera-liguria-santa-margherita-ligure': "Italian Riviera — Liguria — Santa Margherita Ligure",
  'italian-riviera-liguria-genoa': "Italian Riviera — Liguria — Genoa",
  'italian-riviera-liguria-cinque-terre': "Italian Riviera — Liguria — Cinque Terre",
  'tuscany-elba': "Tuscany — Elba",
  'tuscany-giglio': "Tuscany — Giglio",
  'tuscany-porto-ercole': "Tuscany — Porto Ercole",
  'tuscany-viareggio': "Tuscany — Viareggio",
  'lazio-rome-ostia': "Lazio — Rome / Ostia",
  'lazio-ponza': "Lazio — Ponza",
  'lazio-pontine-islands': "Lazio — Pontine Islands",
  'campania-naples': "Campania — Naples",
  'campania-sorrento': "Campania — Sorrento",
  'campania-capri': "Campania — Capri",
  'campania-ischia': "Campania — Ischia",
  'campania-procida': "Campania — Procida",
  'amalfi-coast-amalfi': "Amalfi Coast — Amalfi",
  'amalfi-coast-positano': "Amalfi Coast — Positano",
  'amalfi-coast-ravello': "Amalfi Coast — Ravello",
  'amalfi-coast-salerno': "Amalfi Coast — Salerno",
  'sicily-islands-palermo': "Sicily & Islands — Palermo",
  'sicily-islands-taormina': "Sicily & Islands — Taormina",
  'sicily-islands-syracuse': "Sicily & Islands — Syracuse",
  'sicily-islands-aeolian-islands': "Sicily & Islands — Aeolian Islands",
  'sicily-islands-egadi-islands': "Sicily & Islands — Egadi Islands",
  'sicily-islands-etna': "Sicily & Islands — Etna",
  'gibraltar-bay-of-gibraltar': "Gibraltar — Bay of Gibraltar",
  'gibraltar-the-rock': "Gibraltar — The Rock",
  'gibraltar-la-linea': "Gibraltar — La Línea",
  'morocco-tangier': "Morocco — Tangier",
  'morocco-ceuta': "Morocco — Ceuta",
  'morocco-ksar-es-seghir': "Morocco — Ksar es-Seghir",
  'morocco-al-hoceima': "Morocco — Al Hoceima",
  'tunisia-tunis': "Tunisia — Tunis",
  'tunisia-hammamet': "Tunisia — Hammamet",
  'tunisia-sousse': "Tunisia — Sousse",
  'tunisia-monastir': "Tunisia — Monastir",
  'tunisia-djerba': "Tunisia — Djerba",
  // Mediterranee Est (client 2026-11-03) : 11 pays de la liste client. Tunisie Est
  // distincte de la Tunisie de la Mediterranee Ouest (cle unique par region).
  'black-sea': 'Black Sea',
  'croatia': 'Croatia',
  'cyprus': 'Cyprus',
  'italy-east-coast': 'Italy – East Coast',
  'greece': 'Greece',
  'crete': 'Crete',
  'malta': 'Malta',
  'montenegro': 'Montenegro',
  'turkey': 'Turkey',
  'egypt': 'Egypt',
  'east-tunisia': 'Tunisia (East Med)',
  'east-med-emerging-destinations': 'Emerging Destinations',
  'black-sea-bulgaria': "Black Sea — Bulgaria",
  'black-sea-romania': "Black Sea — Romania",
  'black-sea-russia': "Black Sea — Russia",
  'black-sea-moldova': "Black Sea — Moldova",
  'croatia-dalmatian-coast': "Croatia — Dalmatian Coast",
  'croatia-split': "Croatia — Split",
  'croatia-dubrovnik': "Croatia — Dubrovnik",
  'croatia-kornati': "Croatia — Kornati",
  'cyprus-limassol': "Cyprus — Limassol",
  'cyprus-paphos': "Cyprus — Paphos",
  'cyprus-larnaca': "Cyprus — Larnaca",
  'italy-east-coast-venice': "East Italy — Venice",
  'italy-east-coast-adriatic-coast': "East Italy — Adriatic Coast",
  'greece-cyclades': "Greece — Cyclades",
  'greece-dodecanese': "Greece — Dodecanese",
  'greece-santorini': "Greece — Santorini",
  'greece-mykonos': "Greece — Mykonos",
  'greece-zakynthos': "Greece — Zakynthos",
  'greece-athens': "Greece — Athens",
  'malta-malta': "Malta — Malta",
  'malta-gozo': "Malta — Gozo",
  'malta-comino': "Malta — Comino",
  'montenegro-bay-of-kotor': "Montenegro — Bay of Kotor",
  'north-east-africa-alexandria-egypt': "North East Africa — Alexandria, Egypt",
  'north-east-africa-libya': "North East Africa — Libya",
  'north-east-africa-hammamet-tunisia': "North East Africa — Hammamet, Tunisia",
  'north-east-africa-tabarka-tunisia': "North East Africa — Tabarka, Tunisia",
  'north-east-africa-la-galite-tunisia': "North East Africa — La Galite, Tunisia",
  'turkey-bodrum': "Turkey — Bodrum",
  'turkey-marmaris': "Turkey — Marmaris",
  'turkey-fethiye': "Turkey — Fethiye",
  'turkey-dalyan': "Turkey — Dalyan",
  'east-med-emerging-destinations-vlore-albania': "Emerging Destinations — Vlorë, Albania",
  'east-med-emerging-destinations-himare-albania': "Emerging Destinations — Himarë, Albania",
  'east-med-emerging-destinations-sarande-albania': "Emerging Destinations — Sarandë, Albania",
  'east-med-emerging-destinations-ksamil-albania': "Emerging Destinations — Ksamil, Albania",
  'east-med-emerging-destinations-koper-slovenia': "Emerging Destinations — Koper, Slovenia",
  'east-med-emerging-destinations-adriatic-coast-slovenia': "Emerging Destinations — Adriatic Coast, Slovenia",
  // Ocean Indien (client 2026-11-03) : 8 regions de la liste client.
  'maldives': 'Maldives',
  'seychelles': 'Seychelles',
  'mascarene-islands': 'Mascarene Islands',
  'madagascar': 'Madagascar',
  'mozambique': 'Mozambique',
  'tanzania-east-africa': 'Tanzania / East Africa',
  'sri-lanka': 'Sri Lanka',
  'arabian-sea-gulf-of-oman': 'Arabian Sea / Gulf of Oman',
  // Arctique (client 2026-11-20) : les 14 cases de la page Arctic.
  'greenland': 'Greenland',
  'svalbard': 'Svalbard',
  'northern-norway': 'Northern Norway',
  'canadian-arctic': 'Canadian Arctic',
  'northwest-passage': 'Northwest Passage',
  'arctic-alaska': 'Arctic Alaska',
  'iceland': 'Iceland',
  'jan-mayen': 'Jan Mayen',
  'north-atlantic-extensions': 'North Atlantic Extensions',
  'russian-arctic': 'Russian Arctic — Special Enquiry',
  'alaska-yacht-charter': 'Alaska — Yacht Charter Confirmed',
  'canada-yacht-charter': 'Canada — Yacht Charter Confirmed',
  'arctic-canada-expedition': 'Arctic Canada — Expedition Only',
  'pacific-northwest-alaska-corridor': 'Pacific Northwest–Alaska Corridor',
  // Antarctique (client 2026-11-21).
  'antarctica-peninsula-region': 'Antarctica',
  'argentina': 'Argentina',
  'chile': 'Chile',
  'falkland-islands': 'Falkland Islands',
  'south-georgia-sandwich': 'South Georgia & the South Sandwich Islands',
  // Central America (client 2026-11-24) : les 14 groupes de « Destinations by Region ».
  'belize': 'Belize',
  'costa-rica-north-pacific': 'Costa Rica — North Pacific',
  'costa-rica-central-south-pacific': 'Costa Rica — Central & South Pacific',
  'panama-caribbean': 'Panama — Caribbean',
  'panama-pacific': 'Panama — Pacific',
  'honduras': 'Honduras',
  'guatemala': 'Guatemala',
  'nicaragua': 'Nicaragua',
  'el-salvador': 'El Salvador',
  'brazil-costa-verde': 'Brazil — Costa Verde',
  'brazil-rio-coast': 'Brazil — Rio de Janeiro Coast',
  'brazil-sao-paulo-coast': 'Brazil — São Paulo Coast',
  'brazil-bahia': 'Brazil — Bahia',
  'brazil-special-expeditions': 'Brazil — Special Expeditions',
  // South East Asia (client 2026-12-16) : les 3 cases de la page destination.
  'id-java': 'Java',
  'id-java-jakarta': 'Java — Jakarta',
  'id-java-yogyakarta': 'Java — Yogyakarta',
  'id-java-karimunjawa-islands': 'Java — Karimunjawa Islands',
  'id-kalimantan': 'Kalimantan',
  'id-kalimantan-derawan-islands': 'Kalimantan — Derawan Islands',
  'id-lesser-sunda-islands': 'Lesser Sunda Islands',
  'id-lesser-sunda-islands-bali': 'Lesser Sunda Islands — Bali',
  'id-lesser-sunda-islands-lombok': 'Lesser Sunda Islands — Lombok',
  'id-lesser-sunda-islands-gili-islands': 'Lesser Sunda Islands — Gili Islands',
  'id-lesser-sunda-islands-flores': 'Lesser Sunda Islands — Flores',
  'id-lesser-sunda-islands-komodo': 'Lesser Sunda Islands — Komodo',
  'id-lesser-sunda-islands-alor': 'Lesser Sunda Islands — Alor',
  'id-maluku-islands': 'Maluku Islands',
  'id-maluku-islands-ambon': 'Maluku Islands — Ambon',
  'id-maluku-islands-banda-islands': 'Maluku Islands — Banda Islands',
  'id-sulawesi': 'Sulawesi',
  'id-sulawesi-lembeh-strait': 'Sulawesi — Lembeh Strait',
  'id-sulawesi-togean-islands': 'Sulawesi — Togean Islands',
  'id-sulawesi-tana-toraja': 'Sulawesi — Tana Toraja',
  'id-sumatra': 'Sumatra',
  'id-sumatra-mentawai-islands': 'Sumatra — Mentawai Islands',
  'id-sumatra-banyak-islands': 'Sumatra — Banyak Islands',
  'id-western-new-guinea': 'Western New Guinea',
  'id-western-new-guinea-raja-ampat': 'Western New Guinea — Raja Ampat',
  'id-western-new-guinea-misool': 'Western New Guinea — Misool',
  'id-western-new-guinea-wayag': 'Western New Guinea — Wayag',
  'id-western-new-guinea-waisai': 'Western New Guinea — Waisai',
  'oc-melanesia': 'Melanesia',
  'oc-new-zealand': 'New Zealand',
  'oc-australia': 'Australia',
  'oc-polynesia': 'Polynesia',
  'oc-micronesia': 'Micronesia',
  'oc-melanesia-mamanucas-islands-fiji': "Melanesia — Mamanucas Islands, Fiji",
  'oc-melanesia-isle-of-pines-new-caledonia': "Melanesia — Isle of Pines, New Caledonia",
  'oc-melanesia-naviti-island-fiji': "Melanesia — Naviti Island, Fiji",
  'oc-melanesia-noumea-new-caledonia': "Melanesia — Nouméa, New Caledonia",
  'oc-new-zealand-auckland': "New Zealand — Auckland",
  'oc-new-zealand-white-island': "New Zealand — White Island",
  'oc-new-zealand-waitomo': "New Zealand — Waitomo",
  'oc-new-zealand-milford-sound': "New Zealand — Milford Sound",
  'oc-australia-new-south-wales': "New South Wales, Australia",
  'oc-australia-new-south-wales-melbourne': "New South Wales, Australia — Melbourne",
  'oc-australia-new-south-wales-sydney': "New South Wales, Australia — Sydney",
  'oc-australia-new-south-wales-tasmania': "New South Wales, Australia — Tasmania",
  'oc-australia-northern-territory': "Northern Territory, Australia",
  'oc-australia-northern-territory-darwin': "Northern Territory, Australia — Darwin",
  'oc-australia-northern-territory-uluru': "Northern Territory, Australia — Uluru",
  'oc-australia-northern-territory-kakadu': "Northern Territory, Australia — Kakadu",
  'oc-australia-queensland': "Queensland, Australia",
  'oc-australia-queensland-hamilton-island-whitsundays': "Queensland, Australia — Hamilton Island, Whitsundays",
  'oc-australia-queensland-burleigh-heads-gold-coast': "Queensland, Australia — Burleigh Heads, Gold Coast",
  'oc-australia-queensland-south-molle-island-whitsundays': "Queensland, Australia — South Molle Island, Whitsundays",
  'oc-australia-south-australia': "South Australia",
  'oc-australia-south-australia-adelaide': "South Australia — Adelaide",
  'oc-australia-south-australia-kangaroo-island': "South Australia — Kangaroo Island",
  'oc-australia-south-australia-eyre-peninsula': "South Australia — Eyre Peninsula",
  'oc-australia-west-australia': "West Australia",
  'oc-australia-west-australia-perth': "West Australia — Perth",
  'oc-australia-west-australia-exmouth': "West Australia — Exmouth",
  'oc-australia-west-australia-margaret-river': "West Australia — Margaret River",
  'oc-polynesia-bora-bora': "Polynesia — Bora Bora",
  'oc-polynesia-tahiti': "Polynesia — Tahiti",
  'oc-polynesia-moorea': "Polynesia — Moorea",
  'oc-micronesia-papua-new-guinea': "Micronesia — Papua New Guinea",
  'oc-micronesia-palau': "Micronesia — Palau",
  'oc-micronesia-pohnpei': "Micronesia — Pohnpei",
  'hawaii-oahu': "Hawaii — Oahu",
  'hawaii-maui': "Hawaii — Maui",
  'hawaii-kauai': "Hawaii — Kauai",
  'hawaii-big-island': "Hawaii — Big Island",
  'hawaii-lanai': "Hawaii — Lanai",
  'hawaii-molokai': "Hawaii — Molokai",
  'galapagos-ecuador-santa-cruz': "Galápagos — Ecuador — Santa Cruz",
  'galapagos-ecuador-isabela': "Galápagos — Ecuador — Isabela",
  'galapagos-ecuador-san-cristobal': "Galápagos — Ecuador — San Cristóbal",
  'galapagos-ecuador-fernandina': "Galápagos — Ecuador — Fernandina",
  'chile-easter-island': "Chile — Easter Island",
  'chile-easter-island-hanga-roa': "Chile — Easter Island — Hanga Roa",
  'chile-easter-island-anakena': "Chile — Easter Island — Anakena",
  'chile-patagonia-fjords': "Chile — Patagonia & Fjords",
  'chile-patagonia-fjords-cape-horn': "Chile — Patagonia & Fjords — Cape Horn",
  'chile-patagonia-fjords-tierra-del-fuego': "Chile — Patagonia & Fjords — Tierra del Fuego",
  'chile-patagonia-fjords-patagonian-channels': "Chile — Patagonia & Fjords — Patagonian channels",
  'colombia-pacific': "Colombia — Pacific",
  'colombia-pacific-bahia-solano': "Colombia — Pacific — Bahía Solano",
  'colombia-pacific-nuqui': "Colombia — Pacific — Nuquí",
  'colombia-pacific-gorgona': "Colombia — Pacific — Gorgona",
  'sea-philippines': 'Philippines',
  'sea-borneo': 'Borneo',
  'sea-thailand': 'Thailand',
  'sea-malaysia': 'Malaysia',
  'sea-vietnam': 'Vietnam',
  'sea-myanmar': 'Myanmar',
  'sea-philippines-palawan': 'Philippines — Palawan',
  'sea-philippines-el-nido': 'Philippines — El Nido',
  'sea-philippines-bacuit-bay': 'Philippines — Bacuit Bay',
  'sea-philippines-coron': 'Philippines — Coron',
  'sea-philippines-cebu': 'Philippines — Cebu',
  'sea-philippines-visayas': 'Philippines — Visayas',
  'sea-philippines-boracay': 'Philippines — Boracay',
  'sea-philippines-manila-bay': 'Philippines — Manila Bay',
  'sea-borneo-malaysian-borneo': 'Borneo — Malaysian Borneo',
  'sea-borneo-sabah-coast': 'Borneo — Sabah coast',
  'sea-borneo-sarawak-coast': 'Borneo — Sarawak coast',
  'sea-borneo-indonesian-borneo': 'Borneo — Indonesian Borneo',
  'sea-borneo-kalimantan': 'Borneo — Kalimantan',
  'sea-borneo-brunei-bay': 'Borneo — Brunei Bay',
  'sea-thailand-phuket': 'Thailand — Phuket',
  'sea-thailand-andaman-sea': 'Thailand — Andaman Sea',
  'sea-thailand-phang-nga-bay': 'Thailand — Phang Nga Bay',
  'sea-thailand-krabi': 'Thailand — Krabi',
  'sea-thailand-phi-phi': 'Thailand — Phi Phi',
  'sea-thailand-similan-islands': 'Thailand — Similan Islands',
  'sea-thailand-koh-samui': 'Thailand — Koh Samui',
  'sea-thailand-gulf-of-thailand': 'Thailand — Gulf of Thailand',
  'sea-malaysia-langkawi': 'Malaysia — Langkawi',
  'sea-malaysia-andaman-sea': 'Malaysia — Andaman Sea',
  'sea-malaysia-penang': 'Malaysia — Penang',
  'sea-malaysia-tioman': 'Malaysia — Tioman',
  'sea-malaysia-east-coast-islands': 'Malaysia — East Coast islands',
  'sea-malaysia-malaysian-borneo': 'Malaysia — Malaysian Borneo',
  'sea-vietnam-ha-long-bay': 'Vietnam — Ha Long Bay',
  'sea-vietnam-lan-ha-bay': 'Vietnam — Lan Ha Bay',
  'sea-vietnam-bai-tu-long-bay': 'Vietnam — Bai Tu Long Bay',
  'sea-vietnam-nha-trang': 'Vietnam — Nha Trang',
  'sea-vietnam-khanh-hoa': 'Vietnam — Khanh Hoa',
  'sea-vietnam-phu-quoc': 'Vietnam — Phu Quoc',
  'sea-vietnam-mekong-delta': 'Vietnam — Mekong Delta',
  'sea-myanmar-mergui-archipelago': 'Myanmar — Mergui Archipelago',
  'sea-myanmar-myeik': 'Myanmar — Myeik',
  'sea-myanmar-kawthaung': 'Myanmar — Kawthaung',
  'sea-myanmar-irrawaddy-delta': 'Myanmar — Irrawaddy Delta',
  // East Asia (client 2026-12-09) : 21 destinations du client (PDF « east-asia-yacht-charter-destinations »).
  'japan-okinawa-ryukyu': 'Japan — Okinawa & Ryukyu Islands',
  'japan-seto-inland-sea': 'Japan — Seto Inland Sea',
  'japan-tokyo-kanto': 'Japan — Tokyo & Kanto',
  'japan-kyushu': 'Japan — Kyushu',
  'japan-hokkaido': 'Japan — Hokkaido',
  'hong-kong-island-victoria-harbour': 'Hong Kong (SAR) — Hong Kong Island & Victoria Harbour',
  'hong-kong-sai-kung-eastern-waters': 'Hong Kong (SAR) — Sai Kung & Eastern Waters',
  'hong-kong-lantau-western-waters': 'Hong Kong (SAR) — Lantau & Western Waters',
  'hong-kong-lamma-southern-islands': 'Hong Kong (SAR) — Lamma & Southern Islands',
  'hong-kong-cross-boundary-routes': 'Hong Kong (SAR) — Cross-boundary Routes',
  'china-hainan-sanya': 'Mainland Southern China — Hainan — Sanya',
  'china-hainan-east-northeast': 'Mainland Southern China — Hainan — East & Northeast Coast',
  'china-guangdong-greater-bay-area': 'Mainland Southern China — Guangdong & Greater Bay Area',
  'china-macao-connection': 'Mainland Southern China — Macao Connection',
  'china-fujian-coast': 'Mainland Southern China — Fujian Coast',
  'taiwan-penghu': 'Taiwan — Penghu Islands',
  'taiwan-south-coast': 'Taiwan — Southern Coast',
  'taiwan-eastern-coast': 'Taiwan — Eastern Coast',
  'south-korea-jeju': 'South Korea — Jeju',
  'south-korea-southern-coast': 'South Korea — Southern Coast',
  'south-korea-yellow-sea': 'South Korea — Yellow Sea',
  // Anciennes sous-regions East Asia (2026-11-24), retirees de la liste : libelles gardes
  // pour les bateaux deja coches.
  'japan-tokyo-sagami-bay': 'Japan — Tokyo & Sagami Bay',
  'japan-ise-shima': 'Japan — Ise-Shima',
  'japan-kyushu-yakushima': 'Japan — Kyushu & Yakushima',
  'japan-okinawa-kerama': 'Japan — Okinawa & Kerama',
  'japan-southern-ryukyu': 'Japan — Southern Ryukyu Islands',
  'hong-kong-harbour-south-coast': 'Hong Kong — Harbour & South Coast',
  'hong-kong-sai-kung-geopark': 'Hong Kong — Sai Kung & Geopark',
  'hong-kong-western-islands': 'Hong Kong — Western Islands',
  'south-korea-busan-south-coast': 'South Korea — Busan & South Coast',
  'taiwan-north-coast': 'Taiwan — North Coast',
  'china-hainan': 'China — Hainan',
  // Pacific Ocean (client 2026-11-24) : les 27 groupes du client.
  'french-polynesia-society-islands': 'French Polynesia — Society Islands',
  'french-polynesia-tuamotu': 'French Polynesia — Tuamotu Islands',
  'french-polynesia-marquesas': 'French Polynesia — Marquesas Islands',
  'french-polynesia-austral': 'French Polynesia — Austral Islands',
  'fiji-mamanuca': 'Fiji — Mamanuca Islands',
  'fiji-yasawa': 'Fiji — Yasawa Islands',
  'fiji-main-islands-lau': 'Fiji — Main Islands & Lau Group',
  'tonga': 'Tonga',
  'cook-islands': 'Cook Islands',
  'samoa': 'Samoa',
  'new-caledonia-southern-lagoon': 'New Caledonia — Southern Lagoon',
  'new-caledonia-loyalty-islands': 'New Caledonia — Loyalty Islands',
  'vanuatu': 'Vanuatu',
  'solomon-islands': 'Solomon Islands',
  'papua-new-guinea': 'Papua New Guinea',
  'palau': 'Palau',
  'marshall-islands-expeditions': 'Marshall Islands — Special Expeditions',
  'kiribati-expeditions': 'Kiribati — Special Expeditions',
  'hawaii': 'Hawaii',
  'australia-queensland': 'Australia — Queensland',
  'australia-east-coast': 'Australia — East Coast',
  'new-zealand': 'New Zealand',
  'galapagos-ecuador': 'Galápagos — Ecuador',
  'mexican-pacific': 'Mexican Pacific',
  'us-pacific-coast': 'United States — Pacific Coast',
  'canada-pacific-coast': 'Canada — Pacific Coast',
  'alaska-pacific-coast': 'Alaska — Pacific Coast',
  // Golfe d'Oman (client 2026-11-24) : les 14 groupes du client.
  'oman-muscat-coastal-bays': 'Oman — Muscat & Coastal Bays',
  'oman-daymaniyat-islands': 'Oman — Daymaniyat Islands',
  'oman-musandam': 'Oman — Musandam',
  'oman-sur-eastern-coast': 'Oman — Sur & Eastern Coast',
  'oman-dhofar-southern-coast': 'Oman — Dhofar & Southern Coast',
  'uae-dubai': 'UAE — Dubai',
  'uae-abu-dhabi': 'UAE — Abu Dhabi',
  'uae-al-dhafra': 'UAE — Al Dhafra',
  'uae-ras-al-khaimah': 'UAE — Ras Al Khaimah',
  'uae-gulf-of-oman': 'UAE — Gulf of Oman',
  'qatar': 'Qatar',
  'bahrain': 'Bahrain',
  'kuwait': 'Kuwait',
  'saudi-arabia-gulf-coast': 'Saudi Arabia — Gulf Coast',
  // Europe du Nord (client 2026-12-08) : les 8 groupes du document du client.
  'ne-baltic-sea': 'Baltic Sea',
  'ne-british-isles': 'British Isles',
  'ne-greenland': 'Greenland',
  'ne-iberia': 'Iberia',
  'ne-iceland': 'Iceland',
  'ne-the-netherlands': 'The Netherlands',
  'ne-northern-france': 'Northern France',
  'ne-scandinavia': 'Scandinavia',
};

const SUB_REGIONS_BY_REGION = {
  caribbean: ['greater-antilles', 'leeward-islands', 'windward-islands', 'leeward-antilles', 'turks-caicos', 'trinidad-tobago', 'bvi', 'grand-cayman', 'emerging-destinations'],
  bahamas: ['nassau', 'grand-bahama', 'exumas', 'abacos', 'eleuthera', 'andros', 'bimini-berry', 'out-islands'],
  'north-america': ['east-coast-us', 'west-coast-us', 'washington-state', 'canada', 'miami', 'mexico'],
  'west-mediterranean': ['french-riviera-monaco', 'french-riviera-monaco-saint-tropez', 'french-riviera-monaco-sainte-maxime', 'french-riviera-monaco-cannes', 'french-riviera-monaco-antibes', 'french-riviera-monaco-juan-les-pins', 'french-riviera-monaco-nice', 'french-riviera-monaco-villefranche-sur-mer', 'french-riviera-monaco-cap-ferrat', 'french-riviera-monaco-beaulieu-sur-mer', 'french-riviera-monaco-monaco', 'south-of-france', 'south-of-france-cassis', 'south-of-france-la-ciotat', 'south-of-france-bandol', 'south-of-france-sanary-sur-mer', 'south-of-france-toulon', 'south-of-france-hyeres', 'south-of-france-giens-peninsula', 'south-of-france-porquerolles', 'south-of-france-cavalaire-sur-mer', 'south-of-france-cap-camarat', 'south-of-france-frejus', 'south-of-france-saint-raphael', 'south-of-france-gulf-of-saint-tropez', 'corsica', 'corsica-ajaccio', 'corsica-bonifacio', 'corsica-porto-vecchio', 'corsica-calvi', 'corsica-saint-florent', 'corsica-lavezzi-islands', 'corsica-scandola-nature-reserve', 'sardinia', 'sardinia-porto-cervo', 'sardinia-costa-smeralda', 'sardinia-olbia', 'sardinia-la-maddalena', 'sardinia-alghero', 'sardinia-cagliari', 'sardinia-villasimius', 'balearic-islands', 'balearic-islands-mallorca', 'balearic-islands-menorca', 'balearic-islands-ibiza', 'balearic-islands-formentera', 'spain-mainland', 'spain-mainland-costa-del-sol', 'spain-mainland-marbella', 'spain-mainland-puerto-banus', 'spain-mainland-barcelona', 'spain-mainland-costa-brava', 'spain-mainland-valencia', 'italian-riviera-liguria', 'italian-riviera-liguria-sanremo', 'italian-riviera-liguria-portofino', 'italian-riviera-liguria-santa-margherita-ligure', 'italian-riviera-liguria-genoa', 'italian-riviera-liguria-cinque-terre', 'tuscany', 'tuscany-elba', 'tuscany-giglio', 'tuscany-porto-ercole', 'tuscany-viareggio', 'lazio', 'lazio-rome-ostia', 'lazio-ponza', 'lazio-pontine-islands', 'campania', 'campania-naples', 'campania-sorrento', 'campania-capri', 'campania-ischia', 'campania-procida', 'amalfi-coast', 'amalfi-coast-amalfi', 'amalfi-coast-positano', 'amalfi-coast-ravello', 'amalfi-coast-salerno', 'sicily-islands', 'sicily-islands-palermo', 'sicily-islands-taormina', 'sicily-islands-syracuse', 'sicily-islands-aeolian-islands', 'sicily-islands-egadi-islands', 'sicily-islands-etna', 'gibraltar', 'gibraltar-bay-of-gibraltar', 'gibraltar-the-rock', 'gibraltar-la-linea', 'morocco', 'morocco-tangier', 'morocco-ceuta', 'morocco-ksar-es-seghir', 'morocco-al-hoceima', 'tunisia', 'tunisia-tunis', 'tunisia-hammamet', 'tunisia-sousse', 'tunisia-monastir', 'tunisia-djerba'],
  'east-mediterranean': ['black-sea', 'croatia', 'cyprus', 'italy-east-coast', 'greece', 'crete', 'malta', 'montenegro', 'turkey', 'egypt', 'east-tunisia', 'east-med-emerging-destinations', 'black-sea-bulgaria', 'black-sea-romania', 'black-sea-russia', 'black-sea-moldova', 'croatia-dalmatian-coast', 'croatia-split', 'croatia-dubrovnik', 'croatia-kornati', 'cyprus-limassol', 'cyprus-paphos', 'cyprus-larnaca', 'italy-east-coast-venice', 'italy-east-coast-adriatic-coast', 'greece-cyclades', 'greece-dodecanese', 'greece-santorini', 'greece-mykonos', 'greece-zakynthos', 'greece-athens', 'malta-malta', 'malta-gozo', 'malta-comino', 'montenegro-bay-of-kotor', 'north-east-africa-alexandria-egypt', 'north-east-africa-libya', 'north-east-africa-hammamet-tunisia', 'north-east-africa-tabarka-tunisia', 'north-east-africa-la-galite-tunisia', 'turkey-bodrum', 'turkey-marmaris', 'turkey-fethiye', 'turkey-dalyan', 'east-med-emerging-destinations-vlore-albania', 'east-med-emerging-destinations-himare-albania', 'east-med-emerging-destinations-sarande-albania', 'east-med-emerging-destinations-ksamil-albania', 'east-med-emerging-destinations-koper-slovenia', 'east-med-emerging-destinations-adriatic-coast-slovenia'],
  'indian-ocean': ['maldives', 'seychelles', 'mascarene-islands', 'madagascar', 'mozambique', 'tanzania-east-africa', 'sri-lanka', 'arabian-sea-gulf-of-oman'],
  antarctica: ['argentina', 'chile', 'antarctica-peninsula-region', 'falkland-islands', 'south-georgia-sandwich'],
  'central-america': ['belize', 'costa-rica-north-pacific', 'costa-rica-central-south-pacific', 'panama-caribbean', 'panama-pacific', 'honduras', 'guatemala', 'nicaragua', 'el-salvador', 'brazil-costa-verde', 'brazil-rio-coast', 'brazil-sao-paulo-coast', 'brazil-bahia', 'brazil-special-expeditions'],
  indonesia: ['id-java', 'id-java-jakarta', 'id-java-yogyakarta', 'id-java-karimunjawa-islands', 'id-kalimantan', 'id-kalimantan-derawan-islands', 'id-lesser-sunda-islands', 'id-lesser-sunda-islands-bali', 'id-lesser-sunda-islands-lombok', 'id-lesser-sunda-islands-gili-islands', 'id-lesser-sunda-islands-flores', 'id-lesser-sunda-islands-komodo', 'id-lesser-sunda-islands-alor', 'id-maluku-islands', 'id-maluku-islands-ambon', 'id-maluku-islands-banda-islands', 'id-sulawesi', 'id-sulawesi-lembeh-strait', 'id-sulawesi-togean-islands', 'id-sulawesi-tana-toraja', 'id-sumatra', 'id-sumatra-mentawai-islands', 'id-sumatra-banyak-islands', 'id-western-new-guinea', 'id-western-new-guinea-raja-ampat', 'id-western-new-guinea-misool', 'id-western-new-guinea-wayag', 'id-western-new-guinea-waisai'],
  oceania: ['oc-melanesia', 'oc-melanesia-mamanucas-islands-fiji', 'oc-melanesia-isle-of-pines-new-caledonia', 'oc-melanesia-naviti-island-fiji', 'oc-melanesia-noumea-new-caledonia', 'oc-new-zealand', 'oc-new-zealand-auckland', 'oc-new-zealand-white-island', 'oc-new-zealand-waitomo', 'oc-new-zealand-milford-sound', 'oc-australia', 'oc-australia-new-south-wales', 'oc-australia-new-south-wales-melbourne', 'oc-australia-new-south-wales-sydney', 'oc-australia-new-south-wales-tasmania', 'oc-australia-northern-territory', 'oc-australia-northern-territory-darwin', 'oc-australia-northern-territory-uluru', 'oc-australia-northern-territory-kakadu', 'oc-australia-queensland', 'oc-australia-queensland-hamilton-island-whitsundays', 'oc-australia-queensland-burleigh-heads-gold-coast', 'oc-australia-queensland-south-molle-island-whitsundays', 'oc-australia-south-australia', 'oc-australia-south-australia-adelaide', 'oc-australia-south-australia-kangaroo-island', 'oc-australia-south-australia-eyre-peninsula', 'oc-australia-west-australia', 'oc-australia-west-australia-perth', 'oc-australia-west-australia-exmouth', 'oc-australia-west-australia-margaret-river', 'oc-polynesia', 'oc-polynesia-bora-bora', 'oc-polynesia-tahiti', 'oc-polynesia-moorea', 'oc-micronesia', 'oc-micronesia-papua-new-guinea', 'oc-micronesia-palau', 'oc-micronesia-pohnpei'],
  'south-east-asia': ['sea-philippines', 'sea-philippines-palawan', 'sea-philippines-el-nido', 'sea-philippines-bacuit-bay', 'sea-philippines-coron', 'sea-philippines-cebu', 'sea-philippines-visayas', 'sea-philippines-boracay', 'sea-philippines-manila-bay', 'sea-borneo', 'sea-borneo-malaysian-borneo', 'sea-borneo-sabah-coast', 'sea-borneo-sarawak-coast', 'sea-borneo-indonesian-borneo', 'sea-borneo-kalimantan', 'sea-borneo-brunei-bay', 'sea-thailand', 'sea-thailand-phuket', 'sea-thailand-andaman-sea', 'sea-thailand-phang-nga-bay', 'sea-thailand-krabi', 'sea-thailand-phi-phi', 'sea-thailand-similan-islands', 'sea-thailand-koh-samui', 'sea-thailand-gulf-of-thailand', 'sea-malaysia', 'sea-malaysia-langkawi', 'sea-malaysia-andaman-sea', 'sea-malaysia-penang', 'sea-malaysia-tioman', 'sea-malaysia-east-coast-islands', 'sea-malaysia-malaysian-borneo', 'sea-vietnam', 'sea-vietnam-ha-long-bay', 'sea-vietnam-lan-ha-bay', 'sea-vietnam-bai-tu-long-bay', 'sea-vietnam-nha-trang', 'sea-vietnam-khanh-hoa', 'sea-vietnam-phu-quoc', 'sea-vietnam-mekong-delta', 'sea-myanmar', 'sea-myanmar-mergui-archipelago', 'sea-myanmar-myeik', 'sea-myanmar-kawthaung', 'sea-myanmar-irrawaddy-delta'],
  'east-asia': ['japan-okinawa-ryukyu', 'japan-seto-inland-sea', 'japan-tokyo-kanto', 'japan-kyushu', 'japan-hokkaido', 'hong-kong-island-victoria-harbour', 'hong-kong-sai-kung-eastern-waters', 'hong-kong-lantau-western-waters', 'hong-kong-lamma-southern-islands', 'hong-kong-cross-boundary-routes', 'china-hainan-sanya', 'china-hainan-east-northeast', 'china-guangdong-greater-bay-area', 'china-macao-connection', 'china-fujian-coast', 'taiwan-penghu', 'taiwan-south-coast', 'taiwan-eastern-coast', 'south-korea-jeju', 'south-korea-southern-coast', 'south-korea-yellow-sea'],
  'pacific-ocean': ['french-polynesia-society-islands', 'french-polynesia-tuamotu', 'french-polynesia-marquesas', 'french-polynesia-austral', 'fiji-mamanuca', 'fiji-yasawa', 'fiji-main-islands-lau', 'tonga', 'cook-islands', 'samoa', 'new-caledonia-southern-lagoon', 'new-caledonia-loyalty-islands', 'vanuatu', 'solomon-islands', 'papua-new-guinea', 'palau', 'marshall-islands-expeditions', 'kiribati-expeditions', 'hawaii', 'hawaii-oahu', 'hawaii-maui', 'hawaii-kauai', 'hawaii-big-island', 'hawaii-lanai', 'hawaii-molokai', 'australia-queensland', 'australia-east-coast', 'new-zealand', 'galapagos-ecuador', 'mexican-pacific', 'us-pacific-coast', 'canada-pacific-coast', 'alaska-pacific-coast', 'galapagos-ecuador-santa-cruz', 'galapagos-ecuador-isabela', 'galapagos-ecuador-san-cristobal', 'galapagos-ecuador-fernandina', 'chile-easter-island', 'chile-easter-island-hanga-roa', 'chile-easter-island-anakena', 'chile-patagonia-fjords', 'chile-patagonia-fjords-cape-horn', 'chile-patagonia-fjords-tierra-del-fuego', 'chile-patagonia-fjords-patagonian-channels', 'colombia-pacific', 'colombia-pacific-bahia-solano', 'colombia-pacific-nuqui', 'colombia-pacific-gorgona'],
  'arabian-gulf': ['oman-muscat-coastal-bays', 'oman-daymaniyat-islands', 'oman-musandam', 'oman-sur-eastern-coast', 'oman-dhofar-southern-coast', 'uae-dubai', 'uae-abu-dhabi', 'uae-al-dhafra', 'uae-ras-al-khaimah', 'uae-gulf-of-oman', 'qatar', 'bahrain', 'kuwait', 'saudi-arabia-gulf-coast'],
  'northern-europe': ['ne-baltic-sea', 'ne-british-isles', 'ne-greenland', 'ne-iberia', 'ne-iceland', 'ne-the-netherlands', 'ne-northern-france', 'ne-scandinavia'],
  arctic: ['greenland', 'svalbard', 'northern-norway', 'canadian-arctic', 'northwest-passage', 'arctic-alaska', 'iceland', 'jan-mayen', 'north-atlantic-extensions', 'russian-arctic', 'alaska-yacht-charter', 'canada-yacht-charter', 'arctic-canada-expedition', 'pacific-northwest-alaska-corridor'],
};

// Axe "Catégories charter" — indépendant des régions géo, multi-sélection.
// Un yacht peut appartenir à plusieurs catégories. 'Only for You' a des sous-catégories
// (clés préfixées 'only-for-you/...'). Les clés sont stockées à plat dans categories[].
const CHARTER_CATEGORIES = [
  // Liste definitive (client 2026-11-01), voir lib/adminCategories.js. Pets et Group =
  // cases « pets_allowed » / « groups_allowed » de la fiche. Sous-categories Only for You
  // toutes remises (client 2026-11-01).
  { id: 'only-for-couple', label: 'Only for Couple' },
  {
    id: 'only-for-you', label: 'Only for You',
    subs: [
      { id: 'only-for-you/classic-sailing-yacht', label: 'Classic Sailing Yacht' },
      { id: 'only-for-you/catamaran',             label: 'Catamaran' },
      { id: 'only-for-you/trimaran',              label: 'Trimaran' },
      { id: 'only-for-you/sport-classic',         label: 'Sport Classic Yacht' },
      { id: 'only-for-you/traditional',           label: 'Traditional Sailboat' },
      { id: 'only-for-you/regatta',               label: 'Sailboat Regatta' },
    ],
  },
  { id: 'last-minute',  label: 'Last Minute Charter' },
  { id: 'accessible',   label: 'Accessible Yacht Charter' },
  // Halal (client 2026-10-04) : listes « Halal-Friendly Yachts » des pages Halal.
  { id: 'halal',        label: 'Halal' },
  { id: 'fishing',      label: 'Fishing' },
  // Sport (client 2026-10-04) : flottes « Explore the ... Fleet » des pages Sports.
  { id: 'sport',        label: 'Sport Yacht' },
  { id: 'ghost',        label: 'Ghost' },
];

// Map clé → libellé lisible (sections + sous-catégories).
const CATEGORY_LABELS = CHARTER_CATEGORIES.reduce((acc, c) => {
  acc[c.id] = c.label;
  (c.subs || []).forEach((s) => { acc[s.id] = `${c.label} › ${s.label}`; });
  return acc;
}, {});

// Types de navire (mêmes clés que TYPE_MAP côté recherche Ankor, src/lib/yachts.js).
const TYPE_LABELS = {
  motor: 'Motor',
  sailing: 'Sailing',
  catamaran: 'Catamaran',
  gulet: 'Gulet',
  'power catamaran': 'Power Catamaran',
  classic: 'Classic',
  expedition: 'Expedition',
  'sport fishing': 'Sport fishing',
};

// Parse robuste d'une valeur categories venant de la BDD (JSONB array, string, ou null).
function parseCategories(raw) {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'string') {
    try { const v = JSON.parse(raw); return Array.isArray(v) ? v : []; } catch { return []; }
  }
  return [];
}

// Adapte une row BDD au format yacht-like utilisé par l'UI
function adaptYacht(s) {
  const parse = (raw) => {
    if (!raw) return {};
    if (typeof raw === 'string') {
      try { return JSON.parse(raw); } catch { return {}; }
    }
    return raw;
  };
  const light = parse(s.light_data);
  const cached = parse(s.cached_data);
  // Fiche modifiee (client 2026-10-02) : nom et photo modifies affiches aussi ici.
  const ov = normalizeOverrides(s.overrides);
  const heroRaw = ov.images?.[0] || light.hero_image || cached.images?.[0] || null;
  return {
    id: s.yacht_id,
    name: ov.name || s.yacht_name || light.name || cached.name,
    image: heroRaw ? getAnkorImageUrl(heroRaw, '320w') : '/placeholder.jpg',
    length: light.length || cached.length,
    guests: light.guests || cached.guests || cached.capacity,
    cabins: light.cabins || cached.cabins,
    year: light.year || cached.year,
    crew: light.crew || cached.crew,
    make: light.make || cached.make,
    region: s.region,
    sub_region: s.sub_region,
    // Multi-selection (client 2026-09-10) : listes, repli sur la valeur unique.
    regions: parseCategories(s.regions).length ? parseCategories(s.regions) : (s.region ? [s.region] : []),
    sub_regions: parseCategories(s.sub_regions).length ? parseCategories(s.sub_regions) : (s.sub_region ? [s.sub_region] : []),
    ankor_region: s.ankor_region,
    is_visible: s.is_visible !== false,
    is_featured: s.is_featured === true,
    custom_title: s.custom_title || '',
    custom_price: s.custom_price || '',
    custom_description: s.custom_description || '',
    categories: cleanCategories(parseCategories(s.categories)),
    // Suivi des envois + contact central agent (admin uniquement, client 2026-11-01).
    admin_extra: normalizeAdminExtra(s.admin_extra),
    handicaps: parseHandicaps(s.handicaps),
    pets_allowed: s.pets_allowed,
    groups_allowed: s.groups_allowed,
    water_toys: s.water_toys,
    extra_info: s.extra_info,
    // Prix par type de charter (valeur brute, voir lib/charterPrices.js).
    custom_pricing: s.custom_pricing ?? null,
    // Day Charter : case + anciens prix (repris dans l'onglet Day).
    day_charter: s.day_charter ?? null,
    // Modele tarifaire charter (client 2026-10-15), admin uniquement.
    charter_model: normalizeCharterModel(s.charter_model),
    overrides: ov,
  };
}

// Fiches de prix par type de charter : voir CharterPricesEditor.jsx (design calque).
const RATE_INPUT = 'w-full px-3 py-2 bg-[#2a2a30] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] text-sm focus:border-[#B03E00] outline-none';

// Day Charter : case a cocher ; cochee, le yacht apparait dans le parcours Day Charter
// du site. Ses prix sont ceux de l'onglet « Day Charter » ci-dessus (client 2026-10-31).
function DayCharterEditor({ value, onChange }) {
  return (
    <div className="bg-[#3a3b3f] rounded-lg p-3 space-y-2">
      <label className="flex items-center gap-2 text-sm cursor-pointer">
        <input type="checkbox" checked={!!value.enabled} onChange={(e) => onChange({ ...value, enabled: e.target.checked })} className="w-4 h-4 accent-[#B03E00]" />
        <span className="text-[#acb0cd] font-medium">Day Charter</span>
      </label>
      <p className="text-[#acb0cd]/60 text-xs">
        Cochée : le bateau apparaît dans la section Day Charter du site, avec les prix de l'onglet « Day Charter ».
      </p>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// FICHE BATEAU (client 2026-10-02) : toutes les informations du bateau,
// pre-remplies depuis Ankor / la saisie manuelle, modifiables.
// ════════════════════════════════════════════════════════════
function ChipListEditor({ label, items, onChange, placeholder }) {
  const [draft, setDraft] = useState('');
  const add = () => {
    const v = draft.trim();
    if (!v) return;
    onChange([...(items || []), v]);
    setDraft('');
  };
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/50 mb-1">{label}</label>
      {(items || []).length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {items.map((it, i) => (
            <span key={`${it}-${i}`} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-[#2a2a30] border border-[#C0C0C0]/30 text-[#acb0cd]">
              {it}
              <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i))} className="text-[#acb0cd]/60 hover:text-[#e3a892]">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="flex gap-2">
        <input type="text" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={placeholder}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }} className={RATE_INPUT} />
        <button type="button" onClick={add}
          className="px-3 py-2 rounded-lg border border-[#B03E00] text-[#B03E00] hover:bg-[#B03E00]/15 text-sm flex items-center gap-1 whitespace-nowrap">
          <Plus className="w-4 h-4" /> Ajouter
        </button>
      </div>
    </div>
  );
}

// Import depuis l'ordinateur (client 2026-10-29) : envoi direct vers Vercel Blob,
// l'adresse obtenue est ajoutee a la liste comme un lien.
async function uploadPhotos(files) {
  const { upload } = await import('@vercel/blob/client');
  const urls = [];
  for (const file of files) {
    const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-');
    const blob = await upload(`yachts/${safe}`, file, { access: 'public', handleUploadUrl: '/api/admin/upload' });
    urls.push(blob.url);
  }
  return urls;
}

function ImagesEditor({ images, onChange }) {
  const [draft, setDraft] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState('');
  const list = images || [];
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= list.length) return;
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  const add = () => {
    // radar.ankor.io demande d'etre connecte a Ankor : on enregistre l'adresse publique
    // api.ankor.io de la meme photo (client 2026-10-29).
    const v = draft.trim().replace(/^https:\/\/radar\.ankor\.io\/media\//, 'https://api.ankor.io/media/');
    if (!v) return;
    onChange([...list, v]);
    setDraft('');
  };
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/50 mb-1">Photos (la 1ère = photo principale)</label>
      <p className="text-[#acb0cd]/50 text-xs mb-2">Liens acceptés sur le site : photos Ankor (api, cdn ou radar.ankor.io), Unsplash, Firebase Storage, ou photos importées depuis l'ordinateur.</p>
      {list.length === 0 && <p className="text-[#acb0cd]/40 text-xs italic mb-2">Aucune photo.</p>}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-2">
        {list.map((src, i) => (
          <div key={`${src}-${i}`} className="relative rounded-lg overflow-hidden border border-[#C0C0C0]/20 bg-[#2a2a30]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getAnkorImageUrl(src, '320w') || src} alt="" className="w-full h-20 object-cover" />
            {i === 0 && <span className="absolute top-1 left-1 text-[9px] uppercase tracking-wider bg-[#B03E00] text-white rounded px-1">Principale</span>}
            {!isSupportedImage(src) && (
              <span className="absolute inset-x-1 top-6 text-[9px] leading-tight bg-black/80 text-[#e3a892] rounded px-1 py-0.5">Hébergeur non pris en charge : non affichée sur le site</span>
            )}
            <div className="flex justify-between bg-[#2a2a30]/90 text-[#acb0cd] text-xs">
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="px-2 py-0.5 disabled:opacity-30" title="Avancer">◀</button>
              <button type="button" onClick={() => onChange(list.filter((_, idx) => idx !== i))} className="px-2 py-0.5 hover:text-[#e3a892]" title="Retirer"><X className="w-3 h-3" /></button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === list.length - 1} className="px-2 py-0.5 disabled:opacity-30" title="Reculer">▶</button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input type="text" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="URL d'une photo"
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }} className={RATE_INPUT} />
        <button type="button" onClick={add}
          className="px-3 py-2 rounded-lg border border-[#B03E00] text-[#B03E00] hover:bg-[#B03E00]/15 text-sm flex items-center gap-1 whitespace-nowrap">
          <Plus className="w-4 h-4" /> Ajouter
        </button>
        <label className={`px-3 py-2 rounded-lg border border-[#C0C0C0]/40 text-[#acb0cd] hover:border-[#B03E00] hover:text-[#B03E00] text-sm flex items-center gap-1 whitespace-nowrap cursor-pointer ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
          {uploading ? 'Envoi…' : 'Importer depuis l\u2019ordinateur'}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple className="hidden"
            onChange={async (e) => {
              const files = Array.from(e.target.files || []);
              e.target.value = '';
              if (!files.length) return;
              setUploadErr('');
              setUploading(true);
              try {
                const urls = await uploadPhotos(files);
                onChange([...list, ...urls]);
              } catch (err) {
                console.error(err);
                setUploadErr("L'import a échoué. Vérifie que le stockage photos est bien relié au site.");
              } finally {
                setUploading(false);
              }
            }} />
        </label>
      </div>
      {uploadErr && <p className="text-[#e3a892] text-xs mt-2">{uploadErr}</p>}
    </div>
  );
}

function ToysEditor({ toys, onChange }) {
  const list = toys || [];
  const update = (i, patch) => onChange(list.map((t, idx) => (idx === i ? { ...t, ...patch } : t)));
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/50 mb-1">Water toys (nom + quantité)</label>
      <div className="space-y-2 mb-2">
        {list.map((t, i) => (
          <div key={i} className="grid grid-cols-[1fr_80px_auto] gap-2">
            <input type="text" value={t.label} onChange={(e) => update(i, { label: e.target.value })} className={RATE_INPUT} />
            <input type="text" inputMode="numeric" value={t.quantity || ''} onChange={(e) => update(i, { quantity: e.target.value })} placeholder="Qté" className={RATE_INPUT} />
            <button type="button" onClick={() => onChange(list.filter((_, idx) => idx !== i))} className="text-[#acb0cd]/60 hover:text-[#e3a892] px-1" title="Retirer">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => onChange([...list, { label: '', quantity: '' }])}
        className="px-3 py-2 rounded-lg border border-[#B03E00] text-[#B03E00] hover:bg-[#B03E00]/15 text-sm flex items-center gap-1">
        <Plus className="w-4 h-4" /> Ajouter un water toy
      </button>
    </div>
  );
}

function YachtInfoEditor({ info, source, onChange }) {
  const set = (patch) => onChange({ ...info, ...patch });
  const changed = (k) => source && JSON.stringify(info[k] ?? '') !== JSON.stringify(source[k] ?? '');
  const textFields = OVERRIDE_TEXT_FIELDS.filter(([k]) => k !== 'description');
  return (
    <div className="bg-[#3a3b3f] rounded-lg p-3 space-y-4">
      <p className="text-[#acb0cd]/60 text-xs">
        Informations reprises automatiquement du bateau (Ankor ou ajout manuel). Ce que tu modifies ici
        remplace l'information d'origine sur le site ; un champ modifié est marqué en orange.
      </p>
      <div className="grid sm:grid-cols-2 gap-2">
        {textFields.map(([k, label]) => (
          <div key={k}>
            <label className={`block text-[10px] uppercase tracking-wider mb-1 ${changed(k) ? 'text-[#B03E00]' : 'text-[#acb0cd]/50'}`}>
              {label}{changed(k) && ' · modifié'}
            </label>
            {k === 'type' ? (
              <select value={info.type || ''} onChange={(e) => set({ type: e.target.value })} className={RATE_INPUT}>
                <option value="">— Non renseigné —</option>
                {Object.entries(TYPE_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                {info.type && !TYPE_LABELS[info.type] && <option value={info.type}>{info.type}</option>}
              </select>
            ) : (
              <input type="text" value={info[k] ?? ''} onChange={(e) => set({ [k]: e.target.value })} className={RATE_INPUT} />
            )}
          </div>
        ))}
      </div>
      <div>
        <label className={`block text-[10px] uppercase tracking-wider mb-1 ${changed('description') ? 'text-[#B03E00]' : 'text-[#acb0cd]/50'}`}>
          Description{changed('description') && ' · modifiée'}
        </label>
        <textarea rows={5} value={info.description ?? ''} onChange={(e) => set({ description: e.target.value })}
          className={`${RATE_INPUT} resize-y`} />
      </div>
      <ImagesEditor images={info.images} onChange={(images) => set({ images })} />
      <ChipListEditor label="Équipements (Amenities)" items={info.amenities} onChange={(amenities) => set({ amenities })} placeholder="Ex : Jacuzzi" />
      <ChipListEditor label="Divertissements (Entertainment)" items={info.entertainment} onChange={(entertainment) => set({ entertainment })} placeholder="Ex : Satellite TV" />
      <ToysEditor toys={info.toys} onChange={(toys) => set({ toys })} />
      <ChipListEditor label="Tenders" items={info.tenders} onChange={(tenders) => set({ tenders })} placeholder="Ex : Williams 445" />
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// DASHBOARD
// ════════════════════════════════════════════════════════════
// ════════════════════════════════════════════════════════════
// ONGLET 1 — Recherche Ankor (vrai endpoint)
// ════════════════════════════════════════════════════════════
function AnkorSearchTab({ existingIds, onAdd }) {
  const [filters, setFilters] = useState({ search: '', type: '', destination: '' });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(null);
  // Le catalogue complet fait ~1 700 yachts : afficher tout d'un coup figeait
  // la page. On affiche par paquets de 60 (bouton « Afficher plus »).
  const PAGE = 60;
  const [shown, setShown] = useState(PAGE);
  const visible = results.slice(0, shown);

  const doSearch = async () => {
    setShown(PAGE);
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.type) params.set('type', filters.type);
      if (filters.destination) params.set('destination', filters.destination);
      const res = await fetch(`/api/admin/yachts/search?${params}`);
      const data = await res.json();
      let yachts = data.yachts || [];
      if (filters.search) {
        const q = filters.search.toLowerCase();
        yachts = yachts.filter(y => y.name?.toLowerCase().includes(q));
      }
      setResults(yachts);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  return (
    <div>
      <div className="bg-[#2a2a30] border border-[#C0C0C0]/20 rounded-2xl p-5 mb-4">
        <div className="flex items-start gap-3 mb-4">
          <Globe className="w-6 h-6 text-[#B03E00] shrink-0" />
          <div>
            <h3 className="trajan-regular text-base uppercase tracking-wider text-[#C0C0C0] mb-1">Recherche sur Ankor</h3>
            <p className="text-sm text-[#acb0cd]/70">
              Catalogue externe Ankor. Clique &laquo;&nbsp;Ajouter à ma BDD&nbsp;&raquo; pour importer un yacht en stock.
              Les yachts déjà en BDD sont marqués.
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-4 gap-3">
          <input
            type="text" value={filters.search} onChange={e => setFilters({ ...filters, search: e.target.value })}
            placeholder="Rechercher par nom…"
            className="sm:col-span-2 px-4 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-xl text-[#acb0cd] text-sm focus:border-[#B03E00] outline-none"
          />
          <select
            value={filters.destination} onChange={e => setFilters({ ...filters, destination: e.target.value })}
            className="px-4 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-xl text-[#acb0cd] text-sm"
          >
            <option value="">Toutes régions</option>
            {Object.entries(REGION_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button
            onClick={doSearch} disabled={loading}
            className="px-4 py-2 rounded-xl border-2 border-[#B03E00] bg-[#B03E00]/20 text-[#B03E00] hover:bg-[#B03E00]/30 disabled:opacity-50 text-sm uppercase tracking-wider font-medium flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Globe className="w-4 h-4" />}
            Rechercher
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {results.length === 0 && !loading && (
          <div className="text-center py-12 text-[#acb0cd]/50">Lance une recherche pour voir les yachts Ankor.</div>
        )}
        {loading && (
          <div className="text-center py-12 text-[#acb0cd]/70 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> Chargement du catalogue Ankor (environ 15 secondes)…
          </div>
        )}
        {results.length > 0 && !loading && (
          <div className="text-xs text-[#acb0cd]/60 px-1 pb-1">{results.length} yachts trouvés — {Math.min(shown, results.length)} affichés</div>
        )}
        {visible.map(yacht => {
          const inBdd = existingIds.has(yacht.id);
          const img = yacht.images?.[0] ? getAnkorImageUrl(yacht.images[0], '320w') : '/placeholder.jpg';
          return (
            <div key={yacht.id} className="flex items-center gap-3 p-3 rounded-xl border border-[#C0C0C0]/20 bg-[#2a2a30]">
              <Image src={img} alt={yacht.name} width={80} height={56} className="rounded-lg object-cover h-14" />
              <div className="flex-1 min-w-0">
                <h4 className="text-[#C0C0C0] font-medium truncate">{yacht.name}</h4>
                <div className="flex flex-wrap gap-3 text-xs text-[#acb0cd]/70 mt-1">
                  {yacht.length && <span>{yacht.length}</span>}
                  {yacht.guests && <span>{yacht.guests} guests</span>}
                  {yacht.pricePerHour && <span className="text-[#B03E00] font-bold">{yacht.pricePerHour}</span>}
                </div>
              </div>
              {inBdd ? (
                <span className="px-3 py-1.5 rounded-full bg-[#acb0cd]/10 border border-[#acb0cd]/30 text-[#acb0cd]/70 text-xs flex items-center gap-1.5">
                  <Check className="w-3 h-3" /> Déjà en BDD
                </span>
              ) : (
                <button
                  onClick={async () => { setAdding(yacht.id); await onAdd(yacht); setAdding(null); }}
                  disabled={adding === yacht.id}
                  className="px-4 py-2 rounded-xl border-2 border-[#B03E00] text-[#B03E00] hover:bg-[#B03E00]/10 disabled:opacity-50 text-xs uppercase tracking-wider font-medium flex items-center gap-1.5"
                >
                  {adding === yacht.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                  Ajouter à ma BDD
                </button>
              )}
            </div>
          );
        })}
        {shown < results.length && !loading && (
          <button
            onClick={() => setShown((n) => n + PAGE)}
            className="w-full mt-2 px-4 py-3 rounded-xl border border-[#C0C0C0]/30 text-[#acb0cd] hover:border-[#B03E00] hover:text-[#B03E00] text-sm uppercase tracking-wider"
          >
            Afficher plus ({results.length - shown} restants)
          </button>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// ONGLET — Ajout manuel (hors Ankor)
// ════════════════════════════════════════════════════════════
function slugify(s) {
  return (s || '')
    .toLowerCase()
    .normalize('NFD').replace(new RegExp('[̀-ͯ]', 'g'), '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// ── Cases a cocher Regions / Sous-regions (multi-selection) ──
// Le yacht apparait sur chaque region et sous-region cochee. Les sous-regions
// n'apparaissent que sous une region cochee qui en possede (Caraibes, Bahamas).
function RegionCheckboxes({ regions, subRegions, onChange }) {
  const toggleRegion = (id) => {
    const on = regions.includes(id);
    const nextRegions = on ? regions.filter((r) => r !== id) : [...regions, id];
    // Region decochee → ses sous-regions sont decochees aussi.
    const subsOfRegion = SUB_REGIONS_BY_REGION[id] || [];
    const nextSubs = on ? subRegions.filter((sr) => !subsOfRegion.includes(sr)) : subRegions;
    onChange(nextRegions, nextSubs);
  };
  const toggleSub = (id) => {
    onChange(regions, subRegions.includes(id) ? subRegions.filter((sr) => sr !== id) : [...subRegions, id]);
  };
  return (
    <div className="bg-[#3a3b3f] rounded-lg p-3 space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
        {Object.entries(REGION_LABELS).map(([id, label]) => {
          const on = regions.includes(id);
          const subs = SUB_REGIONS_BY_REGION[id] || [];
          return (
            <div key={id} className={subs.length && on ? 'sm:col-span-2' : ''}>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" checked={on} onChange={() => toggleRegion(id)} className="w-4 h-4 accent-[#B03E00]" />
                {/* Texte a la couleur de la region (client 2026-11-22). */}
                <span className={on ? 'font-semibold' : ''} style={{ color: regionColor(id) || '#acb0cd' }}>{label}</span>
              </label>
              {on && subs.length > 0 && (
                <div className="mt-1.5 mb-1 ml-6 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                  {subs.map((sid) => {
                    const son = subRegions.includes(sid);
                    return (
                      <label key={sid} className="flex items-center gap-2 text-xs cursor-pointer">
                        <input type="checkbox" checked={son} onChange={() => toggleSub(sid)} className="w-3.5 h-3.5 accent-[#B03E00]" />
                        <span className={son ? 'text-[#B03E00]' : 'text-[#acb0cd]/80'}>{SUB_REGION_LABELS[sid] || sid}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ManualAddTab({ onAdd }) {
  const emptyForm = {
    name: '', type: '', make: '', year: '', refit: '', location: '',
    length: '', guests: '', cabins: '', crew: '', price: '',
    description: '', images: '', regions: [], sub_regions: [],
    categories: [], handicaps: [],
    pets_allowed: false, groups_allowed: false, water_toys: false,
    extra_info: '', internal_notes: '',
  };
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const hasCategory = (id) => form.categories.includes(id);
  const toggleCategory = (id) => setForm((f) => ({
    ...f,
    categories: f.categories.includes(id) ? f.categories.filter((c) => c !== id) : [...f.categories, id],
  }));

  // ── Picker handicaps (catégorie → handicap, + bouton Ajouter) ──
  const [hCat, setHCat] = useState('');
  const [hType, setHType] = useState('');
  const hOptions = HANDICAPS_BY_CAT.find((c) => c.id === hCat)?.items || [];
  const addHandicap = () => {
    if (!hType || form.handicaps.includes(hType)) return;
    setForm((f) => ({ ...f, handicaps: [...f.handicaps, hType] }));
    setHType('');
  };
  const removeHandicap = (id) => setForm((f) => ({ ...f, handicaps: f.handicaps.filter((h) => h !== id) }));

  // Rien n'est obligatoire : un champ vide n'empêche jamais l'enregistrement.
  const submit = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const images = form.images.split('\n').map(s => s.trim()).filter(Boolean);
      const name = form.name.trim() || 'Navire sans nom';
      const yacht_id = `manual-${slugify(name) || 'yacht'}-${Date.now().toString(36)}`;
      await onAdd({
        yacht_id,
        yacht_name: name,
        type: form.type || null,
        make: form.make.trim() || null,
        year: form.year ? Number(form.year) : null,
        refit: form.refit ? Number(form.refit) : null,
        location: form.location.trim() || null,
        images,
        length: form.length.trim() || null,
        guests: form.guests ? Number(form.guests) : null,
        cabins: form.cabins ? Number(form.cabins) : null,
        crew: form.crew ? Number(form.crew) : null,
        price: form.price.trim() || null,
        description: form.description.trim() || null,
        region: form.regions[0] || null,
        sub_region: form.sub_regions[0] || null,
        regions: form.regions,
        sub_regions: form.sub_regions,
        categories: form.categories,
        handicaps: form.handicaps,
        pets_allowed: form.pets_allowed,
        groups_allowed: form.groups_allowed,
        water_toys: form.water_toys,
        extra_info: form.extra_info.trim() || null,
        internal_notes: form.internal_notes.trim() || null,
      });
      setForm(emptyForm);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="bg-[#2a2a30] border border-[#C0C0C0]/20 rounded-2xl p-5 mb-4">
        <div className="flex items-start gap-3 mb-4">
          <Plus className="w-6 h-6 text-[#B03E00] shrink-0" />
          <div>
            <h3 className="trajan-regular text-base uppercase tracking-wider text-[#C0C0C0] mb-1">Ajouter un navire manuellement</h3>
            <p className="text-sm text-[#acb0cd]/70">
              Pour un bateau hors catalogue Ankor. Tous les champs sont facultatifs — laisse vide ce que tu ne connais pas
              encore, tu pourras compléter plus tard. Il est créé « en stock » (masqué) — publie-le ensuite depuis
              l'onglet <strong>Mes bateaux en BDD</strong>.
            </p>
          </div>
        </div>

        {/* Identité */}
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Nom du navire</label>
            <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="Ex : Belle Étoile"
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Type de navire</label>
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd]">
              <option value="">— Non renseigné —</option>
              {Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Constructeur</label>
            <input type="text" value={form.make} onChange={e => setForm({ ...form, make: e.target.value })}
              placeholder="Ex : Sunseeker"
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Année de construction</label>
            <input type="number" min="1900" max="2100" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })}
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Année de refit</label>
            <input type="number" min="1900" max="2100" value={form.refit} onChange={e => setForm({ ...form, refit: e.target.value })}
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Port d'attache / Localisation</label>
            <input type="text" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}
              placeholder="Ex : Gustavia, St-Barthélemy"
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>
        </div>

        {/* Caractéristiques */}
        <div className="grid sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-[#C0C0C0]/10">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Longueur</label>
            <input type="text" value={form.length} onChange={e => setForm({ ...form, length: e.target.value })}
              placeholder="Ex : 24m"
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Prix affiché</label>
            <input type="text" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
              placeholder="Ex : 15 000 €/semaine"
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Invités</label>
            <input type="number" min="0" value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Cabines</label>
            <input type="number" min="0" value={form.cabins} onChange={e => setForm({ ...form, cabins: e.target.value })}
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Équipage</label>
            <input type="number" min="0" value={form.crew} onChange={e => setForm({ ...form, crew: e.target.value })}
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>
        </div>

        {/* Régions / sous-régions (multi-sélection) */}
        <div className="mt-3 pt-3 border-t border-[#C0C0C0]/10">
          <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-2">Régions et sous-régions</label>
          <RegionCheckboxes regions={form.regions} subRegions={form.sub_regions}
            onChange={(regions, sub_regions) => setForm((f) => ({ ...f, regions, sub_regions }))} />
        </div>

        {/* Description + photos */}
        <div className="grid sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-[#C0C0C0]/10">
          <div className="sm:col-span-2">
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Description</label>
            <textarea rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none resize-y" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Photos (une URL par ligne, la 1ère = photo principale)</label>
            <textarea rows={3} value={form.images} onChange={e => setForm({ ...form, images: e.target.value })}
              placeholder={'https://exemple.com/photo1.jpg\nhttps://exemple.com/photo2.jpg'}
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none resize-y" />
          </div>
        </div>

        {/* Catégories charter */}
        <div className="mt-3 pt-3 border-t border-[#C0C0C0]/10">
          <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-2">Catégories charter</label>
          <div className="bg-[#3a3b3f] rounded-lg p-3 space-y-3">
            {CHARTER_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={hasCategory(cat.id)} onChange={() => toggleCategory(cat.id)} className="w-4 h-4 accent-[#B03E00]" />
                  <span className={hasCategory(cat.id) ? 'text-[#B03E00] font-medium' : 'text-[#acb0cd]'}>{cat.label}</span>
                </label>
                {cat.subs && (
                  <div className="mt-2 ml-6 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                    {cat.subs.map((sub) => (
                      <label key={sub.id} className="flex items-center gap-2 text-xs cursor-pointer">
                        <input type="checkbox" checked={hasCategory(sub.id)} onChange={() => toggleCategory(sub.id)} className="w-3.5 h-3.5 accent-[#B03E00]" />
                        <span className={hasCategory(sub.id) ? 'text-[#B03E00]' : 'text-[#acb0cd]/80'}>{sub.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Handicaps accommodés */}
        <div className="mt-3">
          <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-2">Handicaps accommodés</label>
          <div className="bg-[#3a3b3f] rounded-lg p-3 space-y-3">
            <div className="grid sm:grid-cols-[1fr_1fr_auto] gap-2 items-end">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/50 mb-1">Catégorie</label>
                <select value={hCat} onChange={e => { setHCat(e.target.value); setHType(''); }}
                  className="w-full px-3 py-2 bg-[#2a2a30] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] text-sm">
                  <option value="">— Choisir —</option>
                  {HANDICAPS_BY_CAT.map(c => <option key={c.id} value={c.id}>{c.fr || c.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/50 mb-1">Handicap</label>
                <select value={hType} onChange={e => setHType(e.target.value)} disabled={!hCat}
                  className="w-full px-3 py-2 bg-[#2a2a30] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] text-sm disabled:opacity-40">
                  <option value="">— Choisir —</option>
                  {hOptions.map(h => <option key={h.id} value={h.id}>{h.fr || h.type}</option>)}
                </select>
              </div>
              <button type="button" onClick={addHandicap} disabled={!hType}
                className="px-4 py-2 rounded-lg border border-[#B03E00] text-[#B03E00] hover:bg-[#B03E00]/15 disabled:opacity-40 text-sm font-medium flex items-center gap-1 whitespace-nowrap">
                <Plus className="w-4 h-4" /> Ajouter
              </button>
            </div>
            {form.handicaps.length === 0 ? (
              <p className="text-[#acb0cd]/40 text-xs italic">Aucun handicap assigné.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {form.handicaps.map(id => (
                  <span key={id} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-[#B03E00]/15 border border-[#B03E00]/40 text-[#e3a892]">
                    {HANDICAP_LABELS[id] || id}
                    <button type="button" onClick={() => removeHandicap(id)} className="text-[#e3a892]/70 hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Options + notes internes */}
        <div className="mt-3 pt-3 border-t border-[#C0C0C0]/10">
          <div className="bg-[#3a3b3f] rounded-lg p-3 grid grid-cols-3 gap-2 mb-3">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={form.pets_allowed} onChange={e => setForm({ ...form, pets_allowed: e.target.checked })} className="w-4 h-4" />
              <span className="text-[#acb0cd]">Animaux</span>
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={form.groups_allowed} onChange={e => setForm({ ...form, groups_allowed: e.target.checked })} className="w-4 h-4" />
              <span className="text-[#acb0cd]">Groupes</span>
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={form.water_toys} onChange={e => setForm({ ...form, water_toys: e.target.checked })} className="w-4 h-4" />
              <span className="text-[#acb0cd]">Water toys</span>
            </label>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Infos additionnelles (public)</label>
              <textarea rows={2} value={form.extra_info} onChange={e => setForm({ ...form, extra_info: e.target.value })}
                className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none resize-y" />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Notes internes (usage admin uniquement)</label>
              <textarea rows={2} value={form.internal_notes} onChange={e => setForm({ ...form, internal_notes: e.target.value })}
                className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none resize-y" />
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <button onClick={submit} disabled={saving}
            className="px-6 py-2 rounded-xl border-2 border-[#B03E00] bg-[#B03E00]/20 text-[#B03E00] hover:bg-[#B03E00]/30 disabled:opacity-50 text-sm uppercase tracking-wider font-medium flex items-center gap-2">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            Ajouter en stock
          </button>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// ONGLET 2 — Catalogue BDD (toggle visible)
// ════════════════════════════════════════════════════════════
function EditModal({ yacht, onClose, onSave }) {
  const [form, setForm] = useState({
    custom_title: yacht.custom_title || '',
    custom_description: yacht.custom_description || '',
    custom_price: yacht.custom_price || '',
    regions: Array.isArray(yacht.regions) ? yacht.regions : (yacht.region ? [yacht.region] : []),
    sub_regions: Array.isArray(yacht.sub_regions) ? yacht.sub_regions : (yacht.sub_region ? [yacht.sub_region] : []),
    categories: Array.isArray(yacht.categories) ? yacht.categories : [],
    handicaps: Array.isArray(yacht.handicaps) ? yacht.handicaps : [],
    pets_allowed: !!yacht.pets_allowed,
    groups_allowed: !!yacht.groups_allowed,
    water_toys: !!yacht.water_toys,
    extra_info: yacht.extra_info || '',
    custom_pricing: pricesToForm(yacht.custom_pricing, yacht.day_charter),
    day_charter: { enabled: normalizeDayCharter(yacht.day_charter).enabled },
    charter_model: normalizeCharterModel(yacht.charter_model),
  });
  const [saving, setSaving] = useState(false);

  // ── Fiche bateau pre-remplie (client 2026-10-02) ──
  const [details, setDetails] = useState({ loading: true, error: false, source: null });
  const [info, setInfo] = useState(null);
  // Tarifs Ankor pre-remplis : n'ecrasent rien tant qu'ils ne sont pas modifies.
  const [pricingPrefilled, setPricingPrefilled] = useState(false);
  const [pricingTouched, setPricingTouched] = useState(false);
  const [rateFocus, setRateFocus] = useState(null);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/admin/yachts/details?yacht_id=${encodeURIComponent(yacht.id)}`);
        if (!res.ok) throw new Error(String(res.status));
        const data = await res.json();
        if (!alive) return;
        setDetails({ loading: false, error: false, source: data.source, availability: data.ankorAvailability || { rates: [], descriptions: [] } });
        setInfo(mergeSourceAndOverrides(data.source, data.overrides));
        const ankorTypes = data.ankorPrices && Object.keys(data.ankorPrices).length ? { version: 2, types: data.ankorPrices } : null;
        if (!hasAnyPrice(normalizeCharterPrices(yacht.custom_pricing, yacht.day_charter)) && (ankorTypes || (Array.isArray(data.ankorRates) && data.ankorRates.length))) {
          setForm((f) => ({ ...f, custom_pricing: pricesToForm(ankorTypes || data.ankorRates) }));
          setPricingPrefilled(true);
        }
      } catch (e) {
        if (alive) setDetails({ loading: false, error: true, source: null });
      }
    })();
    return () => { alive = false; };
  }, [yacht.id, yacht.custom_pricing, yacht.day_charter]);

  const hasCategory = (id) => form.categories.includes(id);
  const toggleCategory = (id) => setForm((f) => ({
    ...f,
    categories: f.categories.includes(id)
      ? f.categories.filter((c) => c !== id)
      : [...f.categories, id],
  }));

  // ── Picker handicaps (style région → sous-région : catégorie puis handicap, + bouton Ajouter) ──
  const [hCat, setHCat] = useState('');
  const [hType, setHType] = useState('');
  const hOptions = HANDICAPS_BY_CAT.find((c) => c.id === hCat)?.items || [];
  const addHandicap = () => {
    if (!hType || form.handicaps.includes(hType)) return;
    setForm((f) => ({ ...f, handicaps: [...f.handicaps, hType] }));
    setHType('');
  };
  const removeHandicap = (id) => setForm((f) => ({
    ...f,
    handicaps: f.handicaps.filter((h) => h !== id),
  }));

  const save = async () => {
    setSaving(true);
    // Les lignes incompletes (sans Title 1 ou sans prix) sont ignorees (lib/charterPrices.js).
    const updates = {
      ...form,
      custom_pricing: { version: 2, types: form.custom_pricing },
      day_charter: { enabled: !!form.day_charter.enabled },
      charter_model: normalizeCharterModel(form.charter_model),
    };
    // Tarifs Ankor seulement pre-remplis et non modifies : on ne touche a rien.
    if (pricingPrefilled && !pricingTouched) delete updates.custom_pricing;
    // Fiche : seuls les champs differents de l'origine sont enregistres.
    if (details.source && info) updates.overrides = diffOverrides(details.source, info);
    await onSave(yacht.id, updates);
    setSaving(false);
    onClose();
  };

  return (
    <div className="ovl open" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 760 }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 style={{ marginBottom: 0 }}>Modifier — {yacht.name}</h3>
          <button type="button" className="ic" onClick={onClose}>✕</button>
        </div>
        <div className="space-y-4">
          {/* Fiche bateau : toutes les informations, pre-remplies et modifiables */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-2">Informations du bateau</label>
            {details.loading && (
              <div className="bg-[#3a3b3f] rounded-lg p-3 text-sm text-[#acb0cd]/70 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" /> Chargement des informations du bateau…
              </div>
            )}
            {details.error && (
              <div className="bg-[#3a3b3f] rounded-lg p-3 text-sm text-[#e3a892]">
                Impossible de charger les informations du bateau. Les autres réglages restent modifiables.
              </div>
            )}
            {info && <YachtInfoEditor info={info} source={details.source} onChange={setInfo} />}
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Titre personnalisé</label>
            <input type="text" value={form.custom_title} onChange={e => setForm({ ...form, custom_title: e.target.value })}
              placeholder={yacht.name} className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Description FR</label>
            <textarea rows={3} value={form.custom_description} onChange={e => setForm({ ...form, custom_description: e.target.value })}
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none resize-y" />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Prix affiché</label>
            <input type="text" value={form.custom_price} onChange={e => setForm({ ...form, custom_price: e.target.value })}
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none" />
          </div>
          {/* Prix par type de charter (client 2026-10-31) → section « Charter Prices » de la fiche */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-2">Prix par type de charter</label>
            {pricingPrefilled && !pricingTouched && (
              <p className="text-[#acb0cd]/60 text-xs mb-2">
                Prix pré-remplis depuis Ankor. Tant que tu ne les modifies pas, rien ne change ; dès que tu en modifies un,
                ces prix remplacent ceux d'Ankor sur le site.
              </p>
            )}
            <CharterPricesEditor value={form.custom_pricing} onChange={(custom_pricing) => { setPricingTouched(true); setForm((f) => ({ ...f, custom_pricing })); }} focus={rateFocus} />
            <AvailabilityCard data={details.loading ? null : (details.availability || { rates: [], descriptions: [] })}
              prices={form.custom_pricing} onOpenRate={(type, index) => setRateFocus({ type, index, n: Date.now() })} />
          </div>
          {/* Day Charter : case seule (les prix sont dans l'onglet Day Charter ci-dessus) */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-2">Day Charter</label>
            <DayCharterEditor value={form.day_charter} onChange={(day_charter) => setForm((f) => ({ ...f, day_charter }))} />
          </div>
          {/* Modele tarifaire charter (client 2026-10-15) : admin uniquement, etape 1. */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-2">Modèle tarifaire charter</label>
            <CharterModelEditor value={form.charter_model} onChange={(charter_model) => setForm((f) => ({ ...f, charter_model }))} />
          </div>
          {/* Régions / sous-régions : cases à cocher, le yacht apparaît sur chaque zone cochée */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-2">Régions et sous-régions</label>
            <RegionCheckboxes regions={form.regions} subRegions={form.sub_regions}
              onChange={(regions, sub_regions) => setForm((f) => ({ ...f, regions, sub_regions }))} />
          </div>
          {/* Catégories charter (multi-sélection, indépendant des régions) */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-2">Catégories charter</label>
            <div className="bg-[#3a3b3f] rounded-lg p-3 space-y-3">
              {CHARTER_CATEGORIES.map((cat) => (
                <div key={cat.id}>
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="checkbox" checked={hasCategory(cat.id)} onChange={() => toggleCategory(cat.id)} className="w-4 h-4 accent-[#B03E00]" />
                    <span className={hasCategory(cat.id) ? 'text-[#B03E00] font-medium' : 'text-[#acb0cd]'}>{cat.label}</span>
                  </label>
                  {cat.subs && (
                    <div className="mt-2 ml-6 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                      {cat.subs.map((sub) => (
                        <label key={sub.id} className="flex items-center gap-2 text-xs cursor-pointer">
                          <input type="checkbox" checked={hasCategory(sub.id)} onChange={() => toggleCategory(sub.id)} className="w-3.5 h-3.5 accent-[#B03E00]" />
                          <span className={hasCategory(sub.id) ? 'text-[#B03E00]' : 'text-[#acb0cd]/80'}>{sub.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Handicaps accommodés — style région → sous-région : catégorie puis handicap, + bouton Ajouter */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-2">Handicaps accommodés</label>
            <div className="bg-[#3a3b3f] rounded-lg p-3 space-y-3">
              <div className="grid sm:grid-cols-[1fr_1fr_auto] gap-2 items-end">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/50 mb-1">Catégorie</label>
                  <select value={hCat} onChange={e => { setHCat(e.target.value); setHType(''); }}
                    className="w-full px-3 py-2 bg-[#2a2a30] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] text-sm">
                    <option value="">— Choisir —</option>
                    {HANDICAPS_BY_CAT.map(c => <option key={c.id} value={c.id}>{c.fr || c.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/50 mb-1">Handicap</label>
                  <select value={hType} onChange={e => setHType(e.target.value)} disabled={!hCat}
                    className="w-full px-3 py-2 bg-[#2a2a30] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] text-sm disabled:opacity-40">
                    <option value="">— Choisir —</option>
                    {hOptions.map(h => <option key={h.id} value={h.id}>{h.fr || h.type}</option>)}
                  </select>
                </div>
                <button type="button" onClick={addHandicap} disabled={!hType}
                  className="px-4 py-2 rounded-lg border border-[#B03E00] text-[#B03E00] hover:bg-[#B03E00]/15 disabled:opacity-40 text-sm font-medium flex items-center gap-1 whitespace-nowrap">
                  <Plus className="w-4 h-4" /> Ajouter
                </button>
              </div>
              {form.handicaps.length === 0 ? (
                <p className="text-[#acb0cd]/40 text-xs italic">Aucun handicap assigné.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {form.handicaps.map(id => (
                    <span key={id} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-[#B03E00]/15 border border-[#B03E00]/40 text-[#e3a892]">
                      {HANDICAP_LABELS[id] || id}
                      <button type="button" onClick={() => removeHandicap(id)} className="text-[#e3a892]/70 hover:text-white">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="bg-[#3a3b3f] rounded-lg p-3 grid grid-cols-3 gap-2">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={form.pets_allowed} onChange={e => setForm({ ...form, pets_allowed: e.target.checked })} className="w-4 h-4" />
              <span className="text-[#acb0cd]">Animaux</span>
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={form.groups_allowed} onChange={e => setForm({ ...form, groups_allowed: e.target.checked })} className="w-4 h-4" />
              <span className="text-[#acb0cd]">Groupes</span>
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={form.water_toys} onChange={e => setForm({ ...form, water_toys: e.target.checked })} className="w-4 h-4" />
              <span className="text-[#acb0cd]">Water toys</span>
            </label>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#acb0cd]/60 mb-1">Infos additionnelles</label>
            <textarea rows={2} value={form.extra_info} onChange={e => setForm({ ...form, extra_info: e.target.value })}
              className="w-full px-3 py-2 bg-[#3a3b3f] border border-[#C0C0C0]/30 rounded-lg text-[#acb0cd] focus:border-[#B03E00] outline-none resize-y" />
          </div>
        </div>
        <div className="mfoot" style={{ justifyContent: 'flex-end' }}>
          <div className="r">
            <button type="button" className="btn-sec" onClick={onClose}>Annuler</button>
            <button type="button" className="btn-primary" onClick={save} disabled={saving}>
              {saving ? 'Enregistrement…' : 'Enregistrer'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// COMPOSANT PRINCIPAL
// ════════════════════════════════════════════════════════════
export default function AdminYachtPanel({ initialSelections, initialStats }) {
  const [rawYachts, setRawYachts] = useState(initialSelections || []);
  const [activeTab, setActiveTab] = useState('bdd');
  const [editingYacht, setEditingYacht] = useState(null);
  const [activeAdmins, setActiveAdmins] = useState(1);

  // Corbeille (client 2026-11-03) : les bateaux mis a la corbeille sortent des listes.
  const allYachts = useMemo(() => rawYachts.map(adaptYacht), [rawYachts]);
  const yachts = useMemo(() => allYachts.filter((y) => !y.admin_extra?.trash), [allYachts]);
  const trashed = useMemo(() => allYachts.filter((y) => y.admin_extra?.trash)
    .sort((a, b) => String(b.admin_extra.trash.at).localeCompare(String(a.admin_extra.trash.at))), [allYachts]);
  const existingIds = useMemo(() => new Set(yachts.map(y => y.id)), [yachts]);

  // ── Heartbeat : ping toutes les 30s pour signaler qu'on est en ligne ──
  useEffect(() => {
    // Identifiant de PRESENCE, propre a l'onglet. Ce n'est PAS un secret et ce n'est
    // pas la session d'authentification : il sert uniquement a compter les admins en
    // ligne. La vraie session est le cookie HttpOnly, invisible d'ici.
    let presenceSessionId = sessionStorage.getItem('admin_presence_session_id');
    if (!presenceSessionId) {
      presenceSessionId = (crypto.randomUUID && crypto.randomUUID()) || `s-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      sessionStorage.setItem('admin_presence_session_id', presenceSessionId);
    }

    const ping = async () => {
      try {
        const res = await fetch('/api/admin/heartbeat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionToken: presenceSessionId }),
        });
        const data = await res.json();
        if (typeof data.activeCount === 'number') setActiveAdmins(data.activeCount);
      } catch (e) { /* silent */ }
    };

    ping(); // immédiat
    const interval = setInterval(ping, 30000);
    return () => clearInterval(interval);
  }, []);

  // Recharge depuis BDD après chaque action mutante
  const reload = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/yachts');
      const data = await res.json();
      setRawYachts(data.selections || []);
    } catch (e) { console.error('reload:', e); }
  }, []);

  const onAddFromAnkor = async (yacht) => {
    try {
      const res = await fetch('/api/admin/yachts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          yacht_id: yacht.id, yacht_name: yacht.name, cached_data: yacht,
        }),
      });
      if (res.ok) {
        await reload();
        // L'API met is_visible=true par défaut. On le met en stock (false) pour cohérence UX.
        await fetch('/api/admin/yachts', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'visibility', yacht_id: yacht.id, is_visible: false }),
        });
        await reload();
        alert(`${yacht.name} ajouté en stock. Va dans « Tous les yachts » pour le publier.`);
      } else {
        // Sans cette branche, un echec serveur ne produisait AUCUN retour visible :
        // le bouton paraissait mort. On remonte l'erreur comme sur l'ajout manuel.
        const err = await res.json().catch(() => ({}));
        alert(`Erreur lors de l'ajout de ${yacht.name} : ${err.error || res.status}`);
      }
    } catch (e) {
      console.error(e);
      alert(`Erreur réseau lors de l'ajout de ${yacht.name}.`);
    }
  };

  const onAddManual = async (data) => {
    try {
      const {
        yacht_id, yacht_name, type, make, year, refit, location,
        images, length, guests, cabins, crew, price, description,
        region, sub_region, categories, handicaps,
        pets_allowed, groups_allowed, water_toys, extra_info, internal_notes,
      } = data;
      const cached_data = {
        id: yacht_id, name: yacht_name, type, make, year, refit, location,
        images, length, guests, cabins, crew, price, description,
      };
      // Pas de ?token= : depuis a4638bb l'authentification passe par la session
      // signee HMAC en cookie httpOnly. La branche d'origine datait d'avant.
      const res = await fetch('/api/admin/yachts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          yacht_id, yacht_name, cached_data, region, sub_region,
          pets_allowed, groups_allowed, water_toys, extra_info,
        }),
      });
      if (res.ok) {
        // Champs non gérés par la création (uniquement via l'enrichissement) : catégories, handicaps, notes internes.
        await fetch('/api/admin/yachts', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'enrich', yacht_id, categories, handicaps, internal_notes }),
        });
        // Comme pour l'import Ankor : créé en stock, l'admin publie ensuite explicitement.
        await fetch('/api/admin/yachts', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'visibility', yacht_id, is_visible: false }),
        });
        await reload();
        alert(`${yacht_name} ajouté en stock. Va dans « Tous les yachts » pour le publier.`);
      } else {
        const err = await res.json().catch(() => ({}));
        alert(`Erreur lors de l'ajout : ${err.error || res.status}`);
      }
    } catch (e) {
      console.error(e);
      alert("Erreur réseau lors de l'ajout.");
    }
  };

  const onToggleVisible = async (y) => {
    try {
      await fetch('/api/admin/yachts', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'visibility', yacht_id: y.id, is_visible: !y.is_visible }),
      });
      setRawYachts(prev => prev.map(s => s.yacht_id === y.id ? { ...s, is_visible: !y.is_visible } : s));
    } catch (e) { console.error(e); }
  };

  const onToggleFeatured = async (y) => {
    try {
      await fetch('/api/admin/yachts', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'featured', yacht_id: y.id, is_featured: !y.is_featured }),
      });
      setRawYachts(prev => prev.map(s => s.yacht_id === y.id ? { ...s, is_featured: !y.is_featured } : s));
    } catch (e) { console.error(e); }
  };

  // Corbeille (client 2026-11-03) : confirmation, puis le bateau est cache et range dans
  // l'onglet « Corbeille » (restaurable). La suppression definitive se fait depuis la corbeille.
  const onDelete = async (y) => {
    if (!confirm(`Mettre ${y.name} à la corbeille ?\n\nIl sera retiré du site et des listes. Tu pourras le restaurer depuis l'onglet « Corbeille ».`)) return;
    try {
      const res = await fetch('/api/admin/yachts', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'trash', yacht_id: y.id }),
      });
      if (!res.ok) { alert(`Erreur lors de la mise à la corbeille de ${y.name}.`); return; }
      const data = await res.json();
      setRawYachts(prev => prev.map(s => s.yacht_id === y.id ? { ...s, is_visible: false, admin_extra: data.admin_extra } : s));
    } catch (e) { console.error(e); }
  };
  const onRestore = async (y) => {
    try {
      const res = await fetch('/api/admin/yachts', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'restore', yacht_id: y.id }),
      });
      if (!res.ok) { alert(`Erreur lors de la restauration de ${y.name}.`); return; }
      const data = await res.json();
      setRawYachts(prev => prev.map(s => s.yacht_id === y.id ? { ...s, is_visible: data.is_visible, admin_extra: data.admin_extra } : s));
    } catch (e) { console.error(e); }
  };
  const onDeleteForever = async (y) => {
    if (!confirm(`Supprimer définitivement ${y.name} ?\n\nCette action est irréversible.`)) return;
    try {
      await fetch(`/api/admin/yachts?yacht_id=${encodeURIComponent(y.id)}`, { method: 'DELETE' });
      setRawYachts(prev => prev.filter(s => s.yacht_id !== y.id));
    } catch (e) { console.error(e); }
  };

  const onSaveEdit = async (id, updates) => {
    try {
      await fetch('/api/admin/yachts', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'enrich', yacht_id: id, ...updates }),
      });
      setRawYachts(prev => prev.map(s => s.yacht_id === id
        ? { ...s, ...updates, region: (updates.regions && updates.regions[0]) || null, sub_region: (updates.sub_regions && updates.sub_regions[0]) || null }
        : s));
    } catch (e) { console.error(e); }
  };

  // Fiche detail : enregistrement (tarifs, categories, suivi des envois, contact CA).
  const onSaveFiche = async (id, patch) => {
    try {
      await fetch('/api/admin/yachts', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'enrich', yacht_id: id, ...patch }),
      });
      // Couleur + date du dernier enregistrement (client 2026-11-03), comme le serveur.
      const { saved_by, ...rest } = patch;
      setRawYachts(prev => prev.map(s => s.yacht_id === id ? {
        ...s, ...rest,
        admin_extra: { ...(s.admin_extra || {}), ...(rest.admin_extra || {}), trash: undefined, ...(saved_by ? { saved: { color: saved_by, at: new Date().toISOString() } } : {}) },
      } : s));
    } catch (e) { console.error(e); }
  };

  // KPI cliquable = filtre statut (comme le calque).
  const [stateFilter, setStateFilter] = useState('');
  const kpi = {
    all: yachts.length,
    pub: yachts.filter(y => y.is_visible).length,
    stock: yachts.filter(y => !y.is_visible).length,
    feat: yachts.filter(y => y.is_featured).length,
  };

  const TABS = [
    { id: 'ankor', n: '🌐 Catalogue Ankor', s: 'Import depuis le catalogue externe' },
    { id: 'manual', n: '+ Nouveau yacht', s: 'Navire hors catalogue Ankor' },
    { id: 'bdd', n: '📋 Tous les yachts', s: 'Gestion complète · publier / cacher' },
    { id: 'visible', n: 'Yachts publiés', s: 'Édition complète des publiés' },
    { id: 'trash', n: `🗑️ Corbeille (${trashed.length})`, s: 'Yachts supprimés · restaurer' },
  ];

  return (
    <div>
      <div className="session">
        {activeAdmins > 1
          ? <>👤 <b>{activeAdmins} sessions admin actives</b> en ce moment — attention à ne pas éditer le même yacht en simultané (le dernier qui sauvegarde écrase l'autre).</>
          : <>👤 1 session admin active (<b>toi</b>)</>}
      </div>

      {/* ===== KPI ===== */}
      <div className="kpis" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
        {[['all', 'yachts au total', ''], ['pub', 'visibles sur le site', 'pub'], ['stock', 'cachés au public', 'stock'], ['feat', 'mis en avant', 'feat']].map(([k, l, cls]) => (
          <div key={k} className={`kpi ${cls} ${(k === 'all' && !stateFilter) || stateFilter === k ? 'active' : ''}`}
            onClick={() => { setStateFilter(k === 'all' ? '' : k); if (activeTab !== 'bdd' && activeTab !== 'visible') setActiveTab('bdd'); }}>
            <div className="v">{kpi[k]}</div><div className="l">{l}</div>
          </div>
        ))}
      </div>

      {/* ===== TABS ===== */}
      <div className="tabs">
        {TABS.map(tab => (
          <div key={tab.id} className={`tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
            <div className="n">{tab.n}</div><div className="s">{tab.s}</div>
          </div>
        ))}
      </div>

      {(activeTab === 'ankor' || activeTab === 'manual') && (
        <div className="filters">
          {activeTab === 'ankor' && <AnkorSearchTab existingIds={existingIds} onAdd={onAddFromAnkor} />}
          {activeTab === 'manual' && <ManualAddTab onAdd={onAddManual} />}
        </div>
      )}
      {(activeTab === 'bdd' || activeTab === 'visible') && (
        <CatalogueView key={activeTab} yachts={yachts} pubOnly={activeTab === 'visible'}
          stateFilter={stateFilter} setStateFilter={setStateFilter}
          regionLabels={REGION_LABELS} subRegionLabels={SUB_REGION_LABELS} subRegionsByRegion={SUB_REGIONS_BY_REGION}
          onToggleVisible={onToggleVisible} onToggleFeatured={onToggleFeatured} onDelete={onDelete}
          onEdit={(y) => setEditingYacht(y)} onSaveFiche={onSaveFiche} />
      )}

      {activeTab === 'trash' && (
        <div className="filters">
          {trashed.length === 0 ? (
            <div className="note" style={{ padding: 20, textAlign: 'center' }}>La corbeille est vide.</div>
          ) : (
            <div className="twrap">
              <table>
                <thead><tr><th>Yacht Name</th><th>Mis à la corbeille</th><th>Avant</th><th>Actions</th></tr></thead>
                <tbody>
                  {trashed.map((y) => (
                    <tr key={y.id} className="mrow">
                      <td><div className="yname"><div className="ph" style={{ backgroundImage: `url("${y.image}")`, backgroundSize: 'cover', backgroundPosition: 'center' }} />{y.name}</div></td>
                      <td>{new Date(y.admin_extra.trash.at).toLocaleString('fr-CH', { dateStyle: 'short', timeStyle: 'short' })}</td>
                      <td>{y.admin_extra.trash.wasVisible ? 'Publié' : 'En stock'}</td>
                      <td>
                        <button type="button" className="btn-sec" onClick={() => onRestore(y)}>↩︎ Restaurer</button>{' '}
                        <button type="button" className="btn-sec" onClick={() => onDeleteForever(y)}>Supprimer définitivement</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {editingYacht && <EditModal yacht={editingYacht} onClose={() => setEditingYacht(null)} onSave={onSaveEdit} />}
    </div>
  );
}
