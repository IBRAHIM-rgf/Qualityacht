'use client';

// ══ North America — « Destinations by Region » (client 2026-10-15) ══
// Donnees : fichier client « north-america-destinations-table.html » (3 regions,
// sous-groupes et sous-destinations). Rendu calque sur la page Bahamas (style du
// site, choix du client) : accordeon par region, sous-groupes, pastilles ; un clic
// sur une pastille ouvre la carte (meme modale que Bahamas / Caraibes).
// Coordonnees : positions approximatives de chaque lieu.

import { useState } from 'react';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { IslandMapModal, CloudSection, RevealBlock } from '../caribbean-v15/CaribbeanV15Base';

const REGIONS = [
  { name: 'East Coast United States', subs: [
    ['Carolinas', [['Charleston', 32.78, -79.93]]],
    ['Florida – East Coast', [['Miami', 25.77, -80.19], ['Fort Lauderdale', 26.12, -80.14], ['Palm Beach', 26.71, -80.04]]],
    ['Florida – West Coast', [['Tampa', 27.95, -82.46], ['Boca Grande', 26.75, -82.26], ['Sarasota', 27.34, -82.53], ['Naples', 26.14, -81.79]]],
    ['Florida Keys', [['Florida Keys', 24.9, -80.8], ['Key West', 24.56, -81.78], ['Marathon Key', 24.71, -81.09], ['Key Largo', 25.09, -80.44]]],
    ['Georgia', [['Savannah', 32.08, -81.09], ['The Golden Isles', 31.15, -81.39]]],
    ['Middle Atlantic', [['New York', 40.71, -74.0]]],
    ['New England', [['Maine', 44.3, -69.0], ['Massachusetts', 41.7, -70.3], ['Rhode Island', 41.49, -71.31]]],
  ] },
  { name: 'West Coast United States', subs: [
    ['California', [['Newport Beach', 33.62, -117.93], ['San Francisco', 37.77, -122.42]]],
    ['Pacific Northwest', [['Seattle', 47.61, -122.33]]],
    // Washington State (client 2026-11-27) : titre a part sous Pacific Northwest.
    ['Washington State', [['Washington State', 47.75, -122.45]]],
  ] },
  { name: 'Canada', subs: [
    ['British Columbia', [['Victoria', 48.43, -123.37], ['Desolation Sound', 50.1, -124.75]]],
    ['Ontario', [['Toronto', 43.65, -79.38], ['Thousand Islands', 44.33, -75.92], ['Georgian Bay', 45.3, -80.6]]],
    ['Quebec', [['Quebec City', 46.81, -71.21], ['Montreal', 45.5, -73.57]]],
    ['Nova Scotia', [['Halifax', 44.65, -63.57], ['Cape Breton', 46.25, -60.75]]],
  ] },
  // Mexique (client 2026-10-19, fichier « liste pour mexique »).
  { name: 'Mexico', subs: [
    ['Sea of Cortez', [['La Paz', 24.14, -110.31], ['Espíritu Santo', 24.46, -110.34], ['Balandra', 24.32, -110.33], ['Isla San José', 24.95, -110.62], ['Loreto', 26.01, -111.34]]],
    ['Baja California Sur', [['Cabo San Lucas', 22.89, -109.91], ['San José del Cabo', 23.06, -109.7], ['Cabo Pulmo', 23.44, -109.43], ['East Cape', 23.55, -109.48]]],
    ['Mexican Caribbean', [['Cancún', 21.16, -86.85], ['Isla Mujeres', 21.23, -86.73], ['Isla Contoy', 21.49, -86.79], ['Playa del Carmen', 20.63, -87.07], ['Cozumel', 20.42, -86.92], ['Tulum', 20.21, -87.47]]],
    ['Yucatán North Coast', [['Holbox', 21.52, -87.38], ['Río Lagartos', 21.6, -88.16], ['Celestún', 20.86, -90.4]]],
    ['Pacific Mainland', [['Puerto Vallarta', 20.65, -105.23], ['Bahía de Banderas', 20.7, -105.4], ['Sayulita', 20.87, -105.44], ['Punta Mita', 20.77, -105.52]]],
    ['Costa Alegre', [['Careyes', 19.44, -105.03], ['Chamela Bay', 19.55, -105.1], ['Manzanillo', 19.05, -104.32]]],
    ['Oaxaca Pacific Coast', [['Huatulco', 15.77, -96.13], ['Puerto Escondido', 15.86, -97.07], ['Bahías de Huatulco', 15.72, -96.2]]],
  ] },
];

// `wide` (client 2026-12-20) : region longue etalee sur toute la largeur ; ses sous-groupes
// passent cote a cote (ou en lignes larges si un sous-groupe a beaucoup de lieux).
function RegionGroup({ region, onSelect, wide = false }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-white/10">
      <button onClick={() => setOpen((o) => !o)}
        className="w-full flex flex-col items-center py-4 text-left group cursor-pointer">
        <span className="trajan-regular text-[#acb0cd] text-xs md:text-sm uppercase tracking-[0.2em] group-hover:text-[#c2622a] transition-colors duration-300 text-center w-full">
          {region.name}
        </span>
        <div className="relative w-24 h-6 my-1">
          <Image src="/images/title-line.png" alt="" fill className="object-contain" />
        </div>
        <span className={`text-[#c2622a] transition-transform duration-300 text-2xl leading-none ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {open && (
        <div className={wide && !region.subs.some(([, p]) => p.length > 8)
          ? 'pb-5 grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-5 items-start'
          : `pb-5 space-y-4 ${wide ? 'md:max-w-5xl md:mx-auto' : ''}`}>
          {region.subs.map(([sub, places]) => (
            <div key={sub}>
              <p className="text-center text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-[#c2622a]/80 mb-2">{sub}</p>
              <div className="flex flex-wrap justify-center gap-2 px-1">
                {places.map(([name, lat, lng]) => (
                  <button key={name} type="button"
                    onClick={() => onSelect({ name, coords: [lat, lng] })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C0C0C0]/40 bg-[#26272a] text-[#acb0cd] text-xs transition-colors hover:border-[#c2622a] hover:text-[#c2622a] cursor-pointer">
                    <span className="text-[#c2622a] text-[8px]">›</span>
                    {name}
                    <MapPin className="w-3 h-3 text-[#c2622a]/70" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function NorthAmericaRegions() {
  const [active, setActive] = useState(null);
  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <RevealBlock label="Regions & Sub-Destinations" title="Destinations by Region" />
          {/* Regions longues (East Coast, Mexico) etalees sur toute la largeur, West Coast et
              Canada cote a cote entre les deux (client 2026-12-20 : pas de grande liste en colonne ;
              remplace « les 4 regions sur une seule ligne » du 2026-11-03). */}
          <RegionGroup region={REGIONS[0]} onSelect={setActive} wide />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 items-start">
            {REGIONS.slice(1, 3).map((r) => <RegionGroup key={r.name} region={r} onSelect={setActive} />)}
          </div>
          <div className="mt-6">
            <RegionGroup region={REGIONS[3]} onSelect={setActive} wide />
          </div>
        </div>
      </CloudSection>
      <IslandMapModal island={active} onClose={() => setActive(null)} />
    </>
  );
}
