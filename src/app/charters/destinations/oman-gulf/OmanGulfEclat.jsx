'use client';

// ══ Oman & The Gulf — « l'eclat » (cartes flottantes qui jaillissent du centre) ══
// Meme composant et meme mise en scene que l'Arctic (ArcticEclat), avec la disposition du
// collage du client (eclater-collage-avec-medias, 2026-12-11) : 4 photos, 2 videos, 4 cartes
// de texte et le titre au centre, aux positions du fichier (maquette 1172 x 936 convertie en %).
// Aucun recadrage : chaque media garde son format (photos 3/2 et 16/9, videos 16/9 et 9/16).
// Video 2 : dans le meme cadre que la phrase SeaMaze Flex (client 2026-12-10).
// Photos « flou » du client affichees ; photos « reelles » a ajouter quand le client les envoie.

import Link from 'next/link';
import VibeCard from '@/components/vibe/VibeCard';
import FloatingScatter from '@/components/vibe/FloatingScatter';

const D = '/media/client/2026-12-11/oman-gulf-eclat';
const photoDesert = { src: `${D}/desert-caravan.jpg`, desc: 'Camel caravan crossing golden desert dunes', aspect: 'aspect-[3/2]' };
const photoPalace = { src: `${D}/palace-gardens.jpg`, desc: 'Palace gardens with palm trees beneath the mountains of Oman', aspect: 'aspect-[3/2]' };
const photoBride = { src: `${D}/bridal-preparation.jpg`, desc: 'Bride in a white veil during her makeup preparation', aspect: 'aspect-[16/9]' };
const photoSeaMaze = { src: `${D}/seamaze-yacht.jpg`, desc: 'Aerial view of a yacht with a floating SeaMaze aqua-karting circuit', aspect: 'aspect-[16/9]' };
const vid1 = { src: `${D}/video-1.mp4`, poster: `${D}/video-1.jpg`, aspect: 'aspect-video' };
const vid2 = { src: `${D}/video-2.mp4`, poster: `${D}/video-2.jpg`, aspect: 'aspect-[9/16]' };

function TextCard({ kicker, children }) {
  return (
    <div className="rounded-2xl border border-[#C0C0C0]/20 bg-[#2e2f32]/95 backdrop-blur-sm shadow-[0_20px_45px_-15px_rgba(0,0,0,0.7)] p-5">
      {kicker && (
        <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#c2622a] mb-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c2622a]" />{kicker}
        </span>
      )}
      <p className="text-[13px] md:text-sm leading-relaxed text-[#acb0cd]">{children}</p>
    </div>
  );
}

const hl = 'text-[#bd9973] font-semibold';
const T1 = (
  <TextCard kicker="Arabian Seas">
    <span className={hl}>Turquoise waters</span>, coral reefs and sea turtles — from the fjords of{' '}
    <span className={hl}>Musandam</span> to the protected <span className={hl}>Daymaniyat Islands</span>.
  </TextCard>
);
const T2 = (
  <TextCard kicker="Heritage & Grandeur">
    From the <span className={hl}>forts and souks of Muscat</span> to the skylines of{' '}
    <span className={hl}>Dubai</span> and <span className={hl}>Abu Dhabi</span> — ancient Arabia and modern
    glamour, side by side.
  </TextCard>
);
const T3 = (
  <TextCard kicker="Desert Meets Sea">
    <span className={hl}>Golden dunes</span>, dramatic mountains and <span className={hl}>hidden khors</span> —
    secluded coves and private beaches reachable only by sea.
  </TextCard>
);
const T4 = (
  <TextCard kicker="Curated Around You">
    From <span className={hl}>Muscat</span> to <span className={hl}>Musandam</span>, from{' '}
    <span className={hl}>Dubai</span> to <span className={hl}>Sir Bani Yas Island</span> — every itinerary
    tailored to you.
  </TextCard>
);

const P = (m) => <VibeCard src={m.src} alt={m.desc} aspect={m.aspect} />;
const Vd = (m) => <VibeCard videoSrc={m.src} poster={m.poster} aspect={m.aspect} />;

