'use client';

// ══ Pet-Friendly — « Onboard Companions » + planisphere (client 2026-12-09) ══
// Composant commun a toutes les pages Pet-Friendly de destination (Caribbean, Bahamas,
// et les suivantes) : memes donnees, memes photos partout.
//   1. Dogs : 14 cartes
//   2. Planisphere des regles d'entree (PetEntryMap) — separe chiens et chats (client 2026-12-22)
//   3. Cats : 11 cartes
// Filtres de poids communs aux deux sections. Carte : clic = retourner ; « Select »
// dans la carte (recto et verso) sans la retourner ; barre du bas = e-mail / WhatsApp.
// Mode administration : visible seulement avec une session admin valide (connexion
// via /admin/yachts) — photos « Réelle » / « Flou » (Vercel Blob), glisser-deposer,
// texte du dos modifiable, bouton « Enregistrer » (base de donnees).
// Charte : aucun cadre ou contour orange decoratif ; seul le focus clavier est visible.

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CloudSection, RevealBlock } from '@/app/charters/destinations/caribbean-v15/CaribbeanV15Base';
import { BREEDS, SIZE_FILTERS, sizeOf, CONTACT_EMAIL, CONTACT_WHATSAPP } from './breeds';
import PetEntryMap from './PetEntryMap';

const FOCUS = 'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c2622a]';

// 3 photos du site sous les chiens (remises par le client 2026-12-27).
const PHOTOS = [
  { src: '/media/client/pet-friendly/paddle.webp', alt: 'Two dogs sitting on a paddleboard in clear water' },
  { src: '/media/client/pet-friendly/chiot-coucher.webp', alt: 'Puppy asleep on a yacht deck at sunset' },
  { src: '/media/client/pet-friendly/nage.webp', alt: 'Dog swimming in clear green water' },
];

// Bouton orange sous les chiens (client 2026-12-27), meme style que les CTA du site.
const CTA_PRIMARY = 'inline-flex min-h-[48px] max-w-full items-center justify-center text-center px-8 py-3.5 rounded-full border border-[#C0C0C0] bg-[#26272a] text-[13px] font-semibold uppercase tracking-[0.18em] text-[#c2622a] shadow-[0_0_18px_rgba(192,192,192,0.35)] transition-[border-color,box-shadow] duration-300 hover:border-[#c2622a] hover:shadow-[0_0_24px_rgba(194,98,42,0.45)]';

const FIELDS = [['weight', 'Weight'], ['coat', 'Coat'], ['height', 'Height']];

// ── Photos admin : reduction avant envoi + petite image floue ──────────────────
function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const im = new window.Image();
    im.onload = () => { URL.revokeObjectURL(url); resolve(im); };
    im.onerror = reject;
    im.src = url;
  });
}
function drawTo(im, max, type, quality) {
  const sc = Math.min(1, max / Math.max(im.width, im.height));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(im.width * sc));
  c.height = Math.max(1, Math.round(im.height * sc));
  c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  return new Promise((res) => c.toBlob((b) => res(b), type, quality));
}
async function tinyBlur(im) {
  const b = await drawTo(im, 24, 'image/jpeg', 0.6);
  return new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
}
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
async function uploadPhoto(breed, kind, im) {
  const { upload } = await import('@vercel/blob/client');
  const blob = await drawTo(im, kind === 'real' ? 1200 : 400, 'image/webp', 0.82);
  const file = new File([blob], `${slug(breed)}-${kind}.webp`, { type: 'image/webp' });
  const res = await upload(`pets/${file.name}`, file, { access: 'public', handleUploadUrl: '/api/admin/upload' });
  return res.url;
}

