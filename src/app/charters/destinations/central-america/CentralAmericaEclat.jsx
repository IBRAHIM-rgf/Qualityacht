'use client';

// ══ Central America — « l'eclat » (cartes flottantes qui jaillissent du centre) ══
// Meme composant et meme mise en scene que l'Arctic (ArcticEclat), avec les 3 photos et les
// 2 videos du client (2026-12-31). Aucun recadrage : chaque media garde son format.

import Link from 'next/link';
import VibeCard from '@/components/vibe/VibeCard';
import FloatingScatter from '@/components/vibe/FloatingScatter';

const D = '/media/client/2026-12-31/central-america-eclat';
const photoIsland = { src: `${D}/corn-island.jpg`, desc: 'Aerial view of a Caribbean island pier and turquoise bay', aspect: 'aspect-[4/3]' };
const photoDancer = { src: `${D}/garifuna-dancer.jpg`, desc: 'Dancer in a colorful printed dress during a street festival', aspect: 'aspect-[2/3]' };
const photoAntigua = { src: `${D}/antigua-guatemala.jpg`, desc: 'Santa Catalina Arch and volcano in Antigua Guatemala at dusk', aspect: 'aspect-[3/2]' };
const vid1 = { src: `${D}/video-1.mp4`, poster: `${D}/video-1.jpg`, aspect: 'aspect-[1920/1012]' };
const vid2 = { src: `${D}/video-2.mp4`, poster: `${D}/video-2.jpg`, aspect: 'aspect-video' };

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
  <TextCard kicker="Two Oceans">
    <span className={hl}>Caribbean</span> reefs and <span className={hl}>Pacific</span> swells in a single voyage —
    from the cays of <span className={hl}>Belize</span> to the Gulf of <span className={hl}>Papagayo</span>.
  </TextCard>
);
const T2 = (
  <TextCard kicker="Living Culture">
    Colonial <span className={hl}>Antigua Guatemala</span>, Garifuna rhythms and the carnival of{' '}
    <span className={hl}>Rio de Janeiro</span> — vibrant traditions at every port.
  </TextCard>
);
const T3 = (
  <TextCard kicker="Wild Nature">
    Macaws, rainforest and whale sharks — from the <span className={hl}>Osa Peninsula</span> of Costa Rica to the{' '}
    <span className={hl}>Bay Islands</span> of Honduras.
  </TextCard>
);
const T4 = (
  <TextCard kicker="Curated around you">
    Private yachts and itineraries tailored to you, from the <span className={hl}>Corn Islands</span> to Panama&apos;s{' '}
    <span className={hl}>San Blas</span>.
  </TextCard>
);

const P = (m) => <VibeCard src={m.src} alt={m.desc} aspect={m.aspect} />;
const Vd = (m) => <VibeCard videoSrc={m.src} poster={m.poster} aspect={m.aspect} />;

const scatterCards = [
  { key: 't1', pos: { left: '0.5%', top: '2%', width: '236px' }, depth: 40, fd: '7s', d: 0, node: T1 },
  { key: 'p1', pos: { left: '24%', top: '4%', width: '236px' }, depth: -30, fd: '6.5s', d: 150, node: P(photoIsland) },
  { key: 'v1', pos: { right: '1%', top: '2%', width: '292px' }, depth: 52, fd: '8.5s', d: 300, node: Vd(vid1) },
  { key: 'p3', pos: { left: '0.5%', top: '27%', width: '180px' }, depth: -44, fd: '6.8s', d: 450, node: P(photoDancer) },
  { key: 't2', pos: { right: '0.5%', top: '26%', width: '236px' }, depth: 34, fd: '7.5s', d: 600, node: T2 },
  { key: 'p2', pos: { right: '1%', bottom: '25%', width: '236px' }, depth: 46, fd: '6.2s', d: 900, node: P(photoAntigua) },
  { key: 'v2', pos: { left: '0.5%', bottom: '18%', width: '292px' }, depth: -50, fd: '8s', d: 750, node: Vd(vid2) },
  { key: 't3', pos: { left: '24%', bottom: '2%', width: '236px' }, depth: 28, fd: '5.8s', d: 1050, node: T3 },
  { key: 't4', pos: { right: '0.5%', bottom: '2%', width: '236px' }, depth: 30, fd: '6.6s', d: 1350, node: T4 },
];

const mobileNodes = [P(photoIsland), T1, Vd(vid1), T2, P(photoDancer), T3, Vd(vid2), T4, P(photoAntigua)];

export default function CentralAmericaEclat() {
  return (
    <div className="bg-[#26272a] text-[#acb0cd]">
      <section className="px-4 md:px-16 py-16 md:py-24">
        <FloatingScatter cards={scatterCards} mobileNodes={mobileNodes} minHeightClass="lg:min-h-[1180px]" revealDurationMs={2800}>
          <span className="inline-block rounded-full border border-[#C0C0C0]/40 bg-[#2e2f32] px-4 py-1.5 text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#c2622a] mb-6">At a glance</span>
          <h2 className="trajan-regular text-2xl md:text-4xl lg:text-5xl uppercase tracking-[0.08em] text-[#acb0cd] leading-tight max-w-2xl mx-auto">
            Central America,<br className="hidden md:block" /> Curated Around You
          </h2>
          <Link
            href="/yachts?destination=central-america"
            className="group mt-8 inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full border border-[#C0C0C0] bg-[#2e2f32]/60 px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#acb0cd] transition-colors duration-300 hover:border-[#c2622a] hover:text-[#c2622a] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c2622a]"
          >
            Explore the Central America Fleet
            <span aria-hidden className="text-[#c2622a] transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </Link>
        </FloatingScatter>
      </section>
    </div>
  );
}
