'use client';

// Cases « South East Asia » (client 2026-12-16) : 6 cases, grille 4 colonnes (12 colonnes CSS),
// espace 4 px, fond #1a1d21, sans case vide.
//   Ligne 1 : Philippines (1/4, carre) | Borneo (2/4, rectangle) | Thailand (1/4, carre)
//   Ligne 2 : Malaysia (1/4, carre) | Vietnam (1/4, carre) | Myanmar (2/4, rectangle)
// Photo floue au repos puis reelle (systeme des autres grilles), nom en bas a gauche.
// Telephone : 1 colonne. Chaque case ouvre sa page avec les bateaux du pays.
import { CloudSection, RevealBlock, DestCard } from '../caribbean-v15/CaribbeanV15Base';
import { SOUTH_EAST_ASIA_GROUPS } from './southEastAsiaGroups';

const SQUARE = 'aspect-square';
const RECT = 'aspect-[2/1]';
const LAYOUT = {
  philippines: { span: 'md:col-span-3', size: SQUARE },
  borneo: { span: 'md:col-span-6', size: RECT },
  thailand: { span: 'md:col-span-3', size: SQUARE },
  malaysia: { span: 'md:col-span-3', size: SQUARE },
  vietnam: { span: 'md:col-span-3', size: SQUARE },
  myanmar: { span: 'md:col-span-6', size: RECT },
};

export default function SouthEastAsiaRegionCards() {
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Explore" title="South East Asia" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-1 bg-[#1a1d21]">
            {SOUTH_EAST_ASIA_GROUPS.map((g, i) => (
              <div key={g.slug} className={LAYOUT[g.slug].span}>
                <DestCard index={i} name={g.name} sizeClass={`w-full ${LAYOUT[g.slug].size}`}
                  image={g.photoFiltered} imageOld={g.photo}
                  href={`/charters/destinations/south-east-asia/${g.slug}`} />
              </div>
            ))}
          </div>
        </div>
      </CloudSection>
    </>
  );
}
