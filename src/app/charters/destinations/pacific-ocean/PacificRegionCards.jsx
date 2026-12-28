'use client';

// Cases « Pacific Ocean » (client 2026-12-28) : grille 12 colonnes, espace 4 px, sans case vide.
//   Ligne 1 : Hawaii | Galapagos (6/12, rectangles)
//   Ligne 2 : Easter Island (4/12, carre) | Colombia (8/12, rectangle)
// Telephone : 1 colonne.
// Photo floue au repos puis reelle (systeme des autres grilles). La case ouvre la page de ses bateaux.
import { CloudSection, RevealBlock, DestCard } from '../caribbean-v15/CaribbeanV15Base';
import { PACIFIC_GROUPS } from './pacificGroups';

const LAYOUT = {
  hawaii: { span: 'md:col-span-6', size: 'aspect-[2/1]' },
  'galapagos-ecuador': { span: 'md:col-span-6', size: 'aspect-[2/1]' },
  'colombia-pacific': { span: 'md:col-span-8', size: 'aspect-[2/1]' },
  'chile-easter-island': { span: 'md:col-span-4', size: 'aspect-[2/1] md:aspect-square' },
};

export default function PacificRegionCards() {
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Explore" title="Pacific Ocean" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-1 bg-[#1a1d21]">
            {PACIFIC_GROUPS.map((g, i) => (
              <div key={g.slug} className={LAYOUT[g.slug].span}>
                <DestCard index={i} name={g.name} sizeClass={`w-full ${LAYOUT[g.slug].size}`}
                  image={g.photoFiltered} imageOld={g.photo}
                  href={`/charters/destinations/pacific-ocean/${g.slug}`} />
              </div>
            ))}
          </div>
        </div>
      </CloudSection>
    </>
  );
}
