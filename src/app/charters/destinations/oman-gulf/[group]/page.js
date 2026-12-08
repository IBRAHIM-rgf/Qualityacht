// /charters/destinations/oman-gulf/<groupe> — une page par groupe Oman & The Gulf
// (client 2026-12-08), meme modele que Northern Europe (SubregionClient), avec les
// bateaux publies de la sous-region (admin : « Golfe d'Oman » + sous-region).

import { notFound } from 'next/navigation';
import SubregionClient from '../../carabbean/_shared/SubregionClient';
import { OMAN_GULF_GROUPS, OMAN_GULF_COUNTRIES } from '../omanGulfGroups';
import { fetchVisibleYachtsForSubRegion } from '@/lib/yachts';

export const dynamic = 'force-dynamic';

// Cases du haut (UAE, Oman : plusieurs sous-regions) puis destinations (une sous-region).
const findGroup = (slug) => OMAN_GULF_COUNTRIES.find((g) => g.slug === slug)
  || OMAN_GULF_GROUPS.find((g) => g.slug === slug) || null;

export async function generateMetadata({ params }) {
  const { group: slug } = await params;
  const g = findGroup(slug);
  return g ? {
    title: `${g.name} — Gulf Yacht Charter | Qualityacht`,
    description: `Private yacht charters in ${g.name}. Browse the yachts available and request a quote for your dates.`,
  } : {};
}

export default async function OmanGulfGroupPage({ params }) {
  const { group: slug } = await params;
  const g = findGroup(slug);
  if (!g) notFound();
  const config = {
    name: g.name,
    heroImage: g.photo,
    heroImageOriginal: g.photo,
    topIslands: g.places.slice(0, 6),
    fleetTitle: 'Yachts in Oman & The Gulf',
    hideCaribbeanDestination: true,
    guideArticle: '',
    titleLgClass: g.name.length > 20 ? 'lg:text-5xl' : 'lg:text-7xl',
  };
  try {
    // Une ou plusieurs sous-regions par page : bateaux reunis, sans doublon.
    const lists = await Promise.all((g.keys || [g.key]).map((k) => fetchVisibleYachtsForSubRegion('arabian-gulf', k)));
    const seen = new Set();
    const yachts = lists.flatMap((l) => l.yachts || []).filter((y) => !seen.has(y.id) && seen.add(y.id));
    return <SubregionClient {...config} initialData={yachts} totalYachts={yachts.length} />;
  } catch (error) {
    console.error('Oman Gulf group page error:', error);
    return <SubregionClient {...config} initialData={[]} totalYachts={0} />;
  }
}
