'use client';

// ══ Sport Fishing — « Fish Catalog » (client 2026-12-05) ══
// Cartes de categories d'especes (2 lignes de 4) + planisphere du site (meme carte
// Leaflet que « Caribbean Fishing Zones », lib/darkWorldMap) avec les 17 destinations.
// Listes et panneau ajoutes au clic : data-no-rise (sinon l'effet d'apparition des
// textes du site les laisse invisibles jusqu'au prochain scroll).
// Regles client :
//  - badge du nombre d'especes en haut a droite, dans la carte, non cliquable ;
//  - « See more » / « Less » en bas a droite = seul element qui ouvre / ferme la liste ;
//  - couleurs du site uniquement, aucune icone sur les cartes ;
//  - survol d'une destination = son nom ; clic = ses especes ; clic sur un poisson =
//    ses destinations mises en surbrillance sur la carte.

import { useEffect, useMemo, useRef, useState } from 'react';
import { WORLD_MAP_OPTIONS, fitWholeWorld, darkMapCss } from '@/lib/darkWorldMap';
import { starMarkerHtml, starIconSize } from '@/lib/star-marker';
import { FISH_DESTINATIONS, FISH_CATEGORIES } from './fish-catalog';

const ACCENT = '#C2622A';

function FishCard({ cat, selectedFish, onFish }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex flex-col rounded-[10px] border border-[#c0c0c0]/[0.12] bg-[#3A3B3F] px-6 pt-[22px] pb-4 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#C2622A]/60">
      <span className="pointer-events-none absolute top-[10px] right-[14px] rounded-full bg-[#C2622A] px-2.5 py-0.5 text-[11px] leading-[1.4] text-[#c0c0c0]">
        {cat.fish.length}
      </span>
      <h3 className="pr-10 text-[13px] uppercase tracking-[3px] text-[#c0c0c0] font-normal leading-relaxed cursor-default">
        {cat.name}
      </h3>
      {open && (
        <ul data-no-rise className="mt-3.5 columns-2 gap-[18px] text-[13px] text-[#acb0cd]">
          {cat.fish.map((f) => (
            <li key={f} className="flex gap-1 py-[3px] break-inside-avoid">
              <span className="text-[#C2622A]">·</span>
              <button type="button" onClick={() => onFish(f)}
                className={`text-left transition-colors hover:text-[#c0c0c0] ${selectedFish === f ? 'text-[#C2622A] font-bold' : ''}`}>
                {f}
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="mt-4 ml-auto rounded-full border border-[#C2622A]/50 bg-transparent px-[18px] py-[5px] text-[11px] uppercase tracking-[2px] text-[#C2622A] transition-colors hover:bg-[#C2622A]/15 hover:text-[#c0c0c0]">
        {open ? 'Less' : 'See more'}
      </button>
    </div>
  );
}

export default function FishCatalog() {
  const fishDest = useMemo(() => {
    const m = {};
    for (const d of FISH_DESTINATIONS) for (const f of d.fish) (m[f] ||= []).includes(d.id) || m[f].push(d.id);
    return m;
  }, []);
  const cards = useMemo(() => FISH_CATEGORIES
    .map((c) => ({ ...c, fish: c.fish.filter((f) => fishDest[f]) }))
    .filter((c) => c.fish.length), [fishDest]);

  const [activeDest, setActiveDest] = useState(null);
  const [selectedFish, setSelectedFish] = useState(null);
  const lit = selectedFish ? (fishDest[selectedFish] || []) : [];

  const onFish = (f) => {
    setActiveDest(null);
    setSelectedFish((cur) => (cur === f ? null : f));
  };
  const onDest = (id) => {
    setSelectedFish(null);
    setActiveDest((cur) => (cur === id ? null : id));
  };

  // ── Planisphere du site (Leaflet, meme rendu sombre que les autres cartes) ──
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markers = useRef({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.L) { setReady(true); return; }
    if (!document.querySelector('link[data-leaflet-css]')) {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      css.setAttribute('data-leaflet-css', '');
      document.head.appendChild(css);
    }
    const existing = document.querySelector('script[data-leaflet-js]');
    if (existing) {
      if (window.L) setReady(true); else existing.addEventListener('load', () => setReady(true));
      return;
    }
    const js = document.createElement('script');
    js.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    js.setAttribute('data-leaflet-js', '');
    js.onload = () => setReady(true);
    document.body.appendChild(js);
  }, []);

  const onDestRef = useRef(onDest);
  onDestRef.current = onDest;

  useEffect(() => {
    if (!ready || !mapRef.current || mapInstance.current) return;
    const L = window.L;
    const map = L.map(mapRef.current, { center: [20, 10], zoom: 2, scrollWheelZoom: false, ...WORLD_MAP_OPTIONS });
    mapInstance.current = map;
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors', maxZoom: 19,
    }).addTo(map);
    for (const d of FISH_DESTINATIONS) {
      const m = L.marker(d.coords, { icon: L.divIcon({ className: 'fc-marker', html: starMarkerHtml(false), ...starIconSize(false) }) })
        .addTo(map)
        .bindTooltip(d.name, { direction: 'top', offset: [0, -14], className: 'fc-label' });
      m.on('click', () => onDestRef.current(d.id));
      markers.current[d.id] = m;
    }
    const t = setTimeout(() => fitWholeWorld(map), 150);
    return () => clearTimeout(t);
  }, [ready]);

  // Destination selectionnee / destinations du poisson : logo agrandi + halo orange.
  useEffect(() => {
    if (!mapInstance.current) return;
    const L = window.L;
    for (const d of FISH_DESTINATIONS) {
      const m = markers.current[d.id];
      if (!m) continue;
      const on = activeDest === d.id || lit.includes(d.id);
      m.setIcon(L.divIcon({ className: `fc-marker ${on ? 'fc-on' : ''}`, html: starMarkerHtml(on), ...starIconSize(on) }));
      m.setZIndexOffset(on ? 1000 : 0);
    }
  }, [activeDest, selectedFish, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const dest = FISH_DESTINATIONS.find((d) => d.id === activeDest);
  const panel = dest
    ? { title: dest.name, sub: dest.zones, chips: dest.fish }
    : selectedFish
      ? { title: selectedFish, sub: lit.length ? `Found in: ${lit.map((id) => FISH_DESTINATIONS.find((d) => d.id === id).name).join(' · ')}` : 'No destination mapped yet for this species.', chips: lit.map((id) => FISH_DESTINATIONS.find((d) => d.id === id).name) }
      : null;

  return (
    <section className="bg-[#26272A] px-6 md:px-14 py-16 md:py-24">
      <style>{`
        ${darkMapCss('fc-map')}
        .leaflet-tooltip.fc-label { background:#3A3B3F !important; border:1px solid ${ACCENT} !important; color:#c0c0c0; font-size:11px; font-weight:600; padding:2px 7px; border-radius:6px; box-shadow:0 2px 8px rgba(0,0,0,0.5) !important; }
        .leaflet-tooltip.fc-label::before { display:none !important; }
        .fc-marker.fc-on img { border-radius:999px; box-shadow:0 0 0 3px rgba(194,98,42,0.55), 0 0 18px rgba(194,98,42,0.65); }
      `}</style>
      <div className="max-w-[1100px] mx-auto">
        <header className="text-center mb-14">
          <p className="text-[11px] uppercase tracking-[4px] text-[#C2622A]">Qualityacht · Offshore Fishing</p>
          <h2 className="trajan-regular text-3xl md:text-[40px] uppercase tracking-[3px] text-[#c0c0c0] mt-3.5 mb-2">Species &amp; Destinations</h2>
          <div className="w-[60px] h-px bg-[#C2622A] mx-auto my-5" />
          <p className="max-w-[680px] mx-auto text-[15px] text-[#acb0cd]">
            Marine species suited to a yacht-charter fishing trip: trolling, jigging, popping, bottom fishing and coastal
            fishing. Click a fish to see its destinations on the world map — or click a destination to see its fish.
          </p>
        </header>

        {/* 2 lignes de 4 cartes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px] items-start">
          {cards.map((c) => <FishCard key={c.name} cat={c} selectedFish={selectedFish} onFish={onFish} />)}
        </div>
        <p className="mt-3 text-center text-[11px] text-[#c0c0c0]/45">
          Click &quot;See more&quot; to unfold a card · click a fish to light up its destinations on the map.
        </p>

        <div className="mt-12">
          <h2 className="trajan-regular text-center text-[26px] uppercase tracking-[3px] text-[#c0c0c0] mb-1.5">Where to fish?</h2>
          <p className="text-center text-sm text-[#acb0cd] mb-7">Our destinations — click one to filter</p>
          <div className="flex flex-wrap justify-center gap-2.5 mb-7">
            {FISH_DESTINATIONS.map((d) => {
              const active = activeDest === d.id;
              const isLit = lit.includes(d.id);
              return (
                <button key={d.id} type="button" onClick={() => onDest(d.id)}
                  className={`rounded-full border px-4 py-1.5 text-[13px] transition-colors ${active
                    ? 'bg-[#C2622A] border-[#C2622A] text-[#c0c0c0]'
                    : isLit
                      ? 'bg-[#C2622A]/15 border-[#C2622A]/80 text-[#c0c0c0]'
                      : 'bg-[#3A3B3F] border-[#acb0cd]/30 text-[#acb0cd] hover:border-[#C2622A]/60 hover:text-[#c0c0c0]'}`}>
                  {d.name}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-[#acb0cd]/15 bg-[#071E33] p-3 md:p-4">
            <div className="relative h-[52vh] md:h-[60vh] rounded-lg overflow-hidden bg-[#0E2438]">
              <div ref={mapRef} className="fc-map absolute inset-0" />
              {!ready && <div className="absolute inset-0 flex items-center justify-center text-[#acb0cd]/60 text-sm">Loading map…</div>}
            </div>
            <p className="mt-3 text-center text-[11px] text-[#c0c0c0]/45">
              Lit zones = destinations for the selected fish · click a zone for its full species list
            </p>
          </div>

          {panel && (
            <div data-no-rise className="mt-6 rounded-xl border border-[#C2622A]/35 bg-[#3A3B3F] px-7 py-6">
              <h3 className="text-lg uppercase tracking-[2px] text-[#C2622A] mb-1">{panel.title}</h3>
              <p className="text-xs text-[#c0c0c0]/55 mb-4">{panel.sub}</p>
              <div className="flex flex-wrap gap-2">
                {panel.chips.map((c) => (
                  <span key={c} className="rounded-full border border-[#C2622A]/40 bg-[#C2622A]/15 px-3.5 py-1 text-[13px] text-[#c0c0c0]">{c}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
