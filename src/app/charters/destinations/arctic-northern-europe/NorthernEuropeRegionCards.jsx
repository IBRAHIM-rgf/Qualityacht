'use client';

// Cases « Northern Europe » (client 2026-12-08) : 8 cases, grille 12 colonnes, espace 4 px,
// fond #1a1d21, sans case vide (meme grille que Central America).
//   Ligne 1 : British Isles (6/12) | Northern France (6/12)                  -> rectangles
//   Ligne 2 : Baltic Sea (3/12) | Greenland (6/12) | The Netherlands (3/12)  -> carre, rectangle, carre
//   Ligne 3 : Iberia (4/12) | Scandinavia (4/12) | Iceland (4/12)            -> carres
// Photo floue du client au repos puis reelle, nom en bas a gauche. Telephone : 1 colonne.
// Chaque case ouvre sa page avec les bateaux de la sous-region (client 2026-12-08).
import { CloudSection, RevealBlock, DestCard } from '../caribbean-v15/CaribbeanV15Base';

const D = '/media/client/2026-12-08/northern-europe-cards';
const SQUARE = 'aspect-square';
const RECT = 'aspect-[2/1]';

const CARDS = [
  { slug: 'british-isles', name: 'British Isles', span: 'md:col-span-6', size: RECT },
  { slug: 'northern-france', name: 'Northern France', span: 'md:col-span-6', size: RECT },
  { slug: 'baltic-sea', name: 'Baltic Sea', span: 'md:col-span-3', size: SQUARE },
  { slug: 'greenland', name: 'Greenland', span: 'md:col-span-6', size: RECT },
  { slug: 'the-netherlands', name: 'The Netherlands', span: 'md:col-span-3', size: SQUARE },
  { slug: 'iberia', name: 'Iberia', span: 'md:col-span-4', size: SQUARE },
  { slug: 'scandinavia', name: 'Scandinavia', span: 'md:col-span-4', size: SQUARE },
  { slug: 'iceland', name: 'Iceland', span: 'md:col-span-4', size: SQUARE },
];

export default function NorthernEuropeRegionCards() {
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Explore" title="Northern Europe" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-1 bg-[#1a1d21]">
            {CARDS.map((c, i) => (
              <div key={c.slug} className={c.span}>
                <DestCard index={i} name={c.name} sizeClass={`w-full ${c.size}`}
                  image={`${D}/${c.slug}-filtered.webp`} imageOld={`${D}/${c.slug}.webp`}
                  href={`/charters/destinations/arctic-northern-europe/${c.slug}`} />
              </div>
            ))}
          </div>
        </div>
      </CloudSection>
    </>
  );
}
