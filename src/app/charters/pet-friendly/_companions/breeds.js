// ══ Pet-Friendly — races acceptees a bord (client 2026-12-09) ══
// Source : fichier client « animaux-yacht-qualityacht-v6.html ». Partage par toutes
// les pages Pet-Friendly de destination (composant PetCompanions).
// Pour modifier une race : changer la ligne ci-dessous. Le texte du dos peut aussi
// etre corrige depuis la page en mode administration (enregistre en base, prioritaire).
//
// minKg / maxKg servent aux filtres de poids : Small = max <= 5 kg,
// Medium = max <= 10 kg, Large = au-dela.

export const BREEDS = [
  { type: 'Dog', name: 'Chihuahua', minKg: 1.5, maxKg: 3, weight: '1.5 – 3 kg', coat: 'Short or long', height: '15 – 23 cm' },
  { type: 'Dog', name: 'Pomeranian', minKg: 1.4, maxKg: 3.2, weight: '1.4 – 3.2 kg', coat: 'Long, thick double coat', height: '18 – 24 cm' },
  { type: 'Dog', name: 'Yorkshire Terrier', minKg: 2, maxKg: 3.2, weight: '2 – 3.2 kg', coat: 'Long, silky', height: '18 – 23 cm' },
  { type: 'Dog', name: 'Maltese', minKg: 2, maxKg: 4, weight: '2 – 4 kg', coat: 'Long, silky, white', height: '20 – 25 cm' },
  { type: 'Dog', name: 'Miniature Dachshund', minKg: 4, maxKg: 6, weight: '4 – 6 kg', coat: 'Short, long or wire-haired', height: '13 – 25 cm' },
  { type: 'Dog', name: 'Bichon Frise', minKg: 5, maxKg: 8, weight: '5 – 8 kg', coat: 'Curly, dense', height: '23 – 30 cm' },
  { type: 'Dog', name: 'Jack Russell Terrier', minKg: 5, maxKg: 8, weight: '5 – 8 kg', coat: 'Short, smooth or rough', height: '25 – 30 cm' },
  { type: 'Dog', name: 'Pug', minKg: 6, maxKg: 8, weight: '6 – 8 kg', coat: 'Short, smooth', height: '25 – 33 cm' },
  { type: 'Dog', name: 'Shih Tzu', minKg: 4, maxKg: 7.5, weight: '4 – 7.5 kg', coat: 'Long, double coat', height: '20 – 28 cm' },
  { type: 'Dog', name: 'Cavalier King Charles Spaniel', minKg: 5.5, maxKg: 8, weight: '5.5 – 8 kg', coat: 'Medium-long, silky', height: '30 – 33 cm' },
  { type: 'Dog', name: 'Boston Terrier', minKg: 5, maxKg: 11, weight: '5 – 11 kg', coat: 'Short, smooth', height: '38 – 43 cm' },
  { type: 'Dog', name: 'French Bulldog', minKg: 8, maxKg: 14, weight: '8 – 14 kg', coat: 'Short, smooth', height: '27 – 35 cm' },
  { type: 'Dog', name: 'Portuguese Water Dog', minKg: 16, maxKg: 27, weight: '16 – 27 kg', coat: 'Curly or wavy, hypoallergenic', height: '43 – 57 cm' },
  { type: 'Dog', name: 'Labrador Retriever', minKg: 25, maxKg: 36, weight: '25 – 36 kg', coat: 'Short, dense, water-resistant', height: '54 – 62 cm' },
  { type: 'Cat', name: 'Abyssinian', minKg: 3, maxKg: 5, weight: '3 – 5 kg', coat: 'Short, fine', height: '23 – 28 cm' },
  { type: 'Cat', name: 'Siamese', minKg: 3, maxKg: 5.5, weight: '3 – 5.5 kg', coat: 'Short, fine', height: '23 – 30 cm' },
  { type: 'Cat', name: 'Burmese', minKg: 3.5, maxKg: 5.5, weight: '3.5 – 5.5 kg', coat: 'Short, satiny', height: '23 – 28 cm' },
  { type: 'Cat', name: 'Domestic Shorthair', minKg: 3.5, maxKg: 5.5, weight: '3.5 – 5.5 kg', coat: 'Short', height: '23 – 25 cm' },
  { type: 'Cat', name: 'American Shorthair', minKg: 3.5, maxKg: 7, weight: '3.5 – 7 kg', coat: 'Short, dense', height: '25 – 30 cm' },
  { type: 'Cat', name: 'Manx', minKg: 4, maxKg: 5.5, weight: '4 – 5.5 kg', coat: 'Short or long', height: '25 – 28 cm' },
  { type: 'Cat', name: 'Bengal', minKg: 4, maxKg: 7, weight: '4 – 7 kg', coat: 'Short, spotted', height: '25 – 33 cm' },
  { type: 'Cat', name: 'British Shorthair', minKg: 4, maxKg: 8, weight: '4 – 8 kg', coat: 'Short, very dense', height: '30 – 33 cm' },
  { type: 'Cat', name: 'Maine Coon', minKg: 4, maxKg: 11, weight: '4 – 8 kg (up to 11 kg)', coat: 'Medium-long to long', height: '25 – 41 cm' },
  { type: 'Cat', name: 'Norwegian Forest Cat', minKg: 4, maxKg: 9, weight: '4 – 9 kg', coat: 'Long, waterproof double coat', height: '25 – 30 cm' },
  { type: 'Cat', name: 'Ragdoll', minKg: 4.5, maxKg: 9, weight: '4.5 – 9 kg', coat: 'Medium-long, silky', height: '23 – 28 cm' },
];

export const SIZE_FILTERS = [
  { key: 'all', label: 'Any size' },
  { key: 's', label: 'Small · under 5 kg' },
  { key: 'm', label: 'Medium · 5–10 kg' },
  { key: 'l', label: 'Large · over 10 kg' },
];

export const sizeOf = (b) => (b.maxKg <= 5 ? 's' : b.maxKg <= 10 ? 'm' : 'l');

// Contacts du pied de page du site (Header.js).
export const CONTACT_EMAIL = 'info@qualityacht.ch';
export const CONTACT_WHATSAPP = '41767365781';
