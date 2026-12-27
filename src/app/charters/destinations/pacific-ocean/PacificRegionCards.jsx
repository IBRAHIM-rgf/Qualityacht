'use client';

// Case « Pacific Ocean » (client 2026-12-27) : Hawaii seule, pleine largeur (grille pleine).
// Photo floue au repos puis reelle (systeme des autres grilles). La case ouvre la page de ses bateaux.
import { CloudSection, RevealBlock, DestCard } from '../caribbean-v15/CaribbeanV15Base';
import { PACIFIC_GROUPS } from './pacificGroups';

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
              <div key={g.slug} className="md:col-span-12">
                <DestCard index={i} name={g.name} sizeClass="w-full aspect-[2/1] md:aspect-[3/1]"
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
