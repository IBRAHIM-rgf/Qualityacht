'use client';

import { FaqJsonLd } from '@/components/seo/JsonLd';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { ISLANDS } from '../../../test-region-map/map-data';
import CaribbeanShowcase from './CaribbeanShowcase';
import { caribbeanCaseHref } from '../../_shared/caribbeanSubregions';
import { WORLD_MAP_OPTIONS, fitWholeWorld, darkMapCss } from '@/lib/darkWorldMap';
import { packRegionRows } from '../_shared/packRegionRows';

// Coordonnées d'une île par son nom (depuis map-data.js).
// Fallback défensif (ISLANDS || []) — évite un crash si l'import n'est pas
// résolu dans le bundle prod minifié.
function getIslandCoords(name) {
  const found = (ISLANDS || []).find((i) => i.name === name);
  return found ? found.coords : null;
}

// ── Données rectangles (8 items : 4 + 4) ──────────────────────────────────────
// image = nouvelle (repos) ; imageOld = ancienne colorée (apparaît au survol)
export const caribbeanIslands = [
  { name: 'Greater Antilles',      image: '/images/pagesCaraibes/greater_antilles.png',  imageOld: '/images/destinations/gretar antilles-original.jpg',     href: '/charters/destinations/carabbean/greater-antilles-v11' },
  { name: 'Leeward Islands',       image: '/images/pagesCaraibes/leeward_island.png',    imageOld: '/images/destinations/Leeward Islands-original.jpg',     href: '/charters/destinations/carabbean/leeward-islands-v11' },
  { name: 'Leeward Antilles',      image: '/images/pagesCaraibes/leeward_antilles.png',  imageOld: '/images/destinations/The Leeward Antilles-original.jpg', href: '/charters/destinations/carabbean/leeward-antilles-v11' },
  { name: 'Windward Islands',      image: '/images/pagesCaraibes/windward_island.png',   imageOld: '/images/destinations/the Windward Islands-original.jpg', href: '/charters/destinations/carabbean/windward-islands-v11' },
  { name: 'Turks & Caicos',        image: '/images/pagesCaraibes/turks_caicos.png',      imageOld: '/images/destinations/Turks and Caicos-original.jpg',    href: '/charters/destinations/carabbean/turks-caicos-v11' },
  { name: 'Trinidad & Tobago',     image: '/images/pagesCaraibes/unnamed.jpg',           imageOld: '/images/destinations/Trinidad and Tobago-original.jpg', href: '/charters/destinations/carabbean/trinidad-tobago-v11' },
  { name: 'Grand Cayman',          image: '/images/pagesCaraibes/grand_cayman.png',      imageOld: '/images/destinations/Cayman Islands-original.jpg',      href: '/charters/destinations/carabbean/grand-cayman-v11' },
  { name: 'Emerging Destinations', image: '/images/pagesCaraibes/emergencyfilter.jpg',   imageOld: '/images/pagesCaraibes/emergency.png',                    href: '/charters/destinations/carabbean/emerging-destinations-v11' },
];

// ── Groupes accordéon ──────────────────────────────────────────────────────────
const islandGroups = [
  { id: 1, name: 'Greater Antilles',      islands: ['Cuba', 'Hispaniola', 'Jamaica', 'Puerto Rico'] },
  { id: 2, name: 'Leeward Islands',       islands: ['Anguilla', 'Saint-Martin / Sint Maarten', 'Saint-Barthélemy', 'Saba & Saint-Eustache', 'Saint-Kitts & Nevis', 'Antigua & Barbuda', 'Montserrat', 'Guadeloupe'] },
  { id: 3, name: 'Leeward Antilles',      islands: ['Aruba', 'Bonaire', 'Curaçao', 'Saint Thomas (USVI)', 'Saint Croix (USVI)', 'Saint John (USVI)', 'Saint James (USVI)', 'Buck Island (USVI)', 'Tortola (BVI)', 'Peter Island (BVI)', 'Jost Van Dyke (BVI)', 'Virgin Gorda (BVI)', 'Anegada (BVI)'] },
  { id: 4, name: 'Windward Islands',      islands: ['Dominica', 'Martinique', 'Saint Lucia', 'Saint Vincent & the Grenadines', 'Mustique', 'Canouan', 'Bequia', 'Tobago Cays', 'Grenada', 'Carriacou', 'Barbados'] },
  { id: 5, name: 'Turks & Caicos',        islands: ['Providenciales', 'Grand Turk', 'South Caicos', 'West Caicos'] },
  { id: 6, name: 'Trinidad & Tobago',     islands: ['Trinidad', 'Tobago'] },
  { id: 7, name: 'Grand Cayman',          islands: ['Grand Cayman', 'Cayman Brac', 'Little Cayman'] },
  { id: 8, name: 'Emerging Destinations', islands: ['Barbuda', 'Petite Martinique', 'Redonda', 'Aves Island', 'Sombrero Island'] },
];

// ── Données cercles ────────────────────────────────────────────────────────────
// nameBelow: true = nom affiché sous le rond (nouvelles destinations avec photo flowers)
const popularDestinations = [
  { name: 'Saint-Vincent-et-les-Grenadines', image: '/images/destinations/flowers/Saint-Vincent-et-les-Grenadines.jpg',  href: '/yachts?destination=saint-vincent', nameBelow: true },
  { name: 'Antigua et Barbuda',               image: '/images/destinations/flowers/Antigua et Barbuda.jpeg',              href: '/yachts?destination=antigua',     nameBelow: true },
  { name: 'British Virgin Islands',           image: '/images/destinations/flowers/British Virgin Islands.jpg',           href: '/yachts?destination=bvi',         nameBelow: true },
  { name: 'Saint-Martin / Sint Maarten',      image: '/images/destinations/flowers/Saint-Martin  Sint Maarten.jpg',       href: '/yachts?destination=saint-martin', nameBelow: true },
  { name: 'St Barthélémy',                     image: '/images/destinations/flowers/St barth Allamanda.jpg',               href: '/yachts?destination=st-barts',    nameBelow: true },
];

