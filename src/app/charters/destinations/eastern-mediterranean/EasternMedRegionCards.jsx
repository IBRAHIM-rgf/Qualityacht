'use client';

// Cases « Eastern Mediterranean » (client 2026-12-22) : 10 cases, grille 12 colonnes, espace 4 px,
// fond #1a1d21, sans case vide.
//   Ligne 1 : Greece (4/12) | Montenegro (4/12) | Croatia (4/12)                       -> carres
//   Ligne 2 : Turkey (3/12) | North East Africa (6/12) | Emerging Destination (3/12)   -> carre, rectangle, carre
//   Ligne 3 : Malta (3/12) | Black Sea (3/12) | East Italy (3/12) | Cyprus (3/12)      -> carres
// Photo floue au repos puis reelle (systeme des autres grilles), nom en bas a gauche.
// Telephone : 1 colonne. Chaque case ouvre la page de ses bateaux.
import { CloudSection, RevealBlock, DestCard } from '../caribbean-v15/CaribbeanV15Base';
import { EASTERN_MED_GROUPS } from './easternMedGroups';

const SQUARE = 'aspect-square';
const RECT = 'aspect-[2/1]';

const LAYOUT = {
  greece: { span: 'md:col-span-4', size: SQUARE },
  montenegro: { span: 'md:col-span-4', size: SQUARE },
  croatia: { span: 'md:col-span-4', size: SQUARE },
  turkey: { span: 'md:col-span-3', size: SQUARE },
  'north-east-africa': { span: 'md:col-span-6', size: RECT },
  'emerging-destinations': { span: 'md:col-span-3', size: SQUARE },
  malta: { span: 'md:col-span-3', size: SQUARE },
  'black-sea': { span: 'md:col-span-3', size: SQUARE },
  'east-italy': { span: 'md:col-span-3', size: SQUARE },
  cyprus: { span: 'md:col-span-3', size: SQUARE },
};

export default function EasternMedRegionCards() {
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Explore" title="Eastern Mediterranean" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-1 bg-[#1a1d21]">
            {EASTERN_MED_GROUPS.map((g, i) => (
              <div key={g.slug} className={LAYOUT[g.slug].span}>
                <DestCard index={i} name={g.name} sizeClass={`w-full ${LAYOUT[g.slug].size}`}
                  image={g.photoFiltered} imageOld={g.photo}
                  href={`/charters/destinations/eastern-mediterranean/${g.slug}`} />
              </div>
            ))}
          </div>
        </div>
      </CloudSection>
    </>
  );
}
