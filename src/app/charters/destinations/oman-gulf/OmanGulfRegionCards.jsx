'use client';

// Cases « Oman & The Gulf » (client 2026-12-08) : 2 rectangles cote a cote, grille
// 12 colonnes (6/12 + 6/12), espace 4 px, fond #1a1d21. Photo floue du client au repos puis
// reelle, nom en bas a gauche. Chaque case ouvre la page de ses bateaux. Telephone : 1 colonne.
import { CloudSection, RevealBlock, DestCard } from '../caribbean-v15/CaribbeanV15Base';

const D = '/media/client/2026-12-08/oman-gulf';
const CARDS = [
  { slug: 'uae', name: 'United Arab Emirates' },
  { slug: 'oman', name: 'Oman' },
];

export default function OmanGulfRegionCards() {
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Explore" title="Oman & The Gulf" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-1 bg-[#1a1d21]">
            {CARDS.map((c, i) => (
              <div key={c.slug} className="md:col-span-6">
                <DestCard index={i} name={c.name} href={`/charters/destinations/oman-gulf/${c.slug}`} sizeClass="w-full aspect-[2/1]"
                  image={`${D}/${c.slug}-filtered.webp`} imageOld={`${D}/${c.slug}.webp`} />
              </div>
            ))}
          </div>
        </div>
      </CloudSection>
    </>
  );
}
