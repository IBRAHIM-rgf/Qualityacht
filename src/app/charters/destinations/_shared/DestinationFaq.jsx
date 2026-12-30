'use client';

// FAQ « Frequently Asked Questions » des pages destination (client 2026-12-30) : memes questions
// et meme rendu que la fin de page Caraibes / Bahamas, sous l'image du bas.
import { FaqJsonLd } from '@/components/seo/JsonLd';
import { CloudSection, RevealBlock, FaqItem, faqItems } from '../caribbean-v15/CaribbeanV15Base';

export default function DestinationFaq() {
  return (
    <CloudSection className="bg-[#26272a] py-12 md:py-20 px-4 md:px-16" bg="/images/nuagesAncien.png">
      <div className="max-w-7xl mx-auto">
        <RevealBlock label="Frequently Asked Questions" title="Your Luxury Yacht Charter, Explained" sub="" useTitleLine />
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
  );
}
