'use client';

// Cases « Oceania » (client 2026-12-20) : 6 cases, grille 12 colonnes, espace 4 px, fond #1a1d21,
// sans case vide.
//   Ligne 1 : Melanesia (6/12, rectangle) | New Zealand (6/12, rectangle)
//   Ligne 2 : Australia (12/12, rectangle)
//   Ligne 3 : Polynesia | Micronesia | Hawaii (4/12, carres)
// Photo floue au repos puis reelle (systeme des autres grilles), nom en bas a gauche.
// Telephone : 1 colonne. Chaque case ouvre sa page avec les bateaux de la sous-region.
import { CloudSection, RevealBlock, DestCard } from '../caribbean-v15/CaribbeanV15Base';
import { OCEANIA_GROUPS } from './oceaniaGroups';

const SQUARE = 'aspect-square';
const RECT = 'aspect-[2/1]';
const LAYOUT = {
  melanesia: { span: 'md:col-span-6', size: RECT },
  'new-zealand': { span: 'md:col-span-6', size: RECT },
  // Pleine largeur : 3/1 pour rester proche de la hauteur des autres lignes.
  australia: { span: 'md:col-span-12', size: 'aspect-[2/1] md:aspect-[3/1]' },
  polynesia: { span: 'md:col-span-4', size: SQUARE },
  micronesia: { span: 'md:col-span-4', size: SQUARE },
  hawaii: { span: 'md:col-span-4', size: SQUARE },
};

export default function OceaniaRegionCards() {
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Explore" title="Oceania" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-1 bg-[#1a1d21]">
            {OCEANIA_GROUPS.map((g, i) => (
              <div key={g.slug} className={LAYOUT[g.slug].span}>
                <DestCard index={i} name={g.name} sizeClass={`w-full ${LAYOUT[g.slug].size}`}
                  image={g.photoFiltered} imageOld={g.photo}
                  href={`/charters/destinations/oceania/${g.slug}`} />
              </div>
            ))}
          </div>
        </div>
      </CloudSection>
    </>
  );
}
