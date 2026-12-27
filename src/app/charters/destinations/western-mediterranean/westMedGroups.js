// Mediterranee Ouest — regions et sous-regions (liste du client « Destination_west_med.docx »,
// 2026-12-27, noms en anglais). Une case admin par region (existantes) et par sous-region
// (region « Méditerranée Ouest »). `zones` : [nom, lat, lng, cle admin] — positions approximatives
// (section « Destinations by Region »).
export const WEST_MED_REGIONS = [
  { key: 'french-riviera-monaco', name: "French Riviera & Monaco",
    zones: [["Saint-Tropez", 43.27, 6.64, 'french-riviera-monaco-saint-tropez'], ["Sainte-Maxime", 43.31, 6.64, 'french-riviera-monaco-sainte-maxime'], ["Cannes", 43.55, 7.02, 'french-riviera-monaco-cannes'], ["Antibes", 43.58, 7.12, 'french-riviera-monaco-antibes'], ["Juan-les-Pins", 43.57, 7.11, 'french-riviera-monaco-juan-les-pins'], ["Nice", 43.7, 7.27, 'french-riviera-monaco-nice'], ["Villefranche-sur-Mer", 43.7, 7.31, 'french-riviera-monaco-villefranche-sur-mer'], ["Cap Ferrat", 43.68, 7.33, 'french-riviera-monaco-cap-ferrat'], ["Beaulieu-sur-Mer", 43.71, 7.33, 'french-riviera-monaco-beaulieu-sur-mer'], ["Monaco", 43.73, 7.42, 'french-riviera-monaco-monaco']] },
  { key: 'south-of-france', name: "South of France",
    zones: [["Cassis", 43.21, 5.54, 'south-of-france-cassis'], ["La Ciotat", 43.17, 5.6, 'south-of-france-la-ciotat'], ["Bandol", 43.14, 5.75, 'south-of-france-bandol'], ["Sanary-sur-Mer", 43.12, 5.8, 'south-of-france-sanary-sur-mer'], ["Toulon", 43.12, 5.93, 'south-of-france-toulon'], ["Hyères", 43.12, 6.13, 'south-of-france-hyeres'], ["Giens Peninsula", 43.04, 6.13, 'south-of-france-giens-peninsula'], ["Porquerolles", 43.0, 6.2, 'south-of-france-porquerolles'], ["Cavalaire-sur-Mer", 43.17, 6.53, 'south-of-france-cavalaire-sur-mer'], ["Cap Camarat", 43.2, 6.68, 'south-of-france-cap-camarat'], ["Fréjus", 43.43, 6.74, 'south-of-france-frejus'], ["Saint-Raphaël", 43.42, 6.77, 'south-of-france-saint-raphael'], ["Gulf of Saint-Tropez", 43.28, 6.62, 'south-of-france-gulf-of-saint-tropez']] },
  { key: 'corsica', name: "Corsica",
    zones: [["Ajaccio", 41.92, 8.74, 'corsica-ajaccio'], ["Bonifacio", 41.39, 9.16, 'corsica-bonifacio'], ["Porto-Vecchio", 41.59, 9.28, 'corsica-porto-vecchio'], ["Calvi", 42.57, 8.76, 'corsica-calvi'], ["Saint-Florent", 42.68, 9.3, 'corsica-saint-florent'], ["Lavezzi Islands", 41.34, 9.25, 'corsica-lavezzi-islands'], ["Scandola Nature Reserve", 42.37, 8.55, 'corsica-scandola-nature-reserve']] },
  { key: 'sardinia', name: "Sardinia",
    zones: [["Porto Cervo", 41.13, 9.54, 'sardinia-porto-cervo'], ["Costa Smeralda", 41.1, 9.53, 'sardinia-costa-smeralda'], ["Olbia", 40.92, 9.5, 'sardinia-olbia'], ["La Maddalena", 41.21, 9.41, 'sardinia-la-maddalena'], ["Alghero", 40.56, 8.32, 'sardinia-alghero'], ["Cagliari", 39.22, 9.12, 'sardinia-cagliari'], ["Villasimius", 39.14, 9.52, 'sardinia-villasimius']] },
  { key: 'balearic-islands', name: "Balearic Islands",
    zones: [["Mallorca", 39.57, 2.65, 'balearic-islands-mallorca'], ["Menorca", 39.95, 4.11, 'balearic-islands-menorca'], ["Ibiza", 38.91, 1.43, 'balearic-islands-ibiza'], ["Formentera", 38.7, 1.45, 'balearic-islands-formentera']] },
  { key: 'spain-mainland', name: "Spain — Mainland",
    zones: [["Costa del Sol", 36.6, -4.6, 'spain-mainland-costa-del-sol'], ["Marbella", 36.51, -4.88, 'spain-mainland-marbella'], ["Puerto Banús", 36.49, -4.95, 'spain-mainland-puerto-banus'], ["Barcelona", 41.38, 2.18, 'spain-mainland-barcelona'], ["Costa Brava", 41.9, 3.2, 'spain-mainland-costa-brava'], ["Valencia", 39.47, -0.38, 'spain-mainland-valencia']] },
  { key: 'italian-riviera-liguria', name: "Italian Riviera — Liguria",
    zones: [["Sanremo", 43.82, 7.78, 'italian-riviera-liguria-sanremo'], ["Portofino", 44.3, 9.21, 'italian-riviera-liguria-portofino'], ["Santa Margherita Ligure", 44.33, 9.21, 'italian-riviera-liguria-santa-margherita-ligure'], ["Genoa", 44.41, 8.93, 'italian-riviera-liguria-genoa'], ["Cinque Terre", 44.13, 9.71, 'italian-riviera-liguria-cinque-terre']] },
  { key: 'tuscany', name: "Tuscany",
    zones: [["Elba", 42.78, 10.28, 'tuscany-elba'], ["Giglio", 42.36, 10.9, 'tuscany-giglio'], ["Porto Ercole", 42.4, 11.21, 'tuscany-porto-ercole'], ["Viareggio", 43.87, 10.25, 'tuscany-viareggio']] },
  { key: 'lazio', name: "Lazio",
    zones: [["Rome / Ostia", 41.73, 12.28, 'lazio-rome-ostia'], ["Ponza", 40.9, 12.96, 'lazio-ponza'], ["Pontine Islands", 40.9, 13.1, 'lazio-pontine-islands']] },
  { key: 'campania', name: "Campania",
    zones: [["Naples", 40.85, 14.27, 'campania-naples'], ["Sorrento", 40.63, 14.38, 'campania-sorrento'], ["Capri", 40.55, 14.24, 'campania-capri'], ["Ischia", 40.73, 13.91, 'campania-ischia'], ["Procida", 40.76, 14.02, 'campania-procida']] },
  { key: 'amalfi-coast', name: "Amalfi Coast",
    zones: [["Amalfi", 40.63, 14.6, 'amalfi-coast-amalfi'], ["Positano", 40.63, 14.48, 'amalfi-coast-positano'], ["Ravello", 40.65, 14.61, 'amalfi-coast-ravello'], ["Salerno", 40.68, 14.77, 'amalfi-coast-salerno']] },
  { key: 'sicily-islands', name: "Sicily & Islands",
    zones: [["Palermo", 38.12, 13.36, 'sicily-islands-palermo'], ["Taormina", 37.85, 15.29, 'sicily-islands-taormina'], ["Syracuse", 37.08, 15.29, 'sicily-islands-syracuse'], ["Aeolian Islands", 38.53, 14.9, 'sicily-islands-aeolian-islands'], ["Egadi Islands", 37.97, 12.2, 'sicily-islands-egadi-islands'], ["Etna", 37.75, 15.0, 'sicily-islands-etna']] },
  { key: 'gibraltar', name: "Gibraltar",
    zones: [["Bay of Gibraltar", 36.12, -5.4, 'gibraltar-bay-of-gibraltar'], ["The Rock", 36.14, -5.35, 'gibraltar-the-rock'], ["La Línea", 36.16, -5.35, 'gibraltar-la-linea']] },
  { key: 'morocco', name: "Morocco",
    zones: [["Tangier", 35.76, -5.83, 'morocco-tangier'], ["Ceuta", 35.89, -5.32, 'morocco-ceuta'], ["Ksar es-Seghir", 35.84, -5.56, 'morocco-ksar-es-seghir'], ["Al Hoceima", 35.25, -3.93, 'morocco-al-hoceima']] },
  { key: 'tunisia', name: "Tunisia",
    zones: [["Tunis", 36.81, 10.18, 'tunisia-tunis'], ["Hammamet", 36.4, 10.62, 'tunisia-hammamet'], ["Sousse", 35.83, 10.64, 'tunisia-sousse'], ["Monastir", 35.78, 10.83, 'tunisia-monastir'], ["Djerba", 33.81, 10.86, 'tunisia-djerba']] },
];

