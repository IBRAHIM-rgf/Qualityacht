'use client';

// ══ Pet-Friendly — planisphere des regles d'entree (client 2026-12-09) ══
// Statuts affiches sur la carte Leaflet sombre du site (lib/darkWorldMap, boutons + et −) :
// pays colores selon leur statut, points pour les iles et petits pays. Contours des pays
// heberges sur le site (public/data/world-countries-110m.geojson, d'apres world-atlas /
// Natural Earth) : aucune dependance externe pour le fond de carte.
// Clic sur un pays ou un point = fiche (statut, conditions, sources). Legende = filtre.
// Liste de tous les pays sous la carte (utile aussi si la carte ne charge pas).
// Donnees : ./entryRules.js

import { useEffect, useMemo, useRef, useState } from 'react';
import { CloudSection, RevealBlock } from '@/app/charters/destinations/caribbean-v15/CaribbeanV15Base';
import { WORLD_MAP_OPTIONS, fitWholeWorld, darkMapCss } from '@/lib/darkWorldMap';
import { COUNTRIES, STATUSES, STATUS_ORDER, LAST_CHECKED } from './entryRules';

const FOCUS = 'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c2622a]';
const HATCH_CSS = 'repeating-linear-gradient(45deg,#3a3b3f 0 2px,#c0c0c0 2px 3px)';
const fillOf = (s) => (s === 'no' ? 'url(#pq-hatch)' : STATUSES[s]?.color || STATUSES.unk.color);
const swatch = (s) => (s === 'no' ? HATCH_CSS : STATUSES[s].color);

function useLeaflet() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.L) { setReady(true); return; }
    if (!document.querySelector('link[data-leaflet-css]')) {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      css.setAttribute('data-leaflet-css', '');
      document.head.appendChild(css);
    }
    const existing = document.querySelector('script[data-leaflet-js]');
    if (existing) { existing.addEventListener('load', () => setReady(true)); return; }
    const js = document.createElement('script');
    js.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    js.setAttribute('data-leaflet-js', '');
    js.onload = () => setReady(true);
    document.body.appendChild(js);
  }, []);
  return ready;
}

