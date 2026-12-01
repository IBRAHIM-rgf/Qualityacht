// src/lib/yachtOverrides.js — Fiche bateau editable dans l'admin (client 2026-10-02).
//
// A l'ouverture de la fiche (crayon), toutes les informations connues du bateau
// (Ankor ou saisie manuelle) sont pre-remplies : identite, caracteristiques,
// description, photos, equipements, water toys, tenders.
// Seuls les champs MODIFIES par l'admin sont stockes (colonne jsonb `overrides`
// de yacht_selections) : les autres continuent de suivre les donnees d'origine.
// Sur le site, les valeurs modifiees remplacent celles d'Ankor (listes + fiche).
// Aucun acces BDD ici : module partage serveur / client.

import { regionOfZone, regionById, zoneTag } from './regionConfig';

// Champs texte (cle -> libelle admin).
export const OVERRIDE_TEXT_FIELDS = [
  ['name', 'Nom du navire'],
  ['type', 'Type'],
  ['make', 'Constructeur'],
  ['model', 'Modèle'],
  ['year', 'Année de construction'],
  ['refit', 'Année de refit'],
  ['length', 'Longueur (m)'],
  ['beam', 'Largeur / Beam (m)'],
  ['draft', "Tirant d'eau / Draft (m)"],
  ['guests', 'Invités'],
  ['cabins', 'Cabines'],
  ['crew', 'Équipage'],
  ['location', "Port d'attache"],
  ['cruiseSpeed', 'Vitesse de croisière (kn)'],
  ['topSpeed', 'Vitesse max (kn)'],
  ['engines', 'Moteurs'],
  ['hullConstruction', 'Construction de la coque'],
  ['fuelCapacity', 'Capacité carburant'],
  ['architect', 'Architecte'],
  ['interiorDesigner', 'Designer intérieur'],
  ['tonnage', 'Tonnage'],
  ['description', 'Description'],
];
// Listes : images / amenities / entertainment / tenders = textes ; toys = { label, quantity }.
export const OVERRIDE_LIST_FIELDS = ['images', 'amenities', 'entertainment', 'tenders', 'toys'];

const TEXT_KEYS = OVERRIDE_TEXT_FIELDS.map(([k]) => k);

