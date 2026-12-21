'use client';

// Cases « Central America » (client 2026-12-06) : 8 cases, grille 12 colonnes, espace 4 px,
// fond #1a1d21, sans case vide.
//   Ligne 1 : Panama (6/12) | Nicaragua (6/12)                       -> rectangles
//   Ligne 2 : Costa Rica (3/12) | El Salvador (6/12) | Belize (3/12) -> carre, rectangle, carre
//   Ligne 3 : Brazil (4/12) | Guatemala (4/12) | Honduras (4/12)     -> carres
// Photo filtree au repos puis reelle (systeme des autres grilles), nom en bas a gauche.
// Telephone : 1 colonne. Chaque case ouvre sa page avec les bateaux du pays (client 2026-12-07).
import { CloudSection, RevealBlock, DestCard } from '../caribbean-v15/CaribbeanV15Base';

const D = '/media/client/2026-12-06/central-america-cards';
const SQUARE = 'aspect-square';
const RECT = 'aspect-[2/1]';

const CARDS = [
  { slug: 'panama', name: 'Panama', span: 'md:col-span-6', size: RECT },
  { slug: 'nicaragua', name: 'Nicaragua', span: 'md:col-span-6', size: RECT },
  // Cadrage sur la grenouille entiere (client 2026-12-21).
  { slug: 'costa-rica', name: 'Costa Rica', span: 'md:col-span-3', size: SQUARE, position: '87% 50%' },
  { slug: 'el-salvador', name: 'El Salvador', span: 'md:col-span-6', size: RECT },
  { slug: 'belize', name: 'Belize', span: 'md:col-span-3', size: SQUARE },
  { slug: 'brazil', name: 'Brazil', span: 'md:col-span-4', size: SQUARE },
  { slug: 'guatemala', name: 'Guatemala', span: 'md:col-span-4', size: SQUARE },
  { slug: 'honduras', name: 'Honduras', span: 'md:col-span-4', size: SQUARE },
];

export default function CentralAmericaRegionCards() {
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Explore" title="Central America" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-1 bg-[#1a1d21]">
            {CARDS.map((c, i) => (
              <div key={c.slug} className={c.span}>
                <DestCard index={i} name={c.name} sizeClass={`w-full ${c.size}`}
                  image={`${D}/${c.slug}-filtered.webp`} imageOld={`${D}/${c.slug}.webp`}
                  href={`/charters/destinations/central-america/${c.slug}`} position={c.position} />
              </div>
            ))}
          </div>
        </div>
      </CloudSection>
    </>
  );
}