// Video 2 seule dans son cadre, la phrase SeaMaze Flex dans un cadre a part, a cote (client 2026-12-21),
// video et texte en deux carres de meme taille, cote a cote.
const SeaMazeFrame = (
  <div className="aspect-square overflow-hidden flex flex-col justify-center rounded-2xl border border-[#C0C0C0]/20 bg-[#2e2f32]/95 backdrop-blur-sm shadow-[0_20px_45px_-15px_rgba(0,0,0,0.7)] p-3 xl:p-4">
    <span className="inline-flex items-center gap-1 whitespace-nowrap text-[10px] uppercase tracking-[0.1em] 2xl:tracking-[0.2em] text-[#c2622a] mb-2">
      <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#c2622a]" />SeaMaze Flex
    </span>
    <p className="trajan-regular text-[11px] xl:text-[13px] leading-snug xl:leading-relaxed tracking-[0.04em] text-[#acb0cd]">
      <span className={hl}>Official Rental Partner</span> — Your Yacht, Your{' '}
      <span className={hl}>Aqua-Karting Playground</span>.
    </p>
  </div>
);

// Video 2 et texte dans un meme groupe : toujours colles, quelle que soit la largeur d'ecran.
const SeaMazePair = (
  <div className="flex gap-2">
    <div className="w-1/2">{Vd({ ...vid2, aspect: 'aspect-square' })}</div>
    <div className="w-1/2">{SeaMazeFrame}</div>
  </div>
);

// Positions du collage du client (maquette 1172 x 936), converties en %.
const scatterCards = [
  { key: 't1', pos: { left: '7.3%', top: '2.4%', width: '236px' }, depth: 40, fd: '7s', d: 0, node: T1 },
  { key: 'p1', pos: { left: '28.2%', top: '4.5%', width: '210px' }, depth: -30, fd: '6.5s', d: 150, node: P(photoDesert) },
  { key: 'v1', pos: { left: '69.1%', top: '1.5%', width: '262px' }, depth: 52, fd: '8.5s', d: 300, node: Vd(vid1) },
  { key: 'p2', pos: { left: '7.3%', top: '25.9%', width: '190px' }, depth: -44, fd: '6.8s', d: 450, node: P(photoPalace) },
  { key: 't2', pos: { left: '73.2%', top: '25.6%', width: '236px' }, depth: 34, fd: '7.5s', d: 600, node: T2 },
  { key: 'v2', pos: { left: '1%', top: '56%', width: 'clamp(320px, 26vw, 360px)' }, depth: -50, fd: '8s', d: 750, node: SeaMazePair },
  { key: 'p3', pos: { left: '73%', top: '59.3%', width: '210px' }, depth: 46, fd: '6.2s', d: 900, node: P(photoBride) },
  { key: 't3', pos: { left: '26.9%', top: '77.8%', width: '236px' }, depth: 28, fd: '5.8s', d: 1050, node: T3 },
  { key: 'p4', pos: { left: '49.5%', top: '78%', width: '230px' }, depth: -36, fd: '6.4s', d: 1200, node: P(photoSeaMaze) },
  { key: 't4', pos: { left: '73.2%', top: '75.6%', width: '236px' }, depth: 30, fd: '6.6s', d: 1350, node: T4 },
];

// Telephone : la phrase SeaMaze Flex juste a cote de la video 2.
const SeaMazeText = (
  <TextCard kicker="SeaMaze Flex">SeaMaze Flex Official Rental Partner — Your Yacht, Your Aqua-Karting Playground.</TextCard>
);
const mobileNodes = [P(photoDesert), T1, Vd(vid1), T2, P(photoPalace), T3, P(photoBride), T4, P(photoSeaMaze), Vd(vid2), SeaMazeText];

export default function OmanGulfEclat() {
  return (
    <div className="bg-[#26272a] text-[#acb0cd]">
      <section className="px-4 md:px-16 py-16 md:py-24">
        <FloatingScatter cards={scatterCards} mobileNodes={mobileNodes} minHeightClass="lg:min-h-[1080px]" revealDurationMs={2800}>
          <span className="inline-block rounded-full border border-[#C0C0C0]/40 bg-[#2e2f32] px-4 py-1.5 text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#c2622a] mb-6">At a glance</span>
          <h2 className="trajan-regular text-2xl md:text-4xl lg:text-5xl uppercase tracking-[0.08em] text-[#acb0cd] leading-tight max-w-2xl mx-auto">
            Oman &amp; The Gulf,<br className="hidden md:block" /> Curated Around You
          </h2>
          <Link
            href="/yachts?destination=arabian-gulf"
            className="group mt-8 inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full border border-[#C0C0C0] bg-[#2e2f32]/60 px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#acb0cd] transition-colors duration-300 hover:border-[#c2622a] hover:text-[#c2622a] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c2622a]"
          >
            Explore the Gulf Fleet
            <span aria-hidden className="text-[#c2622a] transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </Link>
        </FloatingScatter>
      </section>
    </div>
  );
}