// ── Carte ───────────────────────────────────────────────────────────────────────
function PetCard({ breed, data, selected, onToggle, admin, preview, onPhotos, onText }) {
  const [flipped, setFlipped] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const fileRef = useRef(null);
  const pending = useRef('real');
  const real = data.real;
  const blur = data.blur;
  const hasPhoto = !!(real || blur);
  useEffect(() => { setLoaded(false); }, [real]);

  const flip = () => setFlipped((f) => !f);
  const onKey = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
  };
  const pick = (kind) => (e) => { e.stopPropagation(); pending.current = kind; fileRef.current.value = ''; fileRef.current.click(); };
  const values = { weight: data.weight || breed.weight, coat: data.coat || breed.coat, height: data.height || breed.height };

  const selectBtn = (onBack) => (
    <button type="button" aria-pressed={selected}
      onClick={(e) => { e.stopPropagation(); onToggle(breed.name); }}
      className={`absolute left-1/2 bottom-3 -translate-x-1/2 z-[3] whitespace-nowrap rounded-full px-[18px] py-[7px] text-xs tracking-[0.06em] border transition-colors ${FOCUS} ${selected
        ? 'bg-[#c2622a] border-[#c2622a] text-white'
        : onBack
          ? 'bg-transparent border-[#C0C0C0]/40 text-[#acb0cd] hover:border-[#C0C0C0]'
          : 'bg-[#071e33]/60 border-white/50 text-white hover:border-white'}`}>
      {selected ? 'Selected ✓' : 'Select'}
    </button>
  );

  return (
    <div
      role="button" tabIndex={0} aria-label={`${breed.name}: flip the card`}
      onClick={(e) => { if (e.target.closest('[data-noflip]')) return; flip(); }}
      onKeyDown={onKey}
      onDragOver={admin ? (e) => e.preventDefault() : undefined}
      onDrop={admin ? (e) => { e.preventDefault(); onPhotos(breed.name, e.dataTransfer.files); } : undefined}
      className={`pc-card relative h-[260px] cursor-pointer text-center rounded-xl ${FOCUS}`}
      style={{ perspective: '1000px' }}
    >
      <div className={`pc-in relative w-full h-full ${flipped ? 'pc-flip' : ''}`}>
        {/* Recto */}
        {/* Safari : la face cachee est masquee a mi-rotation (visibility), sinon ses boutons
            (Select, Réelle, Flou) se voyaient a l'envers sur l'autre face (client 2026-12-27). */}
        <div className={`pc-face absolute inset-0 rounded-xl overflow-hidden flex flex-col items-center justify-center px-[18px] pt-[18px] pb-[54px] border border-[#55565b] bg-[#3a3b3f] shadow-[0_8px_22px_rgba(0,0,0,0.35)] ${flipped ? 'pointer-events-none' : ''}`}
          style={{ visibility: flipped ? 'hidden' : 'visible', transition: 'visibility 0s linear .27s' }}>
          {hasPhoto && (
            <div aria-hidden className="absolute inset-0 opacity-75">
              {blur && <img src={blur} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: 'center 25%', filter: 'blur(6px)', transform: 'scale(1.08)' }} />}
              {real && preview === 'real' && (
                <img src={real} alt="" loading="lazy" onLoad={() => setLoaded(true)}
                  className={`pc-real absolute inset-0 w-full h-full object-cover ${loaded ? 'opacity-100' : 'opacity-0'}`}
                  style={{ objectPosition: 'center 25%' }} />
              )}
            </div>
          )}
          {hasPhoto && <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#26272a]/10 to-[#26272a]/60" />}
          <span className="relative text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e08a55] [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">{breed.type}</span>
          <span className="relative trajan-regular my-3 text-[19px] leading-snug tracking-[0.06em] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.7)]">{breed.name}</span>
          <span aria-hidden className="relative block w-[34px] h-px bg-[#C0C0C0]/60" />
          <span className="relative mt-3 text-[11px] text-[#e6e8f2] [text-shadow:0_1px_6px_rgba(0,0,0,0.7)]">Tap to discover</span>
          <span data-noflip>{selectBtn(false)}</span>
          {admin && (
            <div data-noflip className="absolute left-2 top-2 z-[4] flex gap-1.5">
              {[['real', 'Réelle'], ['blur', 'Flou']].map(([k, l]) => (
                <button key={k} type="button" onClick={pick(k)}
                  className={`rounded px-2.5 py-1.5 text-xs border bg-[#071e33]/85 text-white hover:bg-[#3a3b3f] ${data[k] ? 'border-[#7fc8a0] text-[#a6e6c0]' : 'border-white/40'}`}>
                  {l}
                </button>
              ))}
              <button type="button" title="Retirer les photos" onClick={(e) => { e.stopPropagation(); onPhotos(breed.name, null); }}
                className="rounded px-2.5 py-1.5 text-xs border border-white/40 bg-[#071e33]/85 text-white hover:bg-[#3a3b3f]">✕</button>
              <input ref={fileRef} type="file" accept="image/*" hidden
                onChange={(e) => onPhotos(breed.name, e.target.files, pending.current)} />
            </div>
          )}
        </div>
        {/* Verso */}
        <div className={`pc-face pc-back absolute inset-0 rounded-xl overflow-hidden flex flex-col items-center justify-center gap-2 px-5 pt-[14px] pb-[54px] border border-[#55565b] bg-[#071e33] shadow-[0_8px_22px_rgba(0,0,0,0.35)] ${flipped ? '' : 'pointer-events-none'}`}
          style={{ visibility: flipped ? 'visible' : 'hidden', transition: 'visibility 0s linear .27s' }}>
          <span className="w-full trajan-regular text-[15px] tracking-[0.06em] text-[#C0C0C0] border-b border-[#C0C0C0]/30 pb-2">{breed.name}</span>
          {FIELDS.map(([k, label]) => (
            <div key={k}>
              <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#c2622a] mb-0.5">{label}</span>
              {admin ? (
                <span data-noflip contentEditable suppressContentEditableWarning
                  onBlur={(e) => onText(breed.name, k, e.currentTarget.textContent.trim())}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); } }}
                  className="block text-sm text-[#C0C0C0] outline-none cursor-text">{values[k]}</span>
              ) : (
                <span className="block text-sm text-[#C0C0C0]">{values[k]}</span>
              )}
            </div>
          ))}
          <span data-noflip>{selectBtn(true)}</span>
        </div>
      </div>
    </div>
  );
}

