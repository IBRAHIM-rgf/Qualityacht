// Cases « Oceania » (client 2026-12-20) : chaque case ouvre /charters/destinations/oceania/<slug>,
// avec les bateaux publies de sa sous-region (admin : region « Océanie » + sous-region `keys`).
// Module sans 'use client' : partage avec les pages serveur.

const D = '/media/client/2026-12-20/oceania-cards';
const ph = (slug) => ({ photo: `${D}/${slug}.webp`, photoFiltered: `${D}/${slug}-filtered.webp` });

// Oceanie — regions et sous-regions (liste du client « oceania_dest.docx », 2026-12-22). Une case
// admin par region et par sous-region (region « Océanie »). `places` : [nom, lat, lng] — positions
// approximatives (section « Destinations by Region »). Les 5 regions d'Australie vont dans la case Australia.
export const OCEANIA_REGIONS = [
  { card: "melanesia", name: "Melanesia", key: "oc-melanesia",
    zones: [["Mamanucas Islands, Fiji", -17.67, 177.08, "oc-melanesia-mamanucas-islands-fiji"], ["Isle of Pines, New Caledonia", -22.6, 167.48, "oc-melanesia-isle-of-pines-new-caledonia"], ["Naviti Island, Fiji", -17.12, 177.25, "oc-melanesia-naviti-island-fiji"], ["Nouméa, New Caledonia", -22.27, 166.45, "oc-melanesia-noumea-new-caledonia"]] },
  { card: "micronesia", name: "Micronesia", key: "oc-micronesia",
    zones: [["Papua New Guinea", -9.44, 147.18, "oc-micronesia-papua-new-guinea"], ["Palau", 7.5, 134.62, "oc-micronesia-palau"], ["Pohnpei", 6.88, 158.22, "oc-micronesia-pohnpei"]] },
  { card: "australia", name: "New South Wales, Australia", key: "oc-australia-new-south-wales",
    zones: [["Melbourne", -37.81, 144.96, "oc-australia-new-south-wales-melbourne"], ["Sydney", -33.87, 151.21, "oc-australia-new-south-wales-sydney"], ["Tasmania", -42.88, 147.33, "oc-australia-new-south-wales-tasmania"]] },
  { card: "new-zealand", name: "New Zealand", key: "oc-new-zealand",
    zones: [["Auckland", -36.85, 174.76, "oc-new-zealand-auckland"], ["White Island", -37.52, 177.18, "oc-new-zealand-white-island"], ["Waitomo", -38.26, 175.1, "oc-new-zealand-waitomo"], ["Milford Sound", -44.67, 167.93, "oc-new-zealand-milford-sound"]] },
  { card: "australia", name: "Northern Territory, Australia", key: "oc-australia-northern-territory",
    zones: [["Darwin", -12.46, 130.84, "oc-australia-northern-territory-darwin"], ["Uluru", -25.34, 131.04, "oc-australia-northern-territory-uluru"], ["Kakadu", -12.68, 132.82, "oc-australia-northern-territory-kakadu"]] },
  { card: "polynesia", name: "Polynesia", key: "oc-polynesia",
    zones: [["Bora Bora", -16.5, -151.74, "oc-polynesia-bora-bora"], ["Tahiti", -17.65, -149.43, "oc-polynesia-tahiti"], ["Moorea", -17.54, -149.83, "oc-polynesia-moorea"]] },
  { card: "australia", name: "Queensland, Australia", key: "oc-australia-queensland",
    zones: [["Hamilton Island, Whitsundays", -20.35, 148.95, "oc-australia-queensland-hamilton-island-whitsundays"], ["Burleigh Heads, Gold Coast", -28.09, 153.45, "oc-australia-queensland-burleigh-heads-gold-coast"], ["South Molle Island, Whitsundays", -20.26, 148.83, "oc-australia-queensland-south-molle-island-whitsundays"]] },
  { card: "australia", name: "South Australia", key: "oc-australia-south-australia",
    zones: [["Adelaide", -34.93, 138.6, "oc-australia-south-australia-adelaide"], ["Kangaroo Island", -35.8, 137.21, "oc-australia-south-australia-kangaroo-island"], ["Eyre Peninsula", -33.5, 135.8, "oc-australia-south-australia-eyre-peninsula"]] },
  { card: "australia", name: "West Australia", key: "oc-australia-west-australia",
    zones: [["Perth", -31.95, 115.86, "oc-australia-west-australia-perth"], ["Exmouth", -21.93, 114.13, "oc-australia-west-australia-exmouth"], ["Margaret River", -33.95, 115.08, "oc-australia-west-australia-margaret-river"]] },
  { card: "hawaii", name: "Hawaii", key: "oc-hawaii",
    zones: [["Oahu", 21.47, -157.98, "oc-hawaii-oahu"], ["Maui", 20.8, -156.33, "oc-hawaii-maui"], ["Kauai", 22.06, -159.5, "oc-hawaii-kauai"], ["Big Island", 19.6, -155.52, "oc-hawaii-big-island"], ["Lanai", 20.83, -156.92, "oc-hawaii-lanai"], ["Molokai", 21.13, -157.02, "oc-hawaii-molokai"]] },
];

// Nom court d'une region d'Australie pour le hero de la case Australia (« Queensland »).
const shortName = (n) => n.replace(/, Australia$/, '');

// Cases : bateaux de la case, de ses regions et de leurs sous-regions ; hero = sous-regions
// (Australia : ses 5 regions).
const card = (slug, name) => {
  const regs = OCEANIA_REGIONS.filter((r) => r.card === slug);
  const keys = [`oc-${slug}`, ...regs.flatMap((r) => [r.key, ...r.zones.map((z) => z[3])])];
  const places = regs.length > 1 ? regs.map((r) => [shortName(r.name)]) : regs.flatMap((r) => r.zones.map((z) => [z[0]]));
  return { slug, name, ...ph(slug), keys: [...new Set(keys)], places };
};

export const OCEANIA_GROUPS = [
  card('melanesia', 'Melanesia'),
  card('new-zealand', 'New Zealand'),
  card('australia', 'Australia'),
  card('polynesia', 'Polynesia'),
  card('micronesia', 'Micronesia'),
  card('hawaii', 'Hawaii'),
];
