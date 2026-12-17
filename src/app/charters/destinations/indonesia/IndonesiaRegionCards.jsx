'use client';

// Cases « Indonesia » (client 2026-12-17) : 7 cases, grille 4 colonnes (12 colonnes CSS),
// espace 4 px, fond #1a1d21, sans case vide.
//   Ligne 1 : Maluku Islands | Sulawesi | Java | Sumatra (carres 1/4)
//   Ligne 2 : Western New Guinea (1/4, carre) | Kalimantan (2/4, rectangle) | Lesser Sunda Islands (1/4, carre)
// Photo floue au repos puis reelle (systeme des autres grilles), nom en bas a gauche.
// Telephone : 1 colonne. Chaque case ouvre sa page avec les bateaux de la region.
import { CloudSection, RevealBlock, DestCard } from '../caribbean-v15/CaribbeanV15Base';
import { INDONESIA_GROUPS } from './indonesiaGroups';

const SQUARE = 'aspect-square';
const RECT = 'aspect-[2/1]';
const SQ = { span: 'md:col-span-3', size: SQUARE };
const ORDER = ['maluku-islands', 'sulawesi', 'java', 'sumatra', 'western-new-guinea', 'kalimantan', 'lesser-sunda-islands'];
const LAYOUT = { kalimantan: { span: 'md:col-span-6', size: RECT } };
const CARDS = ORDER.map((slug) => INDONESIA_GROUPS.find((g) => g.slug === slug));

export default function IndonesiaRegionCards() {
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Explore" title="Indonesia" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-1 bg-[#1a1d21]">
            {CARDS.map((g, i) => (
              <div key={g.slug} className={(LAYOUT[g.slug] || SQ).span}>
                <DestCard index={i} name={g.name} sizeClass={`w-full ${(LAYOUT[g.slug] || SQ).size}`}
                  image={g.photoFiltered} imageOld={g.photo}
                  href={`/charters/destinations/indonesia/${g.slug}`} />
              </div>
            ))}
          </div>
        </div>
      </CloudSection>
    </>
  );
}