// Hebergeurs d'images autorises par next.config.js (images.remotePatterns). Une photo
// ailleurs ferait planter la fiche du site : elle est ignoree a l'affichage et signalee
// dans l'admin.
// radar.ankor.io (liens copies depuis Ankor) et Vercel Blob (photos importees depuis
// l'ordinateur) ajoutes le 2026-10-29.
const IMAGE_HOSTS = ['images.unsplash.com', 'firebasestorage.googleapis.com', 'api.ankor.io', 'cdn.ankor.io', 'radar.ankor.io'];
const IMAGE_HOST_SUFFIXES = ['.public.blob.vercel-storage.com'];
export function isSupportedImage(src) {
  const s = String(src || '').trim();
  if (!s) return false;
  if (!/^https?:\/\//i.test(s)) return s.startsWith('/media/'); // cle Ankor relative
  try {
    const u = new URL(s);
    return u.protocol === 'https:' && (IMAGE_HOSTS.includes(u.hostname) || IMAGE_HOST_SUFFIXES.some((x) => u.hostname.endsWith(x)));
  } catch { return false; }
}

// radar.ankor.io exige d'etre connecte a Ankor : meme photo via api.ankor.io (2026-10-29).
function publicAnkorUrl(src) {
  return String(src).replace(/^https:\/\/radar\.ankor\.io\/media\//, 'https://api.ankor.io/media/');
}

function parse(raw) {
  if (!raw) return {};
  if (typeof raw === 'string') { try { return JSON.parse(raw) || {}; } catch { return {}; } }
  return typeof raw === 'object' ? raw : {};
}

function str(v) {
  if (v === undefined || v === null) return '';
  return String(v).trim();
}

// « 24m », « 24 m », 24 -> « 24 »
function meters(v) {
  const s = str(v).replace(/\s*m$/i, '').replace(',', '.');
  return s;
}

function labelList(arr) {
  return (Array.isArray(arr) ? arr : [])
    .map((x) => (typeof x === 'string' ? x : (x?.label || x?.name || '')))
    .map((s) => String(s).trim())
    .filter(Boolean);
}

function toyList(arr) {
  return (Array.isArray(arr) ? arr : [])
    .map((t) => (typeof t === 'string'
      ? { label: t.trim(), quantity: '' }
      : { label: str(t?.label || t?.name), quantity: str(t?.quantity) }))
    .filter((t) => t.label);
}

/**
 * Donnees d'origine d'une ligne yacht_selections (Ankor ou ajout manuel),
 * au format de la fiche admin. `extraCard` = carte Ankor rechargee a la volee
 * (lignes anciennes sans detail en base).
 */
export function extractYachtSource(row, extraCard = null) {
  const cached = { ...parse(row?.cached_data), ...(extraCard || {}) };
  const light = parse(row?.light_data);
  const full = parse(row?.full_data);
  const raw = (cached._rawEntity && typeof cached._rawEntity === 'object') ? cached._rawEntity : full;
  const bp = raw?.blueprint || cached._rawBlueprint || {};
  const firstType = Array.isArray(raw?.yachtType) ? raw.yachtType[0] : raw?.yachtType;
  const images = (Array.isArray(bp.images) && bp.images.length)
    ? bp.images
    : (Array.isArray(cached.images) && cached.images.length)
      ? cached.images
      : (light.hero_image ? [light.hero_image] : []);
  return {
    name: str(row?.yacht_name || cached.name || light.name || bp.name),
    type: str(cached.type || (firstType ? String(firstType).toLowerCase() : '') || light.type),
    make: str(cached.make || bp.make || light.make),
    model: str(bp.model),
    year: str(cached.year || bp.builtYear || light.year),
    refit: str(cached.refit || bp.refitYear),
    length: meters(bp.length || cached.length || light.length),
    beam: meters(bp.beam),
    draft: meters(bp.draft),
    guests: str(cached.guests || cached.capacity || bp.sleeps || light.guests),
    cabins: str(cached.cabins || bp.cabins || light.cabins),
    crew: str(cached.crew || bp.maxCrew || light.crew),
    location: str(bp.basePort?.name || cached.location || light.location),
    cruiseSpeed: str(bp.cruiseSpeed),
    topSpeed: str(bp.topSpeed),
    engines: str(bp.engines),
    hullConstruction: str(bp.hullConstruction),
    fuelCapacity: str(bp.fuelCapacity),
    architect: str(bp.architect),
    interiorDesigner: str(bp.interiorDesigner),
    tonnage: str(bp.tonnage),
    description: str(raw?.description || cached.description || light.description),
    images: images.map(str).filter(Boolean),
    amenities: labelList(bp.amenities),
    entertainment: labelList(bp.entertainment),
    tenders: labelList(bp.tenders),
    toys: toyList(bp.toys),
    // Tarifs Ankor (pre-remplissage des cartes de tarifs).
    _pricing: raw?.pricing || cached._rawPricing || null,
  };
}

/** Nettoie un objet overrides (types attendus, champs connus uniquement). */
export function normalizeOverrides(rawOv) {
  const ov = parse(rawOv);
  const out = {};
  for (const k of TEXT_KEYS) {
    if (ov[k] !== undefined && ov[k] !== null) out[k] = str(ov[k]);
  }
  for (const k of ['images', 'amenities', 'entertainment', 'tenders']) {
    if (Array.isArray(ov[k])) out[k] = ov[k].map(str).filter(Boolean);
  }
  if (Array.isArray(ov.toys)) out.toys = toyList(ov.toys);
  return out;
}

/** Valeurs affichees dans la fiche admin = origine + modifications. */
export function mergeSourceAndOverrides(source, overrides) {
  return { ...source, ...normalizeOverrides(overrides) };
}

/** Ne garde que les champs qui different de l'origine. */
export function diffOverrides(source, edited) {
  const out = {};
  const ed = normalizeOverrides(edited);
  for (const k of TEXT_KEYS) {
    if (ed[k] !== undefined && ed[k] !== str(source?.[k])) out[k] = ed[k];
  }
  for (const k of OVERRIDE_LIST_FIELDS) {
    if (ed[k] !== undefined && JSON.stringify(ed[k]) !== JSON.stringify(source?.[k] || [])) out[k] = ed[k];
  }
  return out;
}

const num = (v) => {
  const n = Number(String(v).replace(',', '.'));
  return Number.isFinite(n) ? n : v;
};

/** Carte des listes du site (YachtCardV2) : applique les modifications admin. */
export function applyOverridesToCard(yacht, rawOv) {
  const ov = normalizeOverrides(rawOv);
  if (!Object.keys(ov).length) return yacht;
  const y = { ...yacht };
  if (ov.name) y.name = ov.name;
  if (ov.type !== undefined) y.type = ov.type || undefined;
  if (ov.make !== undefined) y.make = ov.make || undefined;
  if (ov.year !== undefined) y.year = ov.year ? num(ov.year) : undefined;
  if (ov.refit !== undefined) y.refit = ov.refit ? num(ov.refit) : undefined;
  // Meme format que la valeur d'origine (nombre, ou texte « 24m » des cartes Ankor).
  if (ov.length !== undefined) {
    y.length = !ov.length ? undefined : (typeof yacht.length === 'number' ? num(ov.length) : `${ov.length}m`);
  }
  if (ov.guests !== undefined) { y.guests = ov.guests ? num(ov.guests) : undefined; y.capacity = y.guests; }
  if (ov.cabins !== undefined) y.cabins = ov.cabins ? num(ov.cabins) : undefined;
  if (ov.crew !== undefined) y.crew = ov.crew ? num(ov.crew) : undefined;
  if (ov.location !== undefined) {
    y.location = ov.location || undefined;
    y.destinations = ov.location ? [ov.location] : undefined;
  }
  if (ov.description !== undefined) y.description = ov.description || undefined;
  if (ov.images) y.images = ov.images.filter(isSupportedImage).map(publicAnkorUrl);
  y.overrides = ov;
  return y;
}

/** Fiche detail (yacht + full Ankor) : applique les modifications admin. */
export function applyOverridesToDetail(base, rawOv) {
  const ov = normalizeOverrides(rawOv);
  if (!Object.keys(ov).length) return base;
  const y = applyOverridesToCard(base, ov);
  const full = { ...(base.full || {}) };
  const bp = { ...(full.blueprint || {}) };
  const setBp = (key, val, transform = (v) => v) => {
    if (val === undefined) return;
    if (val === '') delete bp[key]; else bp[key] = transform(val);
  };
  setBp('make', ov.make);
  setBp('model', ov.model);
  setBp('builtYear', ov.year, num);
  setBp('refitYear', ov.refit, num);
  setBp('length', ov.length, num);
  setBp('beam', ov.beam, num);
  setBp('draft', ov.draft, num);
  setBp('sleeps', ov.guests, num);
  setBp('cabins', ov.cabins, num);
  setBp('maxCrew', ov.crew, num);
  setBp('cruiseSpeed', ov.cruiseSpeed, num);
  setBp('topSpeed', ov.topSpeed, num);
  setBp('engines', ov.engines);
  setBp('hullConstruction', ov.hullConstruction);
  setBp('fuelCapacity', ov.fuelCapacity);
  setBp('architect', ov.architect);
  setBp('interiorDesigner', ov.interiorDesigner);
  setBp('tonnage', ov.tonnage);
  if (ov.location !== undefined) {
    bp.basePort = ov.location ? { ...(bp.basePort || {}), name: ov.location } : undefined;
  }
  if (ov.images) bp.images = ov.images.filter(isSupportedImage).map(publicAnkorUrl);
  if (ov.amenities) bp.amenities = ov.amenities.map((label) => ({ label }));
  if (ov.entertainment) bp.entertainment = ov.entertainment;
  if (ov.tenders) bp.tenders = ov.tenders;
  if (ov.toys) bp.toys = ov.toys.map((t) => ({ label: t.label, quantity: t.quantity ? num(t.quantity) : undefined }));
  full.blueprint = bp;
  if (ov.description !== undefined) full.description = ov.description || undefined;
  if (ov.type !== undefined) full.yachtType = ov.type ? [ov.type] : undefined;
  return { ...y, full };
}

// ── Tarifs Ankor -> cartes de tarifs admin (pre-remplissage) ──
const SUPPORTED_CURRENCIES = ['EUR', 'USD', 'GBP', 'CHF'];

function guessGroup(p) {
  const name = (p?.name || '').toLowerCase();
  const zones = (p?.inclusionZones || []).map((z) => (z?.label || '').toLowerCase()).join(' ');
  if (/christmas|new\s*year|nye|xmas|holiday/.test(name)) return 'winter';
  if (/(summer|high)/.test(name)) return 'summer';
  if (/(winter|low)/.test(name)) return 'winter';
  if (/(caribbean|bahamas|antill|virgin|grenadin)/.test(zones)) return 'winter';
  const dates = (p?.effectiveDates || []).filter((d) => d?.from && d?.to);
  if (dates.length) {
    const m = new Date((new Date(dates[0].from).getTime() + new Date(dates[0].to).getTime()) / 2).getUTCMonth() + 1;
    return m >= 5 && m <= 9 ? 'summer' : 'winter';
  }
  return 'summer';
}

/** Cartes de tarifs (format PricingEditor) depuis le pricing Ankor ; semaine / jour uniquement. */
export function ankorPricingToRateRows(pricing) {
  const list = Array.isArray(pricing?.pricingInfo) ? pricing.pricingInfo : [];
  const rows = [];
  for (const p of list) {
    const unit = p?.pricing?.unit;
    const currency = p?.pricing?.currency;
    const total = Number(p?.pricing?.total);
    // APA / VAT (client 2026-11-03) : lus dans les lignes de prix Ankor. Une ligne APA ou
    // VAT, ou une condition « APA / VAT excluded », = a payer en plus -> case cochee, et le
    // prix de la carte est alors le Charter Fee seul (sans ces lignes).
    const lines = Array.isArray(p?.pricing?.lineItems) ? p.pricing.lineItems : [];
    const txt = (li) => `${li?.item || ''} ${li?.conditions || ''}`.toLowerCase();
    const isApa = (li) => /(^|[^a-z])apa([^a-z]|$)|advance provisioning/.test(txt(li));
    const isVat = (li) => /(^|[^a-z])(vat|tva)([^a-z]|$)/.test(txt(li));
    const apaLine = lines.find((li) => isApa(li) && Number(li?.amount) > 0);
    const vatLine = lines.find((li) => isVat(li) && Number(li?.amount) > 0);
    const condTxt = [p?.pricing?.conditions, ...lines.map((li) => li?.conditions)].filter(Boolean).join(' ').toLowerCase();
    const apa = !!apaLine || /apa[^.]*excl/.test(condTxt);
    const vat = !!vatLine || /(vat|tva)[^.]*excl/.test(condTxt);
    const fee = Number(p?.pricing?.charterFee);
    const base = (apa || vat) && fee > 0 ? fee : total;
    if (!['WEEK', 'DAY'].includes(unit) || !SUPPORTED_CURRENCIES.includes(currency) || !(base > 0)) continue;
    const name = String(p?.name || '').trim() || (unit === 'DAY' ? 'Day Charter' : 'Weekly Charter');
    rows.push({
      group: guessGroup(p),
      title: name,
      subtitle: '',
      price: String(Math.round(base / 100)),
      currency,
      unit,
      zones: labelList(p?.inclusionZones).join(', '),
      apa,
      vat,
    });
  }
  return rows;
}

// ── Tarifs Ankor -> fiches par type de charter (client 2026-11-16) ──
// Quand un bateau est ajoute, toutes ses fiches Ankor sont reprises dans la bonne
// section de la fiche admin : Week, Day Charter, Half-day, Hours. Chaque fiche garde
// le nom Ankor (titre), ses dates (sous-titre, « Repeats Every Year » si elles reviennent
// chaque annee), son prix, sa devise, ses zones et les cases APA / VAT.
const ANKOR_UNIT_TO_TYPE = {
  WEEK: ['weekly', 'WEEK'],
  DAY: ['day', 'DAY'],
  HALF_DAY: ['halfday', 'HALFDAY'],
  HALFDAY: ['halfday', 'HALFDAY'],
  HOUR: ['hours', 'HOURS'],
  HOURS: ['hours', 'HOURS'],
};
const RATE_CURRENCY_CODES = ['EUR', 'USD', 'GBP', 'AED', 'AUD', 'CHF'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function fmtDay(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${String(d.getUTCDate()).padStart(2, '0')} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** Dates Ankor -> « 01 May 2026 – 14 December 2026 (Repeats Every Year) ». */
export function ankorDatesSubtitle(effectiveDates, now = new Date()) {
  const list = (Array.isArray(effectiveDates) ? effectiveDates : []).filter((d) => d?.from && d?.to)
    .sort((a, b) => new Date(a.from) - new Date(b.from));
  if (!list.length) return '';
  const current = list.find((d) => new Date(d.to) >= now) || list[list.length - 1];
  const md = (iso) => { const d = new Date(iso); return `${d.getUTCMonth()}-${d.getUTCDate()}`; };
  const repeats = list.length > 1 && list.every((d) => md(d.from) === md(list[0].from) && md(d.to) === md(list[0].to));
  if (repeats) return `${fmtDay(current.from)} – ${fmtDay(current.to)} (Repeats Every Year)`;
  // Plusieurs periodes : toutes les dates encore a venir dans le Sub-title (client 2026-12-01).
  const upcoming = list.filter((d) => new Date(d.to) >= now);
  const shown = upcoming.length ? upcoming : [current];
  return [...new Set(shown.map((d) => `${fmtDay(d.from)} – ${fmtDay(d.to)}`))].join(' / ');
}

function ankorPeriod(p) {
  const name = String(p?.name || '');
  if (/christmas|xmas/i.test(name) && /new\s*year|nye/i.test(name)) return 'Christmas / New Year';
  if (/christmas|xmas/i.test(name)) return 'Christmas';
  if (/new\s*year|nye/i.test(name)) return 'New Year';
  return guessGroup(p) === 'winter' ? 'Winter' : 'Summer';
}

/** pricing Ankor -> { weekly, day, halfday, hours } (format lib/charterPrices, avant normalisation). */
export function ankorPricingToCharterTypes(pricing) {
  const list = Array.isArray(pricing?.pricingInfo) ? pricing.pricingInfo : [];
  const out = {};
  for (const p of list) {
    const map = ANKOR_UNIT_TO_TYPE[String(p?.pricing?.unit || '').toUpperCase()];
    const currency = p?.pricing?.currency;
    if (!map || !RATE_CURRENCY_CODES.includes(currency)) continue;
    const lines = Array.isArray(p?.pricing?.lineItems) ? p.pricing.lineItems : [];
    const txt = (li) => `${li?.item || ''} ${li?.conditions || ''}`.toLowerCase();
    const isApa = (li) => /(^|[^a-z])apa([^a-z]|$)|advance provisioning/.test(txt(li));
    const isVat = (li) => /(^|[^a-z])(vat|tva)([^a-z]|$)/.test(txt(li));
    const condTxt = [p?.pricing?.conditions, ...lines.map((li) => li?.conditions)].filter(Boolean).join(' ').toLowerCase();
    const apa = lines.some((li) => isApa(li) && (Number(li?.amount) > 0 || Number(li?.quantity) > 0)) || /apa[^.]*excl/.test(condTxt);
    const vat = lines.some((li) => isVat(li) && (Number(li?.amount) > 0 || Number(li?.quantity) > 0)) || /(vat|tva)[^.]*excl/.test(condTxt);
    const total = Number(p?.pricing?.total);
    const fee = Number(p?.pricing?.charterFee);
    const base = (apa || vat) && fee > 0 ? fee : total;
    if (!(base > 0)) continue;
    const [typeKey, unit] = map;
    const name = String(p?.name || '').trim();
    const rate = {
      period: ankorPeriod(p),
      title1: '',
      title2: '',
      legacyTitle: name,
      subtitle: ankorDatesSubtitle(p?.effectiveDates),
      price: Math.round(base / 100),
      currency,
      unit,
      zones: labelList(p?.inclusionZones),
      apa,
      vat,
    };
    // Meme prix sur plusieurs regions : une rate par region (client 2026-12-01).
    const groups = new Map();
    for (const z of rate.zones) {
      const rid = regionOfZone(z) || '';
      if (!groups.has(rid)) groups.set(rid, []);
      groups.get(rid).push(z);
    }
    const known = [...groups.keys()].filter(Boolean);
    const bucket = (out[typeKey] ||= { rates: [] }).rates;
    if (known.length < 2) { bucket.push(rate); continue; }
    for (const [rid, zones] of groups) {
      bucket.push({ ...rate, title2: rid ? regionById(rid).en : '', zones });
    }
  }
  return out;
}

// ══ Availability Period (client 2026-11-22, admin seulement) ══
// Les periodes Ankor : (1) dates de chaque tarif, (2) passages des descriptions qui
// citent une periode (mois, dates). Lecture seule, rien n'est enregistre.
// Mois avec majuscule (evite « you may »).
const MONTH_RE = /\b(Jan(uary)?|Feb(ruary)?|Mar(ch)?|Apr(il)?|May|Jun(e)?|Jul(y)?|Aug(ust)?|Sep(t(ember)?)?|Oct(ober)?|Nov(ember)?|Dec(ember)?|JANUARY|FEBRUARY|MARCH|APRIL|MAY|JUNE|JULY|AUGUST|SEPTEMBER|OCTOBER|NOVEMBER|DECEMBER)\b/;
const DATE_RE = /\b\d{1,2}[./-]\d{1,2}[./-](\d{2}|\d{4})\b|\b\d{4}-\d{2}-\d{2}\b/;
const SEASON_RE = /\b(summer|winter|spring|autumn|fall|season|high season|low season|available|availability)\b/i;

function periodSnippets(text) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  if (!t) return [];
  return t.split(/(?<=[.!?;])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s && (MONTH_RE.test(s) || DATE_RE.test(s)) && (DATE_RE.test(s) || /\b(19|20)\d{2}\b/.test(s) || SEASON_RE.test(s) || /\b(to|until|through|from|–|-)\b/i.test(s)))
    .map((s) => (s.length > 260 ? `${s.slice(0, 257)}…` : s));
}

// Colonne de droite du tableau (client 2026-12-01) : zones precises (Med W / Med E...)
// et fetes (Christmas, NY) quand la periode ou le nom du tarif les couvre.
function availabilityZones(zones) {
  const out = [];
  let other = false;
  for (const z of zones || []) {
    const rid = regionOfZone(z);
    const tag = rid ? zoneTag(rid) : '';
    if (tag) { if (!out.includes(tag)) out.push(tag); } else other = true;
  }
  if (!out.length && other) return (zones || []).slice(0, 3);
  return out;
}

function holidayOf(name, from, to) {
  const n = String(name || '');
  const tags = [];
  const a = new Date(from); const b = new Date(to);
  const ok = !Number.isNaN(a.getTime()) && !Number.isNaN(b.getTime());
  const covers = (m, day) => {
    if (!ok) return false;
    for (let y = a.getUTCFullYear(); y <= b.getUTCFullYear(); y += 1) {
      const t = Date.UTC(y, m, day);
      if (t >= a.getTime() && t <= b.getTime()) return true;
    }
    return false;
  };
  // Une saison entiere n'est pas une periode de fetes : seulement les periodes courtes.
  const short = ok && (b - a) / 86400000 <= 45;
  if (/christmas|xmas|no[eë]l/i.test(n) || (short && covers(11, 25))) tags.push('Christmas');
  if (/new\s*year|\bnye?\b|nouvel/i.test(n) || (short && (covers(11, 31) || covers(0, 1)))) tags.push('NY');
  return tags;
}

/** -> { rates: [{ name, period, zones, holiday }], descriptions: [{ from, text }] } */
export function ankorAvailability(pricing, yachtDescription = '') {
  const list = Array.isArray(pricing?.pricingInfo) ? pricing.pricingInfo : [];
  const rates = [];
  const seen = new Set();
  for (const p of list) {
    const dates = (Array.isArray(p?.effectiveDates) ? p.effectiveDates : []).filter((d) => d?.from && d?.to)
      .sort((a, b) => new Date(a.from) - new Date(b.from));
    for (const d of dates) {
      const period = `${fmtDay(d.from)} – ${fmtDay(d.to)}`;
      const key = `${p?.name}|${period}`;
      if (seen.has(key)) continue;
      seen.add(key);
      rates.push({ name: String(p?.name || ''), period, from: d.from, to: d.to, zones: labelList(p?.inclusionZones) });
    }
  }
  rates.sort((a, b) => new Date(a.from) - new Date(b.from));
  const descriptions = [];
  const seenTxt = new Set();
  const push = (from, text) => {
    for (const s of periodSnippets(text)) {
      if (seenTxt.has(s)) continue;
      seenTxt.add(s);
      descriptions.push({ from, text: s });
    }
  };
  push('Yacht description', yachtDescription);
  for (const p of list) {
    const name = String(p?.name || 'Rate');
    push(name, p?.description);
    push(name, p?.pricing?.note);
    for (const li of (Array.isArray(p?.pricing?.lineItems) ? p.pricing.lineItems : [])) push(name, li?.conditions);
  }
  return { rates: rates.map(({ name, period, from, to, zones }) => ({ name, period, zones: availabilityZones(zones), holiday: holidayOf(name, from, to) })), descriptions };
}