export default function PetEntryMap() {
  const ready = useLeaflet();
  const mapRef = useRef(null);
  const map = useRef(null);
  const layers = useRef([]); // { layer, status, key, kind }
  const [filter, setFilter] = useState('all');
  const [sel, setSel] = useState(null); // { key, name, country|null }
  const [failed, setFailed] = useState(false);
  const selRef = useRef(null);
  selRef.current = sel;

  const byId = useMemo(() => {
    const m = {};
    COUNTRIES.forEach((c) => c.ids.forEach((id) => { m[id] = c; }));
    return m;
  }, []);

  // ── Carte ──
  useEffect(() => {
    if (!ready || !mapRef.current || map.current) return;
    const L = window.L;
    const m = L.map(mapRef.current, { center: [20, 10], zoom: 2, scrollWheelZoom: false, worldCopyJump: false, ...WORLD_MAP_OPTIONS });
    map.current = m;
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors', maxZoom: 19 }).addTo(m);
    const renderer = L.svg({ padding: 0.5 });
    m.addLayer(renderer);
    // Motif hachures (statut « Not accepted ») dans le SVG de Leaflet.
    const svg = renderer._container;
    if (svg && !svg.querySelector('#pq-hatch')) {
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      defs.innerHTML = '<pattern id="pq-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#3a3b3f"/><line x1="0" y1="0" x2="0" y2="5" stroke="#c0c0c0" stroke-width="1.4"/></pattern>';
      svg.insertBefore(defs, svg.firstChild);
    }
    const select = (key, name, country) => setSel({ key, name, country });

    const addPins = () => {
      COUNTRIES.filter((c) => c.pin).forEach((c) => {
        const ll = [c.pin[1], c.pin[0]];
        const halo = L.circleMarker(ll, { renderer, radius: 11, fill: false, color: c.status === 'no' ? '#c0c0c0' : STATUSES[c.status].color, weight: 1.2, opacity: 0.45, interactive: false }).addTo(m);
        const pin = L.circleMarker(ll, { renderer, radius: 6, fillColor: fillOf(c.status), fillOpacity: 1, color: '#071e33', weight: 1.6 })
          .addTo(m)
          .bindTooltip(c.name, { direction: 'top', offset: [0, -8], className: 'pq-label' })
          .on('click', () => select(`pin:${c.name}`, c.name, c));
        layers.current.push({ layer: halo, status: c.status, key: `pin:${c.name}`, kind: 'halo' });
        layers.current.push({ layer: pin, status: c.status, key: `pin:${c.name}`, kind: 'pin' });
      });
    };

    fetch('/data/world-countries-110m.geojson')
      .then((r) => { if (!r.ok) throw new Error('geo'); return r.json(); })
      .then((geo) => {
        L.geoJSON(geo, {
          renderer,
          style: (f) => {
            const c = byId[f.id];
            // Pays non verifies : contour gris-bleu discret pour qu'ils restent lisibles sur l'ocean.
            return { fillColor: fillOf(c ? c.status : 'unk'), fillOpacity: c ? 0.9 : 0.75, color: c ? '#071e33' : '#3a4a66', weight: 0.6 };
          },
          onEachFeature: (f, layer) => {
            const c = byId[f.id];
            const name = c ? c.name : f.properties?.name || 'Country';
            const key = c ? `c:${c.name}` : `f:${f.id}:${name}`;
            layer.bindTooltip(name, { sticky: true, className: 'pq-label' });
            layer.on('click', () => select(key, name, c || null));
            layers.current.push({ layer, status: c ? c.status : 'unk', key, kind: 'land' });
          },
        }).addTo(m);
        addPins();
        restyle();
      })
      .catch(() => { setFailed(true); addPins(); restyle(); });

    const t = setTimeout(() => fitWholeWorld(m), 150);
    return () => clearTimeout(t);
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Filtre + selection ──
  const filterRef = useRef(filter);
  filterRef.current = filter;
  function restyle() {
    const f = filterRef.current;
    const s = selRef.current;
    layers.current.forEach(({ layer, status, key, kind }) => {
      const dim = f !== 'all' && status !== f;
      const on = s && s.key === key;
      if (kind === 'halo') { layer.setStyle({ opacity: dim ? 0.08 : 0.45 }); return; }
      if (kind === 'pin') {
        layer.setStyle({ fillOpacity: dim ? 0.18 : 1, opacity: dim ? 0.18 : 1, color: on ? '#c0c0c0' : '#071e33', weight: on ? 2 : 1.6 });
        if (on) layer.bringToFront();
        return;
      }
      layer.setStyle({ fillOpacity: dim ? 0.18 : status === 'unk' ? 0.75 : 0.9, color: on ? '#c0c0c0' : status === 'unk' ? '#3a4a66' : '#071e33', weight: on ? 2 : 0.6 });
      if (on) layer.bringToFront();
    });
  }
  useEffect(() => { restyle(); }, [filter, sel]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Liste sous la carte ──
  const columns = STATUS_ORDER.map((s) => {
    const seen = new Set();
    const items = [];
    COUNTRIES.filter((c) => c.status === s).forEach((c) => {
      const label = c.group || c.name;
      if (seen.has(label)) return;
      seen.add(label);
      items.push({ label, country: c });
    });
    return { s, items };
  });

  const status = sel ? (sel.country ? sel.country.status : 'unk') : null;

  return (
    <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16">
      <style>{`
        ${darkMapCss('pq-map')}
        .pq-map.leaflet-container { background:#071e33 !important; }
        .pq-map .leaflet-tile-pane { opacity:.35; }
        .leaflet-tooltip.pq-label { background:#3a3b3f !important; border:1px solid rgba(192,192,192,.45) !important; color:#c0c0c0; font-size:11px; font-weight:600; padding:2px 7px; border-radius:6px; box-shadow:0 2px 8px rgba(0,0,0,0.5) !important; }
        .leaflet-tooltip.pq-label::before { display:none !important; }
        .pq-map path.leaflet-interactive:focus { outline:none; }
      `}</style>
      <div className="max-w-6xl mx-auto">
        <RevealBlock label="Pet-Friendly Charter" title="Where Our Companions Are Welcome" useTitleLine />
        <p className="text-center text-sm md:text-base text-[#acb0cd] -mt-4 mb-1.5">Dogs and cats on board: tap a country to see its entry rules.</p>
        <p className="text-center text-xs text-[#acb0cd]/80">
          Rules change often. Last checked {LAST_CHECKED}. Always confirm with the local authorities before you sail.
        </p>

        {/* Legende = filtres */}
        <div role="group" aria-label="Filter by status" className="flex flex-wrap justify-center gap-2.5 mt-7 mb-5">
          {[['all', 'All'], ...STATUS_ORDER.map((s) => [s, STATUSES[s].label])].map(([k, l]) => (
            <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] transition-colors ${FOCUS} ${filter === k
                ? 'border-[#C0C0C0] bg-[#3a3b3f] text-[#C0C0C0]'
                : 'border-[#55565b] bg-[#3a3b3f]/45 text-[#acb0cd] hover:border-[#C0C0C0]/70'}`}>
              {k !== 'all' && <i aria-hidden className="inline-block w-3 h-3 rounded-[3px] border border-white/35" style={{ background: swatch(k) }} />}
              {l}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-[#acb0cd]/15 bg-[#071E33] p-3 md:p-4 shadow-[0_8px_28px_rgba(0,0,0,0.45)]">
          <div className="relative h-[48vh] md:h-[58vh] rounded-lg overflow-hidden bg-[#071e33]">
            <div ref={mapRef} className="pq-map absolute inset-0" role="region" aria-label="World map of pet entry rules for yachts" />
            {!ready && <div className="absolute inset-0 flex items-center justify-center text-[#acb0cd]/60 text-sm">Loading map…</div>}
            {failed && (
              <div className="absolute inset-x-0 top-3 z-[500] mx-auto w-fit rounded-md bg-[#26272a]/90 px-4 py-2 text-center text-sm text-[#acb0cd]">
                The map could not be loaded. The full list of destinations is below.
              </div>
            )}
          </div>
        </div>

        {/* Fiche */}
        <div aria-live="polite" className="mt-5 rounded-xl border border-[#C0C0C0]/20 bg-[#3a3b3f] px-5 py-[18px] min-h-[110px]">
          {!sel ? (
            <p className="text-sm text-[#acb0cd]">Tap a country or a dot on the map to see what is needed to bring a dog or a cat on board.</p>
          ) : (
            <>
              <h3 className="trajan-regular text-xl tracking-[0.06em] text-[#C0C0C0] mb-2">{sel.name}</h3>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#C0C0C0] mb-2.5">
                <i aria-hidden className="inline-block w-[11px] h-[11px] rounded-full" style={{ background: status === 'unk' ? STATUSES.unk.color : swatch(status) }} />
                {STATUSES[status].label}
              </div>
              <p className="text-sm leading-relaxed text-[#acb0cd] mb-2.5">
                {sel.country ? sel.country.note : 'We have not verified the rules for this destination yet. Please ask us, or contact the veterinary authority of the country before you sail.'}
              </p>
              {sel.country && (
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {sel.country.sources.map(([label, url]) => (
                    <a key={url} href={url} target="_blank" rel="noopener noreferrer" className={`text-xs text-[#C0C0C0] underline underline-offset-2 hover:text-white ${FOCUS}`}>{label}</a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Liste des pays */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-9">
          {columns.map(({ s, items }) => (
            <div key={s}>
              <h4 className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#c2622a] mb-2.5">
                <i aria-hidden className="inline-block w-2.5 h-2.5 rounded-full shrink-0" style={{ background: swatch(s) }} />
                {STATUSES[s].label}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {items.map(({ label, country }) => (
                  <button key={label} type="button" onClick={() => setSel({ key: country.pin ? `pin:${country.name}` : `c:${country.name}`, name: country.group ? label : country.name, country })}
                    className={`rounded-full border border-[#55565b] px-3 py-[5px] text-xs text-[#acb0cd] hover:border-[#C0C0C0]/70 hover:text-[#C0C0C0] ${FOCUS}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </CloudSection>
  );
}
