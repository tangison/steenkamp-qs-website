'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { IMAGES, SITE } from '@/lib/site-data';

/* ── Values Index ─────────────────────────────────────
   Vertical index of SQS principles. Clicking a value
   shifts the image treatment beside it. Short visible
   copy (<60 words) per value; secondary explanations
   hidden inside accessible accordions. Premium motion:
   masked reveals, datum-line animation, stagger delays.
*/

type ValueKey = 'integrity' | 'trust' | 'stewardship';

const VALUES: Record<ValueKey, {
  index: string;
  label: string;
  visible: string;
  extended: string;
  imgCrop: { objectPosition: string; clipPath: string };
}> = {
  integrity: {
    index: '01',
    label: SITE.values[0],
    visible:
      'Cost advice, valuations and recommendations reflect the facts as they are — not as any party might prefer them.',
    extended:
      'SQS does not adjust a measurement to suit a client or dilute a finding to avoid friction. The practice reports what the numbers show and what the contract requires. That independence is the foundation on which every other professional relationship is built. When a quantity surveyor can be relied upon to present accurate information without favour, the project gains a shared reference point that reduces suspicion and shortens dispute.',
    imgCrop: {
      objectPosition: 'center 30%',
      clipPath: 'inset(0 0 0 0)',
    },
  },
  trust: {
    index: '02',
    label: SITE.values[1],
    visible:
      'Earned through consistent, transparent conduct over the course of a project — not claimed in a proposal or assumed at the start.',
    extended:
      'SQS builds trust by setting clear expectations, communicating progress honestly and ensuring that every financial milestone is verified before it is reported. Clients and contractors who work with SQS know that cost information will be accurate, timelines will be tracked and contractual obligations will be administered with impartiality. Trust is the practical result of doing the work correctly, not a marketing statement appended to it.',
    imgCrop: {
      objectPosition: 'center 55%',
      clipPath: 'inset(8% 5% 8% 5%)',
    },
  },
  stewardship: {
    index: '03',
    label: SITE.values[2],
    visible:
      'A quantity surveyor does not simply manage numbers — they safeguard a client\u2019s investment and treat that responsibility with care.',
    extended:
      'Construction budgets represent real commitments of capital. SQS approaches cost planning, measurement and final account agreement as acts of stewardship on behalf of the project and its stakeholders. The practice takes seriously the obligation to prevent unnecessary waste, contain financial risk and deliver project outcomes that meet the budget commitments made at inception.',
    imgCrop: {
      objectPosition: 'center 80%',
      clipPath: 'inset(15% 10% 5% 10%)',
    },
  },
};

