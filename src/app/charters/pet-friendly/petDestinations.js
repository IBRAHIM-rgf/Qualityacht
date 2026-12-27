// ══ Pet-Friendly — pages par destination (client 2026-12-17) ══
// Meme page que /charters/pet-friendly/bahamas (hero, photo, 2 sections, Onboard Companions
// + planisphere), avec un titre, un sous-titre et un texte d'introduction propres a chaque
// destination. Les regles citees reprennent celles de la carte (_companions/entryRules.js).
// `item` = titre exact de la carte dans destinationsData.js (lien depuis /charters/pet-friendly).
// Caribbean et Bahamas ont leur propre page ; Antarctica n'a pas de lien (a venir).

export const PET_DESTINATIONS = [
  {
    slug: 'arctic', item: 'The Arctic', title: 'The Arctic',
    subtitle: 'Polar Waters, Side by Side',
    intro: 'Sailing among glaciers and fjords is all the more memorable with your companion on deck. In the Arctic, rules depend on the country you enter: Norway asks for a microchip, a rabies vaccination, health documents and, for dogs, a tapeworm treatment, while Canada requires a rabies vaccination certificate with no quarantine. We confirm every requirement for your route and prepare the paperwork before departure.',
  },
  {
    slug: 'central-america', item: 'Central America', title: 'Central America',
    subtitle: 'Tropical Coasts, Together',
    intro: 'From Caribbean reefs to Pacific coves, Central America is a natural playground for you and your pet. Each country sets its own entry rules: in Mexico, your pet is inspected on arrival at the port, and pets coming from outside the USA or Canada need a recent health certificate, a vaccination record and a parasite treatment. We check the requirements of every country on your itinerary and handle the formalities for you.',
  },
  {
    slug: 'east-asia', item: 'East Asia', title: 'East Asia',
    subtitle: 'Island Journeys, Never Apart',
    intro: 'East Asia rewards early planning, and traveling with a pet is no exception. Entry rules for dogs and cats vary from one country to the next and can include import permits, rabies titer tests and set waiting periods before arrival. Our team reviews the requirements for each port on your route well ahead of your charter, so your companion can sail with you without surprises.',
  },
  {
    slug: 'eastern-mediterranean', item: 'Eastern Mediterranean', title: 'Eastern Mediterranean',
    subtitle: 'Ancient Shores, Together',
    intro: 'Greek islands, the Croatian coast, Cyprus and Malta are all within reach with your companion on board. In EU countries, dogs and cats need an ISO microchip, a rabies vaccination and an EU pet passport or an animal health certificate, and yachts arriving from outside the EU must enter through an approved point of entry. Dogs entering Malta also need a tapeworm treatment. We take care of the documents and plan your arrival port accordingly.',
  },
  {
    slug: 'indian-ocean', item: 'Indian Ocean', title: 'Indian Ocean',
    subtitle: 'Remote Islands, Thoughtfully Planned',
    intro: 'The Indian Ocean calls for careful planning with pets on board. Mauritius requires an import permit requested at least 3 months in advance, the Seychelles impose an import permit, a rabies titer test and quarantine, and pets cannot be brought into the Maldives by yacht. We help you choose an itinerary where your companion is welcome and arrange every permit before you sail.',
  },
  {
    slug: 'indonesia', item: 'Indonesia', title: 'Indonesia',
    subtitle: 'An Archipelago, Explored Together',
    intro: 'With thousands of islands to explore, Indonesia offers endless anchorages to share with your companion. Rules for bringing dogs and cats in by yacht are strict and can include import permits, health certificates and rabies tests, so we review every requirement for your route well before your charter and coordinate with local authorities and vets on your behalf.',
  },
  {
    slug: 'north-america', item: 'North America', title: 'North America',
    subtitle: 'Coast to Coast, Together',
    intro: 'From New England to the Pacific Northwest, North America is one of the easiest regions to cruise with a pet. In the United States, dogs need a CDC Dog Import Form receipt, a microchip and a minimum age of 6 months. Canada requires a rabies vaccination certificate with no quarantine, and in Mexico your pet is inspected on arrival at the port. We prepare the documents for every border on your route.',
  },
  {
    slug: 'pacific-ocean', item: 'Pacific Ocean', title: 'Pacific Ocean',
    subtitle: 'Island Hopping, Carefully Planned',
    intro: 'The Pacific is breathtaking, and many of its islands protect their ecosystems with strict biosecurity rules. Hawaii and French Polynesia require quarantine or advance rabies titer tests, pets must stay confined on board in Vanuatu, Fiji no longer accepts cats and dogs arriving on vessels, and pets are forbidden in the Galápagos. We design an itinerary that keeps your companion with you and compliant at every stop.',
  },
  {
    slug: 'oman-gulf', item: 'Oman Gulf', title: 'Oman & The Gulf',
    subtitle: 'Desert Coasts, Together',
    intro: 'Dramatic fjords in Musandam and the calm waters off Dubai and Abu Dhabi are a memorable backdrop for you and your pet. Each Gulf country has its own import rules for dogs and cats, often including an import permit, a microchip and proof of rabies vaccination. We confirm the requirements for every port on your itinerary and handle the paperwork in advance.',
  },
  {
    slug: 'south-east-asia', item: 'South East Asia', title: 'South East Asia',
    subtitle: 'Warm Waters, Shared Moments',
    intro: 'Thailand, Malaysia, the Philippines and Vietnam each set their own rules for pets arriving by yacht, from import permits to health certificates and rabies tests. With the right preparation, your companion can share the warm waters and quiet bays with you. Our team checks every requirement for your route and arranges the documents before departure.',
  },
  {
    slug: 'western-mediterranean', item: 'Western Mediterranean', title: 'Western Mediterranean',
    subtitle: 'Riviera Days, Together',
    intro: 'The French Riviera, the Balearic Islands, Corsica, Sardinia and the Amalfi Coast are classic destinations to enjoy with your four-legged companion. In France, Spain, Italy and Monaco, dogs and cats need an ISO microchip, a rabies vaccination and an EU pet passport or an animal health certificate, and yachts arriving from outside the EU must enter through an approved point of entry. We handle the documents so you can simply enjoy the cruise.',
  },
  {
    slug: 'africa', item: 'Africa', title: 'Africa',
    subtitle: 'Wild Coasts, Together',
    intro: 'Africa’s coastlines are as varied as its wildlife, and so are the rules for bringing a pet on board. Requirements can include import permits, health certificates, rabies titer tests and quarantine depending on the country. Our team reviews the regulations for your itinerary well in advance and coordinates every formality, so your companion can travel with you in complete ease.',
  },
  {
    slug: 'northern-europe', item: 'Northern Europe', title: 'Northern Europe',
    subtitle: 'Fjords and Harbors, Together',
    intro: 'From the Baltic to the Norwegian fjords, Northern Europe is a welcoming region to cruise with a pet. EU countries and Norway ask for a microchip, a rabies vaccination and health documents, and dogs entering Finland and Norway also need a tapeworm treatment. Great Britain is the exception: on a private boat, pets may only arrive from Ireland or Northern Ireland. We plan your route and paperwork accordingly.',
  },
  {
    slug: 'oceania', item: 'Oceania', title: 'Oceania',
    subtitle: 'Southern Seas, Carefully Planned',
    intro: 'Oceania has some of the strictest biosecurity rules in the world. Dogs and cats arriving on a yacht cannot enter Australia without a valid import permit, pets must stay secured on board in New Zealand until biosecurity clearance, and Fiji no longer accepts cats and dogs arriving on vessels. We help you plan an itinerary that keeps your companion with you and fully compliant.',
  },
];

export const PET_DESTINATION_BY_SLUG = Object.fromEntries(PET_DESTINATIONS.map((d) => [d.slug, d]));
