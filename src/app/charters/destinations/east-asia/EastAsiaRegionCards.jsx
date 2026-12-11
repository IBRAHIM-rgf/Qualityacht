'use client';

// Cases « East Asia » (client 2026-12-11) : 5 cases, grille 3 colonnes (12 colonnes CSS),
// espace 4 px, fond #1a1d21, sans case vide.
//   Ligne 1 : Hong Kong (1/3, carre) | Japan (2/3, rectangle)
//   Ligne 2 : South Korea (1/3) | Southern China (1/3) | Taiwan (1/3) -> carres
// Photo floue au repos puis reelle (systeme des autres grilles), nom en bas a gauche.
// Telephone : 1 colonne. Chaque case ouvre sa page avec les bateaux du pays.
import { CloudSection, RevealBlock, DestCard } from '../caribbean-v15/CaribbeanV15Base';
import { EAST_ASIA_GROUPS } from './eastAsiaGroups';

const SQUARE = 'aspect-square';
const RECT = 'aspect-[2/1]';
const LAYOUT = {
  'hong-kong': { span: 'md:col-span-4', size: SQUARE },
  japan: { span: 'md:col-span-8', size: RECT },
  'south-korea': { span: 'md:col-span-4', size: SQUARE },
  'southern-china': { span: 'md:col-span-4', size: SQUARE },
  taiwan: { span: 'md:col-span-4', size: SQUARE },
};

export default function EastAsiaRegionCards() {
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Explore" title="East Asia" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-1 bg-[#1a1d21]">
            {EAST_ASIA_GROUPS.map((g, i) => (
              <div key={g.slug} className={LAYOUT[g.slug].span}>
                <DestCard index={i} name={g.name} sizeClass={`w-full ${LAYOUT[g.slug].size}`}
                  image={g.photoFiltered} imageOld={g.photo}
                  href={`/charters/destinations/east-asia/${g.slug}`} />
              </div>
            ))}
          </div>
        </div>
      </CloudSection>
    </>
  );
}