// Cases (client 2026-12-27) : photo floue puis reelle ; chaque case ouvre
// /charters/destinations/western-mediterranean/<slug> avec les bateaux de sa region et de ses sous-regions.
const D = '/media/client/2026-12-27/west-med-cards';
const card = (slug, name) => {
  const r = WEST_MED_REGIONS.find((x) => x.key === slug);
  return {
    slug, name, photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}-filtered.webp`,
    keys: [r.key, ...r.zones.map((z) => z[3])], places: r.zones.map((z) => [z[0]]),
  };
};
export const WEST_MED_GROUPS = [
  card('corsica', 'Corsica'),
  card('french-riviera-monaco', 'French Riviera & Monaco'),
  card('balearic-islands', 'Balearic Islands'),
  card('tunisia', 'Tunisia'),
  card('tuscany', 'Tuscany'),
  // 2e grille, juste en dessous (client 2026-12-27).
  card('amalfi-coast', 'Amalfi Coast'),
  card('spain-mainland', 'Spain — Mainland'),
  card('morocco', 'Morocco'),
  card('italian-riviera-liguria', 'Italian Riviera — Liguria'),
  card('sardinia', 'Sardinia'),
  // 3e grille, juste en dessous (client 2026-12-27).
  card('south-of-france', 'South of France'),
  card('lazio', 'Lazio'),
  card('sicily-islands', 'Sicily & Islands'),
  card('campania', 'Campania'),
  // Gibraltar : photo floue pas encore envoyee -> photo reelle en attendant.
  { ...card('gibraltar', 'Gibraltar'), photoFiltered: `${D}/gibraltar.webp` },
];