// ── FAQ ────────────────────────────────────────────────────────────────────────
export const faqItems = [
  {
    q: 'How flexible are charter durations?',
    a: 'Your yacht experience can last from a weekend escape to a month-long voyage, depending on availability. While week-long charters are standard, we gladly accommodate shorter or extended stays tailored to your schedule.',
  },
  {
    q: 'Motor yacht or sailboat — which is right for me?',
    a: 'Motor yachts offer speed and luxury, perfect for exploring multiple destinations effortlessly. Sailboats provide a traditional, intimate experience for those who love the art of sailing. Our team will help you choose based on your preferences.',
  },
  {
    q: 'Can I charter for less than a week?',
    a: 'Yes! While week-long charters are most common, 3–5 day charters may be available depending on the yacht and season. Ask your broker about flexible options.',
  },
  {
    q: 'When can I start my charter?',
    a: 'You choose the dates! Whether it\'s a summer cruise in the Mediterranean or a winter getaway in the Caribbean, we\'ll secure your preferred yacht. Popular seasons book quickly — reserve early for the best selection.',
  },
  {
    q: 'How are charter rates calculated?',
    a: 'Rates are typically quoted per week, with adjustments for high vs. low season and shorter or longer charters (daily rates can be prorated). Your broker will provide a transparent, customized quote — no hidden fees.',
  },
  {
    q: "What's included in the charter fee?",
    a: 'Your fee covers the luxury yacht and all amenities (jacuzzi, water toys, entertainment systems), a professional crew (captain, chef, stewardess), and comprehensive insurance. Not included: marina fees, fuel, local taxes, VAT, and special requests.',
  },
  {
    q: 'How do I book a yacht charter?',
    a: 'Consult our brokers to select the perfect yacht, confirm availability for your dates, then receive your itinerary and agreement and secure your booking with a deposit. We handle the rest.',
  },
  {
    q: "What's the cancellation policy?",
    a: 'Policies vary, but many offer flexible rescheduling (e.g., 80% refund if canceled 30+ days in advance) and travel insurance options. Your broker will explain the details.',
  },
  {
    q: 'Can I customize my itinerary?',
    a: 'Absolutely! Your broker and captain will design a bespoke route — whether you dream of secluded coves in Greece or vibrant nightlife in St. Tropez. Weather and local regulations may influence planning, but we\'ll ensure an unforgettable journey.',
  },
  {
    q: 'Is the yacht entirely private for my group?',
    a: 'Yes! The yacht is exclusively yours, with full access to all amenities. Some marine areas have restrictions, but your crew will guide you.',
  },
  {
    q: 'Can I scuba dive from the yacht?',
    a: 'Certified divers (PADI or equivalent) can use onboard equipment. Beginners may arrange rendezvous diving or introductory courses. Let us know in advance — we\'ll organize everything.',
  },
  {
    q: 'Are there smoking areas onboard?',
    a: 'Smoking is usually allowed in designated outdoor areas (e.g., the aft deck). Check with your broker for specifics.',
  },
  {
    q: 'Should I tip the crew?',
    a: 'Tipping is optional but appreciated. A 10–20% gratuity (based on the charter fee) is standard for exceptional service.',
  },
  {
    q: 'How many guests can sleep onboard?',
    a: 'Most luxury yachts accommodate up to 12 guests, depending on cabin layout. Need more space? Ask about our larger superyachts or flotilla charters.',
  },
  {
    q: 'How do you personalize my experience?',
    a: 'Before your trip, share your preferences: culinary tastes, activities (helicopter tours, spa treatments, beach picnics), and special occasions (birthdays, anniversaries). We\'ll ensure every detail is tailored to you.',
  },
  {
    q: 'Can you arrange shore excursions?',
    a: 'Yes! Whether it\'s VIP beach club access, private tours, or Michelin-starred dining, your crew will orchestrate seamless experiences ashore.',
  },
  {
    q: 'Do I need travel insurance?',
    a: 'We strongly recommend insurance to protect against cancellations, medical emergencies, or weather delays. Your broker can advise on the best options.',
  },
];

// ── Hook reveal ────────────────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// Hook : déclenche `lit=true` quand l'élément entre dans le viewport.
// Si `replay=true`, se rejoue à chaque entrée/sortie ; sinon, état permanent.
function useScrollLit(delayMs = 0, replay = false) {
  const ref = useRef(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const timerRef = { current: null };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => setLit(true), delayMs);
          if (!replay) io.disconnect();
        } else if (replay) {
          clearTimeout(timerRef.current);
          setLit(false);
        }
      });
    }, { threshold: 0.25 });
    io.observe(el);
    return () => { clearTimeout(timerRef.current); io.disconnect(); };
  }, [delayMs, replay]);
  return [ref, lit, setLit];
}

// Tracker global de la direction de scroll (singleton côté client).
// Lu par useScrollOscillate au moment où chaque carte entre dans le viewport.
let __scrollDir = 'down';
let __lastScrollY = 0;
if (typeof window !== 'undefined') {
  __lastScrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y === __lastScrollY) return;
    __scrollDir = y > __lastScrollY ? 'down' : 'up';
    __lastScrollY = y;
  }, { passive: true });
}

// Hook : oscille `lit` entre true/false tant que l'élément est en viewport.
// - scroll vers le BAS : délai séquentiel = index * sequentialStepMs (ordre)
// - scroll vers le HAUT : délai random (0-randomMaxMs) pour effet aléatoire
// Puis toggle filtrée ↔ originale toutes les `intervalMs` ms.
function useScrollOscillate({ index = 0, sequentialStepMs = 200, randomMaxMs = 1200, intervalMs = 6000 } = {}) {
  const ref = useRef(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    let inView = false;
    let startTimer = null;
    let interval = null;
    const stop = () => {
      clearTimeout(startTimer);
      clearInterval(interval);
      startTimer = null;
      interval = null;
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !inView) {
          inView = true;
          const delay = __scrollDir === 'down'
            ? index * sequentialStepMs
            : Math.floor(Math.random() * randomMaxMs);
          startTimer = setTimeout(() => {
            setLit(true);
            interval = setInterval(() => setLit((v) => !v), intervalMs);
          }, delay);
        } else if (!entry.isIntersecting && inView) {
          inView = false;
          stop();
          setLit(false);
        }
      });
    }, { threshold: 0.25 });
    io.observe(el);
    return () => { stop(); io.disconnect(); };
  }, [index, sequentialStepMs, randomMaxMs, intervalMs]);
  return [ref, lit, setLit];
}