export function ValuesIndex() {
  const [active, setActive] = useState<ValueKey>('integrity');
  const [hovered, setHovered] = useState<ValueKey | null>(null);
  const displayed = hovered ?? active;

  /* Stagger entrance animation */
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 120);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* ── Vertical index column ─────────────────── */}
      <div className="lg:col-span-5">
        <p className="sqs-label text-sqs-green mb-6 stagger-1 motion-safe:animate-masked-reveal-up"
           style={{ animationFillMode: 'both', animationPlayState: revealed ? 'running' : 'paused' }}>
          Principles
        </p>

        <div className="space-y-0">
          {(Object.entries(VALUES) as [ValueKey, typeof VALUES[ValueKey]][]).map(
            ([key, val], i) => (
              <div
                key={key}
                className={`
                  border-b border-sqs-ink/14 last:border-b-0
                  cursor-pointer
                  transition-all duration-420 ease-[var(--ease-premium)]
                  ${displayed === key ? 'bg-sqs-green/8' : ''}
                `}
                onClick={() => setActive(key)}
                onMouseEnter={() => setHovered(key)}
                onMouseLeave={() => setHovered(null)}
                role="button"
                tabIndex={0}
                aria-pressed={active === key}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActive(key);
                  }
                }}
              >
                {/* ── Datum tick for active state ── */}
                <div
                  className={`
                    relative pl-6 py-5 min-h-[44px] flex items-start gap-4
                    datum-line
                    transition-opacity duration-420
                  `}
                  style={{
                    // Only show datum line green for active
                  }}
                >
                  {/* Active green datum overlay */}
                  <div
                    className={`
                      absolute left-0 top-0 w-[3px] h-full
                      transition-opacity duration-420 ease-[var(--ease-premium)]
                      ${active === key ? 'opacity-100' : 'opacity-0'}
                    `}
                    style={{ background: 'var(--sqs-green)' }}
                  />

                  {/* Index number */}
                  <span
                    className={`
                      sqs-coordinate transition-colors duration-420
                      ${displayed === key ? 'text-sqs-green !opacity-100' : ''}
                      shrink-0 pt-1
                    `}
                    aria-hidden="true"
                  >
                    {val.index}
                  </span>

                  {/* Label + visible copy */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`
                        transition-colors duration-420 ease-[var(--ease-premium)]
                        text-[var(--step-1)] leading-tight font-bold
                        ${displayed === key ? 'text-sqs-ink' : 'text-sqs-ink/60'}
                      `}
                    >
                      {val.label}
                    </h3>
                    <p
                      className={`
                        mt-2 text-[var(--step-0)] leading-snug
                        transition-all duration-420 ease-[var(--ease-premium)]
                        ${displayed === key ? 'text-sqs-ink-soft max-h-20 opacity-100' : 'text-sqs-ink-soft/50 max-h-8 overflow-hidden opacity-70'}
                      `}
                    >
                      {val.visible}
                    </p>
                  </div>

                  {/* Scale tick for active indicator */}
                  <div className="flex items-end h-6 shrink-0 pt-1">
                    <div
                      className={`
                        w-[1px] transition-all duration-420
                        ${active === key ? 'h-[12px] bg-sqs-green opacity-70' : 'h-[4px] bg-sqs-concrete opacity-30'}
                      `}
                    />
                  </div>
                </div>

                {/* ── Accordion for extended explanation ── */}
                {active === key && (
                  <div
                    className="motion-safe:animate-masked-reveal-down pl-6 pb-4"
                    style={{
                      animationDuration: 'var(--dur-standard)',
                      animationTimingFunction: 'var(--ease-decelerate)',
                      animationFillMode: 'both',
                    }}
                  >
                    <Accordion type="single" collapsible>
                      <AccordionItem value={`${key}-detail`} className="border-b-0">
                        <AccordionTrigger
                          className="sqs-label text-sqs-green hover:text-sqs-green-dark py-3 min-h-[44px] text-[var(--step--1)]"
                        >
                          Read more
                        </AccordionTrigger>
                        <AccordionContent className="text-sqs-ink-soft leading-relaxed text-[var(--step-0)]">
                          {val.extended}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>

      {/* ── Image column — treatment shifts per active value ── */}
      <div className="lg:col-span-7 lg:mt-8">
        <div
          className="relative overflow-hidden rounded-[var(--radius-sqs-content)]"
          style={{
            transition: 'clip-path var(--dur-slow) var(--ease-measured)',
          }}
        >
          {/* Green datum line on left edge */}
          <div
            className="absolute left-0 top-0 bottom-0 w-[3px] bg-sqs-green/80 z-10 motion-safe:animate-datum-travel"
            style={{ animationDuration: 'var(--dur-slow)' }}
          />

          <Image
            src={IMAGES.about.src}
            alt={IMAGES.about.alt}
            width={IMAGES.about.width}
            height={IMAGES.about.height}
            priority
            className={`
              w-full h-auto object-cover
              transition-all duration-700 ease-[var(--ease-measured)]
            `}
            style={{
              objectPosition: VALUES[displayed].imgCrop.objectPosition,
              clipPath: VALUES[displayed].imgCrop.clipPath,
              transition: 'object-position var(--dur-slow) var(--ease-measured), clip-path var(--dur-slow) var(--ease-measured)',
            }}
            sizes="(max-width: 768px) 100vw, 58vw"
          />

          {/* Value label overlay — bottom-right */}
          <div className="absolute bottom-4 right-4 z-10">
            <span className="sqs-coordinate text-sqs-white/70 bg-sqs-ink/50 px-2 py-1 rounded-sm backdrop-blur-sm">
              {VALUES[displayed].index} — {VALUES[displayed].label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