function CardGrid({ list, ...rest }) {
  if (!list.length) {
    return <p className="text-center text-sm text-[#acb0cd] py-8">No companion matches this filter. Try another size.</p>;
  }
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {list.map((b) => (
        <div key={b.name} className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] xl:w-[calc(25%-15px)]">
          <PetCard breed={b} data={rest.cards[b.name] || {}} selected={rest.chosen.has(b.name)} {...rest} />
        </div>
      ))}
    </div>
  );
}

// ── Composant principal ─────────────────────────────────────────────────────────
// showMap : conserve pour compatibilite. mapBetween=false : pas de planisphere entre chiens et
// chats (la page le place elle-meme, ex. Bahamas sous « How to Book », client 2026-12-27).
// eslint-disable-next-line no-unused-vars
export default function PetCompanions({ showMap = true, mapBetween = true }) {
  const [cards, setCards] = useState({});
  const [admin, setAdmin] = useState(false);
  const [dirty, setDirty] = useState(() => new Set());
  const [status, setStatus] = useState('');
  const [preview, setPreview] = useState('real');
  const [size, setSize] = useState('all');
  const [chosen, setChosen] = useState(() => new Set());
  // Cadre admin replie par defaut : petit bouton « Admin » qui l'ouvre (client 2026-12-18).
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    let off = false;
    fetch('/api/pet-cards', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : { cards: {}, admin: false }))
      .then((d) => { if (!off) { setCards(d.cards || {}); setAdmin(!!d.admin); } })
      .catch(() => {});
    return () => { off = true; };
  }, []);

  const dogs = useMemo(() => BREEDS.filter((b) => b.type === 'Dog' && (size === 'all' || sizeOf(b) === size)), [size]);
  const cats = useMemo(() => BREEDS.filter((b) => b.type === 'Cat' && (size === 'all' || sizeOf(b) === size)), [size]);

  const onToggle = useCallback((name) => setChosen((prev) => {
    const next = new Set(prev);
    if (next.has(name)) next.delete(name); else next.add(name);
    return next;
  }), []);

  const patch = (name, values) => {
    setCards((prev) => ({ ...prev, [name]: { ...(prev[name] || {}), ...values } }));
    setDirty((prev) => new Set(prev).add(name));
  };

  const onText = (name, field, value) => {
    const base = BREEDS.find((b) => b.name === name)[field];
    const current = cards[name]?.[field] || base;
    if (value === current) return;
    patch(name, { [field]: value && value !== base ? value : null });
    setStatus(`Texte modifié : ${name}. Pensez à enregistrer.`);
  };

  const onPhotos = async (name, files, kind) => {
    if (files === null) { patch(name, { real: null, blur: null }); setStatus(`Photos retirées : ${name}. Pensez à enregistrer.`); return; }
    const imgs = [...(files || [])].filter((f) => f.type.startsWith('image/'));
    if (!imgs.length) return;
    try {
      setStatus(`Envoi de la photo de ${name}…`);
      if (imgs.length >= 2) {
        // Deux fichiers deposes : celui nomme « flou / blur » est la version floue.
        let [a, b] = imgs;
        if (/flou|blur/i.test(a.name) || /r[ée]el|real/i.test(b.name)) [a, b] = [b, a];
        const [ia, ib] = await Promise.all([loadImage(a), loadImage(b)]);
        const [real, blur] = await Promise.all([uploadPhoto(name, 'real', ia), uploadPhoto(name, 'blur', ib)]);
        patch(name, { real, blur });
      } else {
        const im = await loadImage(imgs[0]);
        const k = kind || 'real';
        const url = await uploadPhoto(name, k, im);
        const values = { [k]: url };
        // Pas de version floue : une petite image floue est creee automatiquement.
        if (k === 'real' && !cards[name]?.blur) values.blur = await tinyBlur(im);
        patch(name, values);
      }
      setStatus(`Photo ajoutée : ${name}. Pensez à enregistrer.`);
    } catch (e) {
      console.error(e);
      setStatus(`Échec de l'envoi de la photo de ${name}.`);
    }
  };

  const save = async () => {
    if (!dirty.size) { setStatus('Aucune modification à enregistrer.'); return; }
    const payload = {};
    dirty.forEach((n) => { payload[n] = cards[n] || {}; });
    setStatus('Enregistrement…');
    try {
      const r = await fetch('/api/admin/pet-cards', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cards: payload }) });
      if (!r.ok) throw new Error(String(r.status));
      setDirty(new Set());
      setStatus('Enregistré : les visiteurs voient maintenant ces photos et textes.');
    } catch {
      setStatus("Échec de l'enregistrement (session admin expirée ?).");
    }
  };

  const names = [...chosen];
  const msg = `Hello Qualityacht, we will travel with: ${names.join(', ')}.`;
  const common = { cards, chosen, onToggle, admin, preview, onPhotos, onText };

  return (
    <div className="bg-[#26272a] text-[#acb0cd]">
      <style>{`
        .reveal-up { opacity: 0; transform: translateY(40px); transition: opacity 2.8s ease, transform 2.8s ease; }
        .reveal-up.revealed { opacity: 1; transform: translateY(0); }
        .pc-in { transform-style: preserve-3d; transition: transform .55s; }
        .pc-in.pc-flip { transform: rotateY(180deg); }
        .pc-face { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        /* Safari : les elements de la face (bouton Select…) ont leur propre calque ; sans ceci le
           Select du recto se voyait a l'envers sur le verso (client 2026-12-27). */
        .pc-face * { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .pc-back { transform: rotateY(180deg); }
        .pc-real { transition: opacity .9s; }
        @media (prefers-reduced-motion: reduce) {
          .pc-in, .pc-real { transition: none; }
          .reveal-up { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      {/* ══ DOGS ══ */}
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16" bg="/images/nuagesAncien.png">
        <div className="max-w-6xl mx-auto">
          <RevealBlock label="Onboard Companions" title="Dogs" sub="Tap a card to discover weight, coat and height" useTitleLine />
          <div role="group" aria-label="Filter by size" className="flex flex-wrap justify-center gap-2.5 mb-10">
            {SIZE_FILTERS.map((f) => (
              <button key={f.key} type="button" aria-pressed={size === f.key} onClick={() => setSize(f.key)}
                className={`rounded-full border px-[18px] py-[9px] text-[13px] tracking-[0.04em] transition-colors ${FOCUS} ${size === f.key
                  ? 'border-[#C0C0C0] bg-[#3a3b3f] text-[#C0C0C0]'
                  : 'border-[#55565b] bg-[#3a3b3f]/45 text-[#acb0cd] hover:border-[#C0C0C0]/70'}`}>
                {f.label}
              </button>
            ))}
          </div>
          <CardGrid list={dogs} {...common} />
          {/* Bouton juste sous les chiens (client 2026-12-27). */}
          <div className="mt-10 flex justify-center">
            <a href="/request-quote" className={`${CTA_PRIMARY} ${FOCUS}`}>Plan Your Pet-Friendly Charter</a>
          </div>
        </div>
      </CloudSection>

      {/* ══ 3 PHOTOS DU SITE sous les chiens (remises par le client 2026-12-27) ══ */}
      <div className="bg-[#26272a] px-5 md:px-20 py-14 md:py-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {PHOTOS.map((photo) => (
            <div key={photo.src} className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#C0C0C0]/20 bg-[#2e2f32]">
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 100vw, 300px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* ══ PLANISPHERE des regles d'entree, entre les chiens et les chats (client 2026-12-22 :
          remplace la rangee des 3 photos paddle / chiot / nage) ══ */}
      {mapBetween && <PetEntryMap />}

      {/* ══ CATS ══ */}
      <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16" bg="/images/nuagesAncien.png">
        <div className="max-w-6xl mx-auto">
          <RevealBlock label="Onboard Companions" title="Cats" sub="Tap a card to discover weight, coat and height" useTitleLine />
          <CardGrid list={cats} {...common} />
          {/* Bouton juste sous les chats (client 2026-12-27). */}
          <div className="mt-10 flex justify-center">
            <a href="/request-quote" className={`${CTA_PRIMARY} ${FOCUS}`}>Plan Your Pet-Friendly Charter</a>
          </div>
        </div>
      </CloudSection>

      {/* ══ Barre de selection ══ */}
      {names.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-[60] flex flex-wrap items-center justify-center gap-3.5 border-t border-[#C0C0C0]/30 bg-[#071e33] px-5 py-3.5 text-sm text-[#C0C0C0]">
          <span>{names.length} {names.length > 1 ? 'companions selected' : 'companion selected'}: {names.join(', ')}</span>
          <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Pet-friendly charter')}&body=${encodeURIComponent(msg)}`}
            className={`rounded-full bg-[#c2622a] px-[18px] py-[9px] text-[13px] text-white ${FOCUS}`}>Send by email</a>
          <a href={`https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer"
            className={`rounded-full border border-[#C0C0C0] px-[18px] py-[9px] text-[13px] text-[#C0C0C0] ${FOCUS}`}>WhatsApp</a>
        </div>
      )}

      {/* ══ Outils admin (session admin uniquement) ══ */}
      {/* Replie par defaut : bouton « Admin » ; le cadre s'ouvre au clic (client 2026-12-18). */}
      {admin && !adminOpen && (
        <button type="button" onClick={() => setAdminOpen(true)}
          className={`fixed right-3.5 z-[61] rounded-full border border-[#C0C0C0]/40 bg-[#071e33]/95 px-3 py-1.5 text-xs text-[#e08a55] shadow-[0_4px_18px_rgba(0,0,0,0.5)] ${names.length ? 'bottom-24' : 'bottom-4'}`}>
          Admin{dirty.size ? ` (${dirty.size})` : ''}
        </button>
      )}
      {admin && adminOpen && (
        <div className={`fixed right-3.5 z-[61] max-w-[270px] rounded-lg border border-[#C0C0C0]/40 bg-[#071e33]/95 px-3 py-2.5 text-xs leading-relaxed text-[#cfd4d9] shadow-[0_4px_18px_rgba(0,0,0,0.5)] ${names.length ? 'bottom-24' : 'bottom-4'}`}>
          <button type="button" onClick={() => setAdminOpen(false)} aria-label="Fermer"
            className="float-right ml-2 text-[#9aa0a6] hover:text-white">✕</button>
          <b className="text-[#e08a55] font-semibold">Photos et textes (admin)</b>
          <div className="mt-1">Aperçu :{' '}
            {[['real', 'Réelle'], ['blur', 'Flou']].map(([k, l]) => (
              <button key={k} type="button" onClick={() => setPreview(k)}
                className={`ml-1 rounded border px-2 py-0.5 ${preview === k ? 'bg-[#c2622a] border-[#c2622a] text-white' : 'bg-[#2a2e34] border-[#555] text-[#e8e6e0]'}`}>{l}</button>
            ))}
          </div>
          <button type="button" onClick={save} className="mt-2 rounded border border-[#c2622a] bg-[#c2622a] px-2.5 py-1 text-white">
            Enregistrer{dirty.size ? ` (${dirty.size})` : ''}
          </button>
          <small className="mt-1 block text-[11px] text-[#9aa0a6]">Glissez une photo sur une carte ou utilisez « Réelle » / « Flou ». Cliquez sur une carte pour modifier le dos.</small>
          {status && <small className="mt-1 block text-[11px] text-[#9aa0a6]">{status}</small>}
        </div>
      )}
    </div>
  );
}
