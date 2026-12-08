'use client';

// ══ Northern Europe — « Destinations by Region » (client 2026-12-08) ══
// Meme rendu que Central America / Arctic : les 8 groupes du document du client et leurs
// destinations. Un clic ouvre la fiche destination (carte).
import { useState } from 'react';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { IslandMapModal, CloudSection, RevealBlock } from '../caribbean-v15/CaribbeanV15Base';
import { NORTHERN_EUROPE_GROUPS } from './northernEuropeGroups';

function RegionGroup({ group, onSelect }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-white/10">
      <button onClick={() => setOpen((o) => !o)}
        className="w-full flex flex-col items-center py-4 text-left group cursor-pointer">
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
          {group.places.map(([name, lat, lng]) => (
            <button key={name} type="button" onClick={() => onSelect({ name, coords: [lat, lng] })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C0C0C0]/40 bg-[#26272a] text-[#acb0cd] text-xs transition-colors hover:border-[#c2622a] hover:text-[#c2622a] cursor-pointer">
              <span className="text-[#c2622a] text-[8px]">›</span>
              {name}
              <MapPin className="w-3 h-3 text-[#c2622a]/70" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function NorthernEuropeRegions() {
  const [active, setActive] = useState(null);
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Northern Europe" title="Destinations by Region" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-6 items-start">
            {NORTHERN_EUROPE_GROUPS.slice(0, 6).map((g) => <RegionGroup key={g.slug} group={g} onSelect={setActive} />)}
          </div>
          <div className="mt-6 flex flex-wrap justify-center items-start gap-x-12 gap-y-6">
            {NORTHERN_EUROPE_GROUPS.slice(6).map((g) => (
              <div key={g.slug} className="w-full md:w-[calc((100%-6rem)/3)]">
                <RegionGroup group={g} onSelect={setActive} />
              </div>
            ))}
          </div>
        </div>
      </CloudSection>
      <IslandMapModal island={active} onClose={() => setActive(null)} />
    </>
  );
}
