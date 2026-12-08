'use client';

// ══ « Oman & The Gulf — Yacht Charter Destinations » (client 2026-12-08) ══
// Meme presentation que les autres grilles « Destinations by Region » : titres des groupes
// en majuscules a empattements, fine ligne, fleche cuivree pour ouvrir / fermer, destinations
// en boutons ovales (chevron cuivre a gauche, icone de localisation a droite, survol cuivre).
// Fond photo du client avec voile anthracite. 3 colonnes (ordinateur), 2 (tablette), 1 (mobile).
// Chaque bouton ouvre la page de son groupe. Uniquement titres + boutons : aucune description,
// aucun tarif, aucun nom de yacht.
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { RevealBlock } from '../caribbean-v15/CaribbeanV15Base';
import { OMAN_GULF_GROUPS } from './omanGulfGroups';

const BG = '/media/client/2026-12-08/oman-gulf/gulf-mosque.webp';

function Group({ group }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-white/10">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="w-full flex flex-col items-center py-4 group cursor-pointer">
        <span className="trajan-regular text-[#acb0cd] text-xs md:text-sm uppercase tracking-[0.2em] group-hover:text-[#c2622a] transition-colors duration-300 text-center w-full">
          {group.name}
        </span>
        <div className="relative w-24 h-6 my-1">
          <Image src="/images/title-line.png" alt="" fill className="object-contain" />
        </div>
        <span className={`text-[#c2622a] transition-transform duration-300 text-2xl leading-none ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {open && (
        <div className="pb-5 flex flex-wrap justify-center gap-2 px-1">
          {group.places.map((name) => (
            <Link key={name} href={`/charters/destinations/oman-gulf/${group.slug}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C0C0C0]/40 bg-[#26272a]/70 text-[#acb0cd] text-xs transition-colors duration-300 hover:border-[#c2622a] hover:text-[#c2622a]">
              <span className="text-[#c2622a] text-[8px]">›</span>
              {name}
              <MapPin className="w-3 h-3 text-[#c2622a]/70" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function OmanGulfRegions() {
  return (
    <section className="relative overflow-hidden px-4 md:px-16 py-12 md:py-20">
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <Image src={BG} alt="" fill className="object-cover" sizes="100vw" />
      <div aria-hidden className="absolute inset-0 bg-[#26272a]/85" />
      <div className="relative max-w-7xl mx-auto">
        <RevealBlock label="Oman & The Gulf" title="Yacht Charter Destinations" />
        {/* Derniere ligne centree, comme les autres grilles « Destinations by Region ». */}
        <div className="flex flex-wrap justify-center items-start gap-x-12 gap-y-6">
          {OMAN_GULF_GROUPS.map((g) => (
            <div key={g.slug} className="w-full sm:w-[calc((100%-3rem)/2)] lg:w-[calc((100%-6rem)/3)]">
              <Group group={g} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
