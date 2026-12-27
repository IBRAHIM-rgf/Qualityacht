'use client';

// Cases « Western Mediterranean » (client 2026-12-27) : 3 grilles de 5 cases, grille 12 colonnes, espace 4 px,
// fond #1a1d21, sans case vide.
//   Ligne 1 : Corsica (6/12) | French Riviera & Monaco (6/12)            -> rectangles
//   Ligne 2 : Balearic Islands (4/12) | Tunisia (4/12) | Tuscany (4/12)   -> carres
// Photo floue au repos puis reelle (systeme des autres grilles), nom en bas a gauche.
// Telephone : 1 colonne. Chaque case ouvre la page de ses bateaux.
import { CloudSection, RevealBlock, DestCard } from '../caribbean-v15/CaribbeanV15Base';
import { WEST_MED_GROUPS } from './westMedGroups';

const SQUARE = 'aspect-square';
const RECT = 'aspect-[2/1]';
const LAYOUT = {
  corsica: { span: 'md:col-span-6', size: RECT },
  'french-riviera-monaco': { span: 'md:col-span-6', size: RECT },
  'balearic-islands': { span: 'md:col-span-4', size: SQUARE },
  tunisia: { span: 'md:col-span-4', size: SQUARE },
  tuscany: { span: 'md:col-span-4', size: SQUARE },
  // 2e grille (client 2026-12-27) : Amalfi Coast | Spain — Mainland | Morocco (carres),
  // puis Italian Riviera — Liguria | Sardinia (rectangles).
  'amalfi-coast': { span: 'md:col-span-4', size: SQUARE },
  'spain-mainland': { span: 'md:col-span-4', size: SQUARE },
  morocco: { span: 'md:col-span-4', size: SQUARE },
  'italian-riviera-liguria': { span: 'md:col-span-6', size: RECT },
  sardinia: { span: 'md:col-span-6', size: RECT },
  // 3e grille (client 2026-12-27) : South of France | Lazio (rectangles), puis
  // Sicily & Islands | Campania | Gibraltar (carres).
  'south-of-france': { span: 'md:col-span-6', size: RECT },
  lazio: { span: 'md:col-span-6', size: RECT },
  'sicily-islands': { span: 'md:col-span-4', size: SQUARE },
  campania: { span: 'md:col-span-4', size: SQUARE },
  gibraltar: { span: 'md:col-span-4', size: SQUARE },
};

function Grid({ groups, offset = 0, className = '' }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-12 gap-1 bg-[#1a1d21] ${className}`}>
      {groups.map((g, i) => (
        <div key={g.slug} className={LAYOUT[g.slug].span}>
          <DestCard index={offset + i} name={g.name} sizeClass={`w-full ${LAYOUT[g.slug].size}`}
            image={g.photoFiltered} imageOld={g.photo}
            href={`/charters/destinations/western-mediterranean/${g.slug}`} />
        </div>
      ))}
    </div>
  );
}

export default function WestMedRegionCards() {
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Explore" title="Western Mediterranean" />
          <Grid groups={WEST_MED_GROUPS.slice(0, 5)} />
          {/* 2e grille juste en dessous (client 2026-12-27). */}
          <Grid groups={WEST_MED_GROUPS.slice(5, 10)} offset={5} className="mt-1" />
          {/* 3e grille juste en dessous (client 2026-12-27). */}
          <Grid groups={WEST_MED_GROUPS.slice(10, 15)} offset={10} className="mt-1" />
        </div>
      </CloudSection>
    </>
  );
}