// ── Carte rectangulaire ────────────────────────────────────────────────────────
// En vue : cascade en ordre au scroll bas, aléatoire au scroll haut, puis
// oscillation perpétuelle filtrée ↔ originale toutes les 6s (transitions 3s).
// sizeClass : hauteur / format de la case (defaut inchange) ; ex. carres / rectangles
// des grilles 12 colonnes (client 2026-12-06).
// position (optionnel, client 2026-12-21) : cadrage de la photo dans la case (object-position).
export function DestCard({ name, image, imageOld, href, index = 0, sizeClass = 'h-[220px] md:h-[280px]', position }) {
  const [ref, lit, setLit] = useScrollOscillate({ index, sequentialStepMs: 400, randomMaxMs: 2000, intervalMs: 8000 });
  function handleClick(e) {
    e.preventDefault(); setLit(true);
    // Sans lien (ex. /charters/destinations/bahamas) : la carte s'eclaire seulement.
    if (href) setTimeout(() => { window.location.href = href; }, 800);
  }
  return (
    <a ref={ref} href={href} onClick={handleClick}
      onMouseEnter={() => setLit(true)}
      onTouchStart={() => setLit(true)}
      className={`relative overflow-hidden block cursor-pointer ${sizeClass}`}>
      {/* Fondu enchaîné via le flou :
          - Image qui disparaît : 3s, delay 0
          - Image qui apparaît  : 2.5s, delay 1.2s (démarre quand la 1ère est mi-floue) */}
      {/* Nouvelle image (filtrée) */}
      <Image src={image} alt={name} fill
        className={`object-cover ease-[cubic-bezier(0.4,0,0.2,1)] ${lit ? 'opacity-0 blur-md' : 'opacity-100 blur-0'}`}
        style={{ objectPosition: position, transitionProperty: 'opacity, filter', transitionDuration: lit ? '3000ms' : '2500ms', transitionDelay: lit ? '0ms' : '1200ms' }} />
      {/* Ancienne image colorée (originale) */}
      {imageOld && (
        <Image src={imageOld} alt={name} fill
          className={`object-cover ease-[cubic-bezier(0.4,0,0.2,1)] ${lit ? 'opacity-100 blur-0' : 'opacity-0 blur-md'}`}
          style={{ objectPosition: position, transitionProperty: 'opacity, filter', transitionDuration: lit ? '2500ms' : '3000ms', transitionDelay: lit ? '1200ms' : '0ms' }} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      <div className={`absolute bottom-0 left-0 right-0 h-px bg-[#c2622a] transition-opacity duration-[3000ms] ${lit ? 'opacity-100' : 'opacity-0'}`} />
      <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5">
        {/* Noms de nouveau affiches sur les cases (client 2026-11-20). */}
        <h3 className={`trajan-regular text-xs md:text-sm uppercase tracking-[0.15em] transition-colors duration-[3000ms] ${lit ? 'text-[#c2622a]' : 'text-[#acb0cd]'}`}>
          {name}
        </h3>
      </div>
    </a>
  );
}

// ── Bandeau st-barth + CTA — brightness filtré au début, couleur normale au scroll
// src : photo du bandeau (defaut = photo Caraibes ; /charters/destinations/bahamas passe la sienne).
// slideTitle (pages destination, client 2026-12-30) : le cadre « Plan Your … Charter » arrive
// depuis la gauche quand la section entre dans l'ecran.
export function StBarthBandeau({ children, src = '/images/destinations/Caraibes_charters.png', slideTitle = false }) {
  const [ref, lit] = useScrollLit(200);
  return (
    <div ref={ref} className={`relative h-[55vh] md:h-[75vh] overflow-hidden${slideTitle ? ` sb-slide${lit ? ' sb-lit' : ''}` : ''}`}>
      {slideTitle && (
        <style>{`
          .sb-slide div:has(> h2) { opacity: 0; transform: translateX(-60vw); transition: transform 1.6s cubic-bezier(0.22,1,0.36,1) .2s, opacity 1.2s ease .2s; }
          .sb-slide.sb-lit div:has(> h2) { opacity: 1; transform: translateX(0); }
          @media (prefers-reduced-motion: reduce) { .sb-slide div:has(> h2) { opacity: 1; transform: none; transition: none; } }
        `}</style>
      )}
      <Image
        src={src}
        alt=""
        fill
        className={`object-cover transition-all duration-[2000ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${lit ? 'brightness-100 blur-0' : 'brightness-50 blur-md'}`}
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #26272a 0%, transparent 30%, transparent 55%, #26272a 100%)' }} />
      {children}
    </div>
  );
}

// ── Bandeau photo : commence en version filtrée puis bascule en couleur
// (originale) au scroll, et reste ainsi à la fin. Transition fluide 1.5s.
function BandeauPhoto({ src, srcOld, position = 'center', full = false, aspect, heightClass = 'h-[45vh] md:h-[70vh]', filterCls = '', filterClsOld = '', contain = false, videoSrc = null }) {
  // contain=true : image ENTIERE visible (object-contain, rien de rogne sur les cotes) sur
  // fond sombre. Sinon object-cover (remplit, peut rogner).
  const fitCls = contain ? 'object-contain' : 'object-cover';
  // filterCls : filtre CSS de l'image affichee AU REPOS (src). filterClsOld : filtre de
  // l'image REVELEE au scroll (srcOld). Deux filtres DIFFERENTS -> la transition est VISIBLE
  // (repos assombri/desature -> revele plus lumineux/colore, facon cocomer ; cf. halal beach).
  // NB les bandeaux ont deja `blur-0` (Tailwind) qui ECRASE le `saturate(1.3)` global : il
  // faut donc passer le filtre ici ; il se compose avec le blur dans le meme filter Tailwind.
  const fxCls = filterCls ? filterCls + ' ' : '';
  const fxClsOld = (filterClsOld || filterCls) ? (filterClsOld || filterCls) + ' ' : '';
  const [ref, lit] = useScrollLit(200);
  // full : PLEINE LARGEUR au RATIO de la photo (prop aspect). Le conteneur fait 100% de
  // large, sa hauteur suit le ratio -> la photo entiere remplit le bandeau bord a bord,
  // SANS rognage et SANS bordure (une photo portrait donne un bandeau haut). Degrade
  // retire en mode full.
  // Sinon : bande pleine largeur, object-cover ; heightClass regle la hauteur et
  // position le cadrage.
  // Variante VIDEO : boucle muette, filtre gris au repos -> coloré revele au scroll (meme
  // logique de filtres que les images). Aucune transition entre 2 sources : c'est le filtre
  // qui change. (Etait utilise sur halal ; le bandeau y a ete retire avec la video.)
  if (videoSrc) {
    return (
      <div
        ref={ref}
        className={`relative overflow-hidden w-full bg-[#26272a] ${full ? '' : heightClass}`}
        style={full ? { aspectRatio: aspect } : undefined}
      >
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          src={videoSrc}
          autoPlay muted loop playsInline
          className={`absolute inset-0 w-full h-full ${fitCls} ease-[cubic-bezier(0.4,0,0.2,1)] ${lit ? fxClsOld : fxCls}`}
          style={{ objectPosition: position, transitionProperty: 'filter', transitionDuration: '2500ms', transitionDelay: lit ? '1200ms' : '0ms' }}
        />
      </div>
    );
  }
  const inner = (
    <div
      ref={ref}
      className={`relative overflow-hidden w-full ${contain ? 'bg-[#26272a]' : ''} ${full ? '' : heightClass}`}
      style={full ? { aspectRatio: aspect } : undefined}
    >
      {/* Fondu enchaîné asymétrique :
          - Sortante (filtrée) : 3s, delay 0
          - Entrante (originale) : 2.5s, delay 1.2s (apparait quand la 1ère est mi-floue) */}
      <Image src={src} alt="" fill
        className={`${fitCls} ease-[cubic-bezier(0.4,0,0.2,1)] ${fxCls}${lit && srcOld ? 'opacity-0 blur-md' : 'opacity-100 blur-0'}`}
        style={{ objectPosition: position, transitionProperty: 'opacity, filter', transitionDuration: lit && srcOld ? '3000ms' : '2500ms', transitionDelay: lit && srcOld ? '0ms' : '1200ms' }} />
      {/* Ancienne image (originale, finale) */}
      {srcOld && (
        <Image src={srcOld} alt="" fill
          className={`${fitCls} ease-[cubic-bezier(0.4,0,0.2,1)] ${fxClsOld}${lit ? 'opacity-100 blur-0' : 'opacity-0 blur-md'}`}
          style={{ objectPosition: position, transitionProperty: 'opacity, filter', transitionDuration: lit ? '2500ms' : '3000ms', transitionDelay: lit ? '1200ms' : '0ms' }} />
      )}
      {!full && (
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #26272a 0%, rgba(38,39,42,0.3) 25%, transparent 40%, transparent 50%, rgba(38,39,42,0.3) 72%, #26272a 100%)' }} />
      )}
    </div>
  );
  return inner;
}

// ── Cercle ─────────────────────────────────────────────────────────────────────
function CircleCard({ name, image, nameBelow = false }) {
  const [lit, setLit] = useState(false);
  const timerRef = useRef(null);
  function activate() { clearTimeout(timerRef.current); setLit(true); }
  function deactivate() { timerRef.current = setTimeout(() => setLit(false), 1500); }
  // Taille : plus grande pour les nouvelles destinations (nameBelow)
  const size = nameBelow
    ? 'w-[130px] h-[130px] md:w-[155px] md:h-[155px]'
    : 'w-[110px] h-[110px] md:w-[130px] md:h-[130px]';
  const wrapper = nameBelow ? '160px' : '135px';
  return (
    <div
      onClick={activate} onMouseEnter={activate} onMouseLeave={deactivate}
      onTouchStart={activate} onTouchEnd={deactivate}
      className="flex flex-col items-center shrink-0 snap-center cursor-pointer gap-2 px-0 py-1"
      style={{ width: wrapper }}>
      {/* border séparé de overflow-hidden pour ne pas être coupé */}
      <div
        className="rounded-full border-4 transition-all duration-300 p-0.5"
        style={{ borderColor: '#C0C0C0', transform: lit ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.3s' }}>
        <div className={`relative ${size} rounded-full overflow-hidden`}>
          <Image src={image} alt={name} fill className={`object-cover transition-all duration-500 ${lit ? 'brightness-100 grayscale-0 scale-110' : 'brightness-75 grayscale'}`} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/80" />
          {!nameBelow && (
            <div className="absolute inset-0 flex items-end justify-center pb-3 px-1">
              <h3 className="trajan-regular text-[9px] md:text-[10px] font-bold text-center uppercase tracking-wide leading-tight text-white">{name}</h3>
            </div>
          )}
        </div>
      </div>
      {nameBelow && (
        <h3 className="trajan-regular text-[9px] md:text-[10px] font-bold text-center uppercase tracking-wide leading-tight text-[#acb0cd] px-1">{name}</h3>
      )}
    </div>
  );
}

// ── Modal carte : un point sur l'île cliquée ──────────────────────────────────
// Leaflet chargé via CDN (comme test-region-map). island = { name, coords }.
export function IslandMapModal({ island, onClose, children }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [leafletReady, setLeafletReady] = useState(false);

  // Charger Leaflet (CSS + JS) une seule fois pour toute la page
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.L) { setLeafletReady(true); return; }

    if (!document.querySelector('link[data-leaflet-css]')) {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      css.setAttribute('data-leaflet-css', '');
      document.head.appendChild(css);
    }

    const existing = document.querySelector('script[data-leaflet-js]');
    if (existing) {
      if (window.L) setLeafletReady(true);
      else existing.addEventListener('load', () => setLeafletReady(true));
      return;
    }
    const js = document.createElement('script');
    js.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    js.setAttribute('data-leaflet-js', '');
    js.onload = () => setLeafletReady(true);
    document.body.appendChild(js);
  }, []);

  // Init la carte + marker dès que Leaflet est prêt et qu'une île est sélectionnée
  useEffect(() => {
    if (!leafletReady || !island || !island.coords || !mapRef.current) return;
    const L = window.L;
    const map = L.map(mapRef.current, {
      center: island.coords,
      zoom: 5,
      scrollWheelZoom: false,
      ...WORLD_MAP_OPTIONS,
    });
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    const icon = L.divIcon({
      className: 'island-modal-marker',
      html: `<div style="width:16px;height:16px;background:#c2622a;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 2px #c2622a,0 2px 8px rgba(0,0,0,0.6)"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
    L.marker(island.coords, { icon }).addTo(map)
      .bindTooltip(island.name, { permanent: true, direction: 'right', offset: [10, 0], className: 'island-modal-label' });

    // La modal s'ouvre après le rendu → recalcule la taille de la carte, puis
    // ouvre sur le monde entier (client 2026-09-30).
    const t = setTimeout(() => fitWholeWorld(map), 150);
    return () => { clearTimeout(t); map.remove(); mapInstanceRef.current = null; };
  }, [leafletReady, island]);

  // Fermeture clavier (Échap)
  useEffect(() => {
    if (!island) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [island, onClose]);

  if (!island) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <style>{`
        .leaflet-tooltip.island-modal-label {
          background: rgba(255,255,255,0.9) !important; border: 1px solid #c2622a !important;
          box-shadow: 0 1px 4px rgba(0,0,0,0.3) !important;
          color: #26272a; font-family: system-ui, sans-serif; font-size: 12px; font-weight: 700;
          padding: 2px 7px; letter-spacing: 0.2px; border-radius: 6px;
        }
        .leaflet-tooltip.island-modal-label::before { display: none !important; }
        ${darkMapCss('island-dark-map')}
      `}</style>
      <div className="relative w-full max-w-3xl bg-[#2e2f32] rounded-2xl border border-[#C0C0C0]/30 overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#c2622a]" />
            <h3 className="trajan-regular text-[#acb0cd] text-sm md:text-base uppercase tracking-[0.15em]">{island.name}</h3>
          </div>
          <button onClick={onClose} aria-label="Fermer"
            className="w-8 h-8 flex items-center justify-center rounded-full border border-[#C0C0C0]/30 text-[#acb0cd] hover:border-[#c2622a] hover:text-[#c2622a] transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="relative h-[55vh] md:h-[60vh] bg-[#3a3b3f]">
          <div ref={mapRef} className="island-dark-map absolute inset-0" />
          {!leafletReady && (
            <div className="absolute inset-0 flex items-center justify-center text-[#acb0cd]/70 text-sm">
              Chargement de la carte…
            </div>
          )}
        </div>
        {/* Contenu optionnel sous la carte (ex. statut d'acces Arctic, 2026-11-17). */}
        {children}
      </div>
    </div>
  );
}

// ── Accordéon groupe (destinations by region) ─────────────────────────────────
function IslandGroup({ group, defaultOpen, onIslandSelect }) {
  const [open, setOpen] = useState(defaultOpen || false);
  return (
    <div className="border-b border-white/10">
      <button onClick={() => setOpen(o => !o)}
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
          {group.islands.map((island, i) => {
            const coords = getIslandCoords(island);
            return (
              <button key={i} type="button"
                onClick={() => coords && onIslandSelect({ name: island, coords })}
                disabled={!coords}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C0C0C0]/40 bg-[#26272a] text-[#acb0cd] text-xs transition-colors hover:border-[#c2622a] hover:text-[#c2622a] cursor-pointer disabled:opacity-50 disabled:cursor-default">
                <span className="text-[#c2622a] text-[8px]">›</span>
                {island}
                <MapPin className="w-3 h-3 text-[#c2622a]/70" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Accordéon FAQ ─────────────────────────────────────────────────────────────
export function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button onClick={() => setOpen(o => !o)}
        className="w-full flex items-start justify-between py-5 text-left group cursor-pointer gap-3">
        <div className="flex-1">
          <span className="trajan-regular text-[#acb0cd] text-sm md:text-base uppercase tracking-[0.15em] group-hover:text-[#c2622a] transition-colors duration-300 leading-snug block text-center md:text-left">
            {q}
          </span>
        </div>
        <span className={`text-[#B87333] transition-transform duration-300 text-3xl leading-none mt-1 shrink-0 font-light ${open ? 'rotate-45' : ''}`}>+</span>
      </button>
      {open && (
        <div className="pb-5 px-1">
          <p className="text-[#acb0cd]/70 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

// ── Trait blanc (title-line.png) ───────────────────────────────────────────────
// Charte: pas de trait orange sous les titres → on utilise toujours le title-line blanc.
function BurntLine() {
  return (
    <div className="relative w-32 h-6 mx-auto my-4 md:my-6">
      <Image src="/images/title-line.png" alt="" fill className="object-contain" />
    </div>
  );
}

// ── Section fond ───────────────────────────────────────────────────────────────
/** Grille des 8 cases « Caribbean Islands » seule (parcours Group, client 2026-11-01) :
 *  meme rendu que dans la page, chaque case ouvre `${hrefBase}/<sous-region>`. */
export function CaribbeanIslandsGrid({ hrefBase }) {
  const cards = caribbeanIslands.map((c) => ({ ...c, href: caribbeanCaseHref(hrefBase, c.name) || c.href }));
  return (
    <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16" bg="/images/services-bg.png">
      <div className="max-w-7xl mx-auto">
        <RevealBlock label="Explore" title="Caribbean Islands" sub="The most sought-after islands for luxury yacht charters" />
        {/* Grille sans case vide (client 2026-11-19) : 3 colonnes, rectangle a gauche
            en ligne 1 puis 2 lignes de 3 ; telephone : 2 colonnes de carres. */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/10">
          {cards.slice(0, 8).map((island, i) => (
            <div key={i} className={i === 0 ? 'md:col-span-2' : ''}><DestCard index={i} {...island} /></div>
          ))}
        </div>
      </div>
    </CloudSection>
  );
}

export function CloudSection({ children, className = '', bg = '/images/services-bg.png', gray = false, id }) {
  return (
    <div id={id} className={`relative ${className}`}>
      <div className="absolute inset-0 z-0">
        {/* gray : nuages en gris (grayscale) — utilise sur la halal pour que le fond
            nuageux continue en gris derriere le slide (cf. HalalLateralScroll). */}
        <Image src={bg} alt="" fill className={`object-cover opacity-55 ${gray ? 'grayscale' : ''}`} />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function RevealBlock({ label, title, sub, useTitleLine = false }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="text-center mb-10 md:mb-14 reveal-up">
      <p className="text-[#c2622a] text-xs md:text-sm uppercase tracking-[0.3em] mb-3 font-light">{label}</p>
      <h2 className="trajan-regular text-xl md:text-3xl uppercase tracking-[0.1em] md:tracking-[0.12em] text-[#acb0cd] mb-2">{title}</h2>
      {useTitleLine
        ? <div className="relative w-32 h-7 mx-auto my-4 md:my-6"><Image src="/images/title-line.png" alt="" fill className="object-contain" /></div>
        : <BurntLine />
      }
      {sub && <p className="text-[#acb0cd]/50 text-sm md:text-base uppercase tracking-[0.1em] px-4">{sub}</p>}
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────
// Le hero est parametrable (mêmes valeurs qu'avant par defaut) pour permettre de
// reutiliser tout le contenu v15 avec un hero different — cf. /charters/halal/caribbean.
export default function CaribbeanV15Page({
  // islandHrefBase : les 8 cases « Caribbean Islands » ouvrent la page bateaux de chaque
  // case dans un parcours (ex. '/charters/last-minute/caribbean', client 2026-10-04).
  // Defaut null = liens d'origine vers les pages sous-regions.
  islandHrefBase = null,
  heroImageMobile = '/images/yachts/yatch2.jpeg',
  heroImageDesktop = '/images/yachts/Yatch_desktop.png',
  heroTitle = 'The Caribbean',
  heroSubtitle = 'The Ultimate Luxury Yachting Destination',
  intro = null,
  // introNode : bloc JSX libre insere sous le hero (ex. la section a scroll lateral de
  // /charters/halal/caribbean). Defaut null = aucune regression.
  introNode = null,
  // showDescription=false masque le bloc des 4 paragraphes "A paradise of turquoise
  // waters..." (cf. /charters/halal/caribbean). Defaut true = aucune regression sur
  // /charters/destinations/caribbean et caribbean-v15.
  showDescription = true,
  // showCocomer=false masque le bandeau photo cocomer (cf. /charters/halal/caribbean).
  // Defaut true = aucune regression sur les autres pages basees sur la v15.
  showCocomer = true,
  // cocomerAspect : ratio du bandeau cocomer (mode full). Defaut = ratio de l'ancienne
  // photo. Une page peut le surcharger au ratio de sa propre video.
  cocomerAspect = '864 / 1184',
  // cocomerSrc/cocomerSrcOld : image du bandeau cocomer (repos / revelee). Defaut = les 2
  // fichiers cocomer. cocomerFilter/cocomerFilterOld : filtres CSS repos/revele -> quand la
  // meme image est passee aux deux, la transition gris->couleur vient des filtres (cf. halal).
  cocomerSrc = null,
  cocomerSrcOld = null,
  cocomerFilter = '',
  cocomerFilterOld = '',
  cocomerContain = false,
  // cocomerVideo : si fourni, le bandeau cocomer devient une VIDEO. Plus aucun
  // repli par defaut depuis le retrait de la video de bois flotte.
  cocomerVideo = null,
  // showShowcase=true remplace le bandeau cocomer par la section "cartes flottantes"
  // (reproduction de l'animation alethia.earth ; cf. CaribbeanShowcase). Defaut false
  // = aucune regression (halal + route /caribbean-v15 gardent le cocomer). Active
  // uniquement sur la page canonique /charters/destinations/caribbean.
  showShowcase = false,
  // palmiersSrc : remplace la photo du bandeau "palmiers" (le bandeau situe plus bas, apres
  // la section Destinations by Region) — cf. /charters/halal/caribbean qui y met la photo
  // "beach". palmiersAspect = son ratio (mode full). Defaut null = bandeau palmiers d'origine.
  palmiersSrc = null,
  // showPalmiers=false : retire le bandeau palmiers/beach (client 2026-09-28 sur
  // /charters/destinations/caribbean-v15). Defaut true = aucune regression ailleurs.
  showPalmiers = true,
  palmiersAspect = null,
  palmiersSrcOld = null,
  // palmiersFilter : filtre CSS du bandeau palmiers/beach au repos ; palmiersFilterOld : filtre
  // de l'image revelee au scroll (cf. halal : beach assombri, transition visible). Defaut ''.
  palmiersFilter = '',
  palmiersFilterOld = '',
  // extraFlowers : ronds de fleurs supplementaires ajoutes a la fin des Popular
  // Destinations (cf. /charters/halal/caribbean : fleurs nationales des Caraibes).
  // Defaut [] = aucune regression ailleurs. Meme forme que popularDestinations.
  extraFlowers = [],
  // hideDefaultFlowers=true : masque les 5 fleurs d'origine et n'affiche que
  // extraFlowers (cf. /charters/halal/caribbean). Defaut false = aucune regression.
  hideDefaultFlowers = false,
  // heroTextLow : descend le bloc titre du hero (desktop) tout en bas de la photo
  // (cf. /charters/halal/caribbean, dont le hero a une photo differente). Defaut false
  // = hero inchange sur /charters/destinations/caribbean.
  heroTextLow = false,
  // grayClouds : passe TOUS les fonds nuageux de la page en GRIS et unifie leur texture
  // (nuagesAncien partout) — fond nuageux continu et homogene sur toute la page, qui
  // demarre au hero et garde l'alternance des bandes (cf. /charters/halal/caribbean).
  // Defaut false = aucune regression (services-bg colore ailleurs).
  grayClouds = false,
  // heroNode : remplace ENTIEREMENT le hero (image + titre mobile) par un noeud libre
  // (ex. un hero video). Defaut null = hero image d'origine (aucune regression).
  // heroSansMedia : le bloc hero est conserve (hauteur, titre, sous-titre,
  // degrade) mais SANS video ni photo — seul le fond du site reste.
  // Demande client 2026-09-14 pour /charters/halal/caribbean. Par defaut
  // false : aucune des autres pages qui utilisent cette base n'est affectee.
  heroSansMedia = false,
  heroNode = null,
  // heroVideo : si fourni, le hero devient une VIDEO plein cadre (boucle muette) avec le
  // titre en overlay. Defaut = la video aerienne (toutes les pages Caraibes v15 sauf halal,
  // qui passe heroVideo={null} pour garder sa photo portrait).
  heroVideo = '/media/quality/aerial/hero-aerial-portrait.mp4',
  // heroVideoContain=true : video ENTIERE visible (object-contain, jamais rognee/zoomee).
  // Defaut false = object-cover cadre en haut (object-top) : le sujet (nageur) reste visible.
  heroVideoContain = false,
  // showcaseBandVideo : si fourni (avec showShowcase=true), ajoute un bandeau video pleine
  // largeur juste APRES la section "cartes flottantes" (cf. /charters/last-minute/caribbean).
  // Defaut null = aucune regression sur /charters/destinations/caribbean.
  showcaseBandVideo = null,
  // showcaseBandFull=false : bande a hauteur fixe (heightClass, object-cover) au lieu du
  // ratio natif de la video (full) — utile pour une source portrait qui donnerait une bande
  // trop haute en mode full. Defaut true = comportement full d'origine.
  showcaseBandFull = true,
} = {}) {
  const heroRef = useRef(null);
  const [activeIsland, setActiveIsland] = useState(null);
  const islandCards = islandHrefBase
    ? caribbeanIslands.map((c) => ({ ...c, href: caribbeanCaseHref(islandHrefBase, c.name) || c.href }))
    : caribbeanIslands;
  // Bloc description : seul le 1er paragraphe est visible ; les 3 suivants sont
  // replies derriere un bouton "See more".
  const [descOpen, setDescOpen] = useState(false);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    requestAnimationFrame(() => { el.classList.add('revealed'); });
  }, []);

  return (
    <>
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* overflow-x-clip (et non -hidden) : -hidden fait de cette div un conteneur de
          scroll, ce qui CASSE position:sticky pour ses descendants (le pin du scroll
          lateral halal ne tenait pas). -clip masque le debordement horizontal a
          l'identique sans creer de conteneur de scroll. */}
      <div className="bg-[#26272a] text-[#acb0cd] overflow-x-clip">

        {/* ══ HERO ══ (heroNode remplace tout le hero si fourni ; sinon heroVideo -> video) */}
        {heroNode ? heroNode : (heroVideo || heroSansMedia) ? (
          <section className="relative pt-[70px] md:pt-0 h-[70vh] md:h-[86vh] overflow-hidden bg-[#26272a]">
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            {heroVideo && (
              <video src={heroVideo} autoPlay muted loop playsInline className={`absolute inset-0 w-full h-full ${heroVideoContain ? 'object-contain object-center' : 'object-cover'}`} style={heroVideoContain ? undefined : { objectPosition: '50% 75%' }} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
            {/* Titre SOUS le nageur (visible vers 32% de hauteur dans la video) */}
            <div className={`absolute inset-x-0 flex flex-col items-center px-4 ${heroTextLow ? 'bottom-[8%] md:bottom-[10%]' : 'top-[46%]'}`}>
              <div ref={heroRef} className="reveal-up flex flex-col items-center w-full">
                <h1 className="trajan-regular text-4xl md:text-6xl lg:text-7xl uppercase tracking-[0.15em] text-[#acb0cd] text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                  {heroTitle}
                </h1>
                <BurntLine />
                <p className="text-[#acb0cd] text-base md:text-xl uppercase tracking-[0.25em] font-light text-center drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">
                  {heroSubtitle}
                </p>
              </div>
            </div>
          </section>
        ) : (
        <>
        {/* Mobile : aspect-[6/5] + object-cover, titre EN-DESSOUS.
            Desktop : image pleine largeur (natural ratio), titre OVERLAY en bas avec dégradé. */}
        <div className="pt-[70px] md:pt-0 bg-[#26272a]">
          {/* Mobile : image seule */}
          <div className="relative aspect-[6/5] md:hidden">
            <Image src={heroImageMobile} alt="" fill priority className="object-cover object-center" />
          </div>
          {/* Desktop : photo dediee (paysage) en pleine largeur, ratio naturel. */}
          <div className="hidden md:block relative w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImageDesktop}
              alt=""
              className="block w-full h-auto"
            />
            {/* Dégradé bas pour lisibilité du texte */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
            {/* Texte overlay */}
            <div className={`absolute inset-x-0 bottom-0 flex flex-col items-center px-4 ${heroTextLow ? 'pb-3 md:pb-6' : 'pb-10 md:pb-16'}`}>
              <div ref={heroRef} className="reveal-up flex flex-col items-center w-full">
                <h1 className="trajan-regular text-6xl lg:text-7xl uppercase tracking-[0.15em] text-[#acb0cd] text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                  {heroTitle}
                </h1>
                <BurntLine />
                <p className="text-[#acb0cd] text-xl uppercase tracking-[0.25em] font-light text-center drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">
                  {heroSubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ══ TITRE mobile (sous l'image, desktop : caché) ══ */}
        <div className="bg-[#26272a] px-4 py-10 flex flex-col items-center md:hidden">
          <div className="flex flex-col items-center w-full">
            <h1 className="trajan-regular text-3xl uppercase tracking-[0.1em] text-[#acb0cd] text-center">
              The Caribbean
            </h1>
            <BurntLine />
            <p className="text-[#acb0cd] text-sm uppercase tracking-[0.15em] font-light text-center">
              The Ultimate Luxury Yachting Destination
            </p>
          </div>
        </div>
        </>
        )}

        {/* ══ INTRO parametrable (paragraphe simple, centre) — juste sous le hero ══ */}
        {intro && (
          <CloudSection className="bg-[#26272a] pt-14 md:pt-24 pb-14 md:pb-20 px-5 md:px-20" bg="/images/nuagesAncien.png" gray={grayClouds}>
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-[#acb0cd] text-base md:text-lg leading-relaxed">{intro}</p>
            </div>
          </CloudSection>
        )}

        {/* ══ Bloc JSX libre (ex. scroll lateral halal) — APRES l'intro centree ══ */}
        {introNode}

        {/* ══ DESCRIPTION (masquable : showDescription) ══ */}
        {showDescription && (
        <CloudSection className="bg-[#26272a] py-14 md:py-28 px-5 md:px-20" bg="/images/nuagesAncien.png" gray={grayClouds}>
          <div className="max-w-4xl mx-auto text-center leading-relaxed space-y-5 md:space-y-6">
            <p className="text-lg md:text-2xl text-[#acb0cd]">
              A paradise of <span className="text-[#bd9973] font-semibold">turquoise waters</span>,{' '}
              <span className="text-[#bd9973] font-semibold">powder-white beaches</span>,{' '}
              <span className="text-[#bd9973] font-semibold">vibrant coral reefs</span>, and{' '}
              <span className="text-[#bd9973] font-semibold">lush tropical forests</span>,
              the Caribbean stands as{' '}
              <span className="text-[#bd9973] font-semibold">the world's premier destination</span> for luxury yacht charters.
            </p>

            {/* Paragraphes 2 a 4 : replies, revele par "See more" (transition de hauteur). */}
            <div
              className={`space-y-5 md:space-y-6 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${descOpen ? 'max-h-[1600px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <p className="text-base md:text-xl max-w-3xl mx-auto text-[#acb0cd]">
                From <span className="text-[#bd9973] font-semibold">untamed natural beauty</span> and pirate legends of the Leeward and Windward Islands to the opulence
                of <span className="text-[#bd9973] font-semibold">Michelin-starred restaurants</span> and{' '}
                <span className="text-[#bd9973] font-semibold">ultra-luxury resorts</span> in St. Martin and St. Barts, the Caribbean
                offers an unparalleled sailing experience.
              </p>
              <p className="text-base md:text-xl max-w-2xl mx-auto text-[#acb0cd]">
                Comprising <span className="text-[#bd9973] font-semibold">twenty-six countries</span> and over{' '}
                <span className="text-[#bd9973] font-semibold">seven hundred islands</span>, cays, and islets—including the Greater
                and Lesser Antilles—the Caribbean is a mosaic of crystal-clear seas, palm-fringed shores, and a rich
                cultural tapestry blending <span className="text-[#bd9973] font-semibold">Creole, French, Dutch, and British</span> influences.
              </p>
              <p className="text-sm md:text-lg max-w-xl mx-auto text-[#acb0cd]">
                For discerning clients seeking the finest in yacht charters, the Caribbean delivers a seamless blend
                of exclusivity and adventure. Whether it's the glamour of{' '}
                <span className="text-[#bd9973] font-semibold">Turks and Caicos</span>, the sophistication of{' '}
                <span className="text-[#bd9973] font-semibold">St. Barts</span>, or{' '}
                <span className="text-[#bd9973] font-semibold">private island resorts accessible only by sea</span>, this region promises an elite escape
                where every moment is crafted for the extraordinary.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setDescOpen((o) => !o)}
                aria-expanded={descOpen}
                style={{ borderColor: '#C0C0C0', color: '#c2622a' }}
                className="trajan-regular text-[11px] md:text-xs uppercase tracking-[0.25em] px-6 md:px-8 py-2.5 border rounded-full bg-[#26272a] hover:border-[#c2622a] transition-colors duration-300 cursor-pointer"
              >
                {descOpen ? 'See less' : 'See more'}
              </button>
            </div>
          </div>
        </CloudSection>
        )}

        {/* ══ Emplacement cocomer ══
            showShowcase : section "cartes flottantes" (animation alethia.earth) A LA PLACE
            du cocomer. Sinon (defaut) : bandeau photo cocomer d'origine (masquable via
            showCocomer). Photo portrait affichee ENTIERE, pleine largeur (full + aspect). */}
        {showShowcase ? (
          <>
            <CloudSection className="bg-[#26272a] py-16 md:py-24 px-4 md:px-16" bg={grayClouds ? '/images/nuagesAncien.png' : '/images/services-bg.png'} gray={grayClouds}>
              <CaribbeanShowcase />
            </CloudSection>
            {showcaseBandVideo && (
              showcaseBandFull ? (
                <BandeauPhoto full aspect="1920 / 1080" videoSrc={showcaseBandVideo} />
              ) : (
                <BandeauPhoto heightClass="h-[45vh] md:h-[70vh]" videoSrc={showcaseBandVideo} />
              )
            )}
          </>
        ) : showCocomer ? (
          <BandeauPhoto
            src={cocomerSrc || '/images/pagesCaraibes/cocomer.jpeg'}
            srcOld={cocomerSrc ? cocomerSrcOld : '/images/pagesCaraibes/cocomer-original.jpeg'}
            full
            aspect={!cocomerSrc && !cocomerVideo ? '1920 / 1080' : cocomerAspect}
            filterCls={cocomerFilter}
            filterClsOld={cocomerFilterOld}
            contain={cocomerContain}
            // Plus de repli sur beach-band.mp4 : la video de bois flotte au
            // coucher de soleil est supprimee du site, et rien ne la remplace.
            // Une page voulant une video ici doit la fournir via cocomerVideo.
            videoSrc={cocomerVideo}
          />
        ) : null}

        {/* ══ CARIBBEAN ISLANDS — rectangles 4 + 4 (8 cards) ══ */}
        {/* id : cible du bouton « Return to the Islands » de /yachts (2026-09-10) */}
        <CloudSection id="explore-caribbean-islands" className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16" bg={grayClouds ? '/images/nuagesAncien.png' : '/images/services-bg.png'} gray={grayClouds}>
          <div className="max-w-7xl mx-auto">
            <RevealBlock label="Explore" title="Caribbean Islands" sub="The most sought-after islands for luxury yacht charters" />
            {/* Grille sans case vide (client 2026-11-19) : 3 colonnes, rectangle a gauche
                en ligne 1 puis 2 lignes de 3 ; telephone : 2 colonnes de carres. */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/10">
              {islandCards.slice(0, 8).map((island, i) => (
                <div key={i} className={i === 0 ? 'md:col-span-2' : ''}><DestCard index={i} {...island} /></div>
              ))}
            </div>
          </div>
        </CloudSection>

        {/* ══ ACCORDÉONS destinations by region ══ */}
        <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16" bg={grayClouds ? '/images/nuagesAncien.png' : '/images/services-bg.png'} gray={grayClouds}>
          <div className="max-w-7xl mx-auto">
            <RevealBlock label="Archipelagos" title="Destinations by Region" sub="Eight groups — over 700 islands" />
            {/* Regions longues etalees sur 2 colonnes, grille pleine (client 2026-12-20 : pas de grande liste en colonne). */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-6 items-start">
              {packRegionRows(islandGroups, (g) => g.name === 'Leeward Antilles' || (islandGroups.length % 3 === 1 && g.name === 'Windward Islands')).map((group) => (
                <div key={group.id} className={((g) => g.name === 'Leeward Antilles' || (islandGroups.length % 3 === 1 && g.name === 'Windward Islands'))(group) ? 'md:col-span-2' : ''}>
                  <IslandGroup group={group} defaultOpen={islandGroups.indexOf(group) < 3} onIslandSelect={setActiveIsland} />
                </div>
              ))}
            </div>
          </div>
        </CloudSection>

        {/* ══ BANDEAU palmiers (remplacable via palmiersSrc — cf. halal : beach) ══ */}
        {showPalmiers && (
        <BandeauPhoto
          src={palmiersSrc || '/images/pagesCaraibes/palmierscaraibes.jpeg'}
          srcOld={palmiersSrc ? palmiersSrcOld : '/images/pagesCaraibes/palmierscaraibes-original.jpeg'}
          full
          aspect={palmiersAspect || '1248 / 832'}
          filterCls={palmiersFilter}
          filterClsOld={palmiersFilterOld}
        />
        )}

        {/* ══ POPULAR DESTINATIONS — cercles slider ══ */}
        <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16" bg={grayClouds ? '/images/nuagesAncien.png' : '/images/services-bg.png'} gray={grayClouds}>
          <div className="max-w-7xl mx-auto">
            <RevealBlock label="Anchorages & Marinas" title="Popular Destinations" sub="The most exclusive marinas and anchorages in the Caribbean" />
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-0 md:gap-1 pt-2 pb-4 -mx-4 px-4 scrollbar-hide md:justify-center md:flex-wrap md:overflow-visible md:mx-0 md:px-0">
              {[...(hideDefaultFlowers ? [] : popularDestinations), ...extraFlowers].map((dest, i) => <CircleCard key={i} {...dest} />)}
            </div>
          </div>
        </CloudSection>

        {/* ══ BANDEAU st-barth + CTA — filtré au début, original à la fin ══ */}
        <StBarthBandeau slideTitle>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-6 gap-5">
            {/* Card 1 : Ready to Sail + titre (transparent 20%, texte lavande) */}
            <div className="rounded-2xl border border-[#C0C0C0] bg-[#3a3b3f]/20 backdrop-blur-sm px-3 md:px-4 py-1.5 md:py-2 max-w-xs md:max-w-xl">
              <p className="text-[10px] md:text-sm uppercase tracking-[0.3em] mb-2 md:mb-3 text-[#acb0cd]">Ready to Sail</p>
              <h2 className="trajan-regular text-xl md:text-5xl uppercase tracking-[0.08em] md:tracking-[0.12em] leading-tight text-[#acb0cd]">
                Plan Your Caribbean Charter
              </h2>
            </div>

            {/* Card 2 : phrase support (transparent 20%, texte lavande) */}
            <div className="rounded-2xl border border-[#C0C0C0] bg-[#3a3b3f]/20 backdrop-blur-sm px-3 md:px-4 py-1.5 md:py-2 max-w-xs md:max-w-md">
              <p className="text-sm md:text-base leading-relaxed text-[#acb0cd]">
                Our team of experts is available 24/7 to create your bespoke yachting itinerary across the Caribbean.
              </p>
            </div>

            <a href="/charters/destinations/caribbean-v15/exploreyacht"
              style={{ color: '#c2622a', backgroundColor: '#26272a', borderColor: '#C0C0C0' }}
              className="trajan-regular text-xs md:text-sm uppercase tracking-[0.2em] md:tracking-[0.3em] px-7 md:px-10 py-3 md:py-4 border rounded-full hover:bg-[#c2622a] hover:text-white hover:border-[#c2622a] transition-all duration-300">
              Explore Yachts
            </a>
          </div>
        </StBarthBandeau>

        {/* ══ FAQ ══ */}
        <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16" bg="/images/nuagesAncien.png" gray={grayClouds}>
          <div className="max-w-7xl mx-auto">
            <RevealBlock
              label="Frequently Asked Questions"
              title="Your Luxury Yacht Charter, Explained"
              sub=""
              useTitleLine
            />
            {/* FAQ pour Google (SEO etape 4) : memes questions que celles affichees. */}
            <FaqJsonLd items={faqItems} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-6">
              {faqItems.map((item, i) => (
                <div key={i} className={faqItems.length % 3 !== 0 && i === faqItems.length - 1 ? 'md:col-start-2' : ''}>
                  <FaqItem q={item.q} a={item.a} />
                </div>
              ))}
            </div>
          </div>
        </CloudSection>

      </div>

      {/* Modal carte d'une île (Destinations by Region) */}
      <IslandMapModal island={activeIsland} onClose={() => setActiveIsland(null)} />
    </>
  );
}
