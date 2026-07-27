'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SITE, SERVICES, IMAGES } from '@/lib/site-data';

/* ── Homepage: Premium Visual Reset ─────────────────────────────
   8 sections: hero carousel, values marquee, problem statement,
   services scroll story, project-stage widget, visual gallery,
   process, contact transition.
   Measurement artifacts. Green as environmental colour.
*/

export default function HomePage() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [projectStage, setProjectStage] = useState(0);
  const [galleryOffset, setGalleryOffset] = useState(0);
  const [accordionOpen, setAccordionOpen] = useState<number | null>(0);
  const [activeService, setActiveService] = useState(0);
  const [processStep, setProcessStep] = useState(0);

  const heroSlides = [
    { image: IMAGES.hero.src, alt: IMAGES.hero.alt, w: IMAGES.hero.width, h: IMAGES.hero.height, crop: 'landscape', headline: SITE.positioning.headline, sub: SITE.positioning.lead },
    { image: SERVICES[0].heroImage, alt: SERVICES[0].heroImageAlt, w: SERVICES[0].heroImageWidth, h: SERVICES[0].heroImageHeight, crop: 'detail', headline: 'Cost control', sub: 'Independent measurement that protects your investment from first estimate to final account in Namibia.' },
    { image: IMAGES.contactCta.src, alt: IMAGES.contactCta.alt, w: IMAGES.contactCta.width, h: IMAGES.contactCta.height, crop: 'portrait', headline: 'Project oversight', sub: 'Structured coordination that keeps complex projects accountable across Namibia.' },
  ];

  // Hero auto-advance
  useEffect(() => {
    const timer = setInterval(() => setHeroSlide((s) => (s + 1) % heroSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const stages = ['Feasibility', 'Measurement', 'Tender', 'Construction', 'Close-out'];
  const stageDescriptions = [
    'Early cost feasibility and planning determines whether a project is viable before significant resources are committed.',
    'Systematic measurement and bills of quantities establish the precise scope and cost framework for tender.',
    'Tender documentation, evaluation and negotiation ensures competitive and transparent contractor selection.',
    'Progress valuation, cost reporting and contract administration maintain financial control during construction.',
    'Final account agreement and project close-out deliver transparent settlement and complete documentation.',
  ];

  const processSteps = [
    { label: '01', title: 'Initial consultation', desc: 'Discuss project scope, requirements and cost expectations.' },
    { label: '02', title: 'Cost feasibility', desc: 'Prepare early cost estimates and viability assessment.' },
    { label: '03', title: 'Measurement', desc: 'Systematic measurement and bills of quantities.' },
    { label: '04', title: 'Tender process', desc: 'Tender documentation, evaluation and negotiation.' },
    { label: '05', title: 'Construction oversight', desc: 'Progress valuation, cost reporting and contract administration.' },
    { label: '06', title: 'Final account', desc: 'Agreement, settlement and complete project documentation.' },
  ];

  const galleryItems = [
    { src: IMAGES.hero.src, alt: IMAGES.hero.alt, w: IMAGES.hero.width, h: IMAGES.hero.height, widthClass: 'w-[60%]', caption: 'Construction clarity' },
    { src: SERVICES[0].heroImage, alt: SERVICES[0].heroImageAlt, w: SERVICES[0].heroImageWidth, h: SERVICES[0].heroImageHeight, widthClass: 'w-[40%]', caption: 'Quantity surveying' },
    { src: IMAGES.about.src, alt: IMAGES.about.alt, w: IMAGES.about.width, h: IMAGES.about.height, widthClass: 'w-[50%]', caption: 'Cost planning' },
    { src: SERVICES[2].heroImage, alt: SERVICES[2].heroImageAlt, w: SERVICES[2].heroImageWidth, h: SERVICES[2].heroImageHeight, widthClass: 'w-[35%]', caption: 'Project management' },
    { src: SERVICES[3].heroImage, alt: SERVICES[3].heroImageAlt, w: SERVICES[3].heroImageWidth, h: SERVICES[3].heroImageHeight, widthClass: 'w-[45%]', caption: 'Dispute resolution' },
    { src: IMAGES.contactCta.src, alt: IMAGES.contactCta.alt, w: IMAGES.contactCta.width, h: IMAGES.contactCta.height, widthClass: 'w-[55%]', caption: 'Windhoek dusk' },
  ];

  const problemAccordion = [
    { title: 'Cost uncertainty', desc: 'Construction costs are inherently uncertain. Without rigorous cost management, projects face budget overruns, payment disputes and financial risk that erode trust between stakeholders.' },
    { title: 'Project complexity', desc: 'Complex construction projects involve multiple contractors, shifting scopes, regulatory requirements and time pressures. Without coordinated oversight, delays compound and costs escalate unpredictably.' },
    { title: 'Independent oversight', desc: 'Construction disputes are costly, time-consuming and can damage professional relationships permanently. When payment claims or scope disagreements escalate without independent analysis, resolution becomes protracted and expensive.' },
  ];

  return (
    <>
      {/* ═══════════════════════════════════════════════════════
          SECTION 01: HERO CAROUSEL
          Full-viewport cinematic carousel. 3 slides.
          Horizontal transition. Counter-moving labels.
          Floating nav sits clearly above.
      ═══════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden min-h-[100dvh] h-[100dvh] w-full"
        aria-label="Hero carousel"
        aria-roledescription="carousel"
      >
        {/* Slides */}
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-all duration-[700ms] ease-[var(--ease-decelerate)] ${
              i === heroSlide ? 'opacity-100 translate-x-0' : (i < heroSlide ? 'opacity-0 -translate-x-full' : 'opacity-0 translate-x-full')
            }`}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${i + 1} of ${heroSlides.length}`}
            aria-hidden={i !== heroSlide}
          >
            {/* Image — full-bleed */}
            <div className="absolute inset-0 bg-sqs-charcoal">
              <img
                src={slide.image}
                alt={slide.alt}
                width={slide.w}
                height={slide.h}
                className="w-full h-full object-cover"
              />
              {/* Charcoal overlay with green tint */}
              <div className="absolute inset-0 bg-gradient-to-r from-sqs-charcoal/70 via-sqs-ink/50 to-sqs-charcoal/40" />
              <div className="absolute inset-0 bg-sqs-green/5" />
            </div>

            {/* Content — left-aligned, not centred */}
            <div className="absolute inset-0 flex items-end pb-[12vh] md:pb-[10vh]">
              <div className="max-w-[var(--content-max)] mx-auto w-full px-[var(--gutter)]">
                <div className="max-w-[var(--measure)]">
                  {/* Coordinate label */}
                  <span className="sqs-coordinate-light block mb-4">Section 01 — Slide {i + 1}</span>
                  {/* Headline — masked reveal */}
                  <h1 className="text-sqs-mineral mb-4 motion-safe:animate-masked-reveal-up">
                    {slide.headline}
                  </h1>
                  {/* Supporting text */}
                  <p className="text-sqs-concrete text-[var(--step-0)] leading-relaxed mb-6 max-w-md motion-safe:animate-masked-reveal-up stagger-2">
                    {slide.sub}
                  </p>
                  {/* CTA */}
                  <Link
                    href="/contact"
                    className="bg-sqs-green text-sqs-charcoal font-semibold px-6 py-3 rounded-sqs-pill inline-flex items-center gap-2 sqs-btn-press sqs-green-glow motion-safe:animate-masked-reveal-up stagger-3"
                  >
                    Get a cost assessment
                    <svg className="w-4 h-4" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66 133.66l-80 80a8 8 0 01-11.32-11.32L196.69 136H40a8 8 0 010-16h156.69l-66.35-66.34a8 8 0 0111.32-11.32l80 80a8 8 0 010 11.32z"/></svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel controls */}
        <div className="absolute bottom-[5vh] left-[var(--gutter)] right-[var(--gutter)] max-w-[var(--content-max)] mx-auto flex items-center justify-between z-10">
          {/* Previous / Next */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setHeroSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length)}
              aria-label="Previous slide"
              className="text-sqs-mineral/50 hover:text-sqs-green p-2 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66 202.34a8 8 0 01-11.32 11.32l-80-80a8 8 0 010-11.32l80-80a8 8 0 0111.32 11.32L99.31 128l66.35 66.34z"/></svg>
            </button>
            <button
              onClick={() => setHeroSlide((s) => (s + 1) % heroSlides.length)}
              aria-label="Next slide"
              className="text-sqs-mineral/50 hover:text-sqs-green p-2 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66 133.66l-80 80a8 8 0 01-11.32-11.32L196.69 136H40a8 8 0 010-16h156.69l-66.35-66.34a8 8 0 0111.32-11.32l80 80a8 8 0 010 11.32z"/></svg>
            </button>
          </div>

          {/* Numbered pagination + progress */}
          <div className="flex items-center gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setHeroSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === heroSlide ? 'true' : undefined}
                className={`w-8 h-8 flex items-center justify-center text-[0.7rem] font-mono rounded-full transition-all duration-300 ${
                  i === heroSlide ? 'bg-sqs-green text-sqs-charcoal' : 'bg-white/10 text-sqs-concrete hover:bg-white/20'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 02: VALUES MARQUEE
          Controlled horizontal typography rail.
          Integrity · Trust · Stewardship.
          Paired with vertical datum line.
      ═══════════════════════════════════════════════════════ */}
      <section className="relative bg-sqs-charcoal overflow-hidden" style={{ paddingBlock: 'clamp(3rem, 8vw, 6rem)' }} aria-label="Values">
        {/* Vertical datum line */}
        <div className="absolute left-[var(--gutter)] top-0 bottom-0 w-[3px] bg-sqs-green/40 motion-safe:animate-datum-travel" />

        {/* Horizontal marquee — controlled, not infinite filler */}
        <div className="flex items-center gap-16 motion-safe:animate-marquee-scroll whitespace-nowrap" style={{ animationDuration: '30s' }}>
          {SITE.values.map((value, i) => (
            <span key={i} className="text-sqs-green font-bold tracking-tight" style={{ fontSize: 'var(--step-2)' }}>
              {value}
            </span>
          ))}
          {/* Repeat once for seamless scroll */}
          {SITE.values.map((value, i) => (
            <span key={`r-${i}`} className="text-sqs-green font-bold tracking-tight" style={{ fontSize: 'var(--step-2)' }}>
              {value}
            </span>
          ))}
        </div>

        {/* Scale ruler ticks */}
        <div className="scale-ticks mt-8 justify-center">
          {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map(i => (
            <span key={i} className={`tick ${i % 5 === 0 ? 'tick-major' : (i % 2 === 0 ? 'tick-mid' : 'tick-minor')}`} style={{ marginRight: i < 20 ? 'clamp(1rem, 3vw, 3rem)' : '0' }} />
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 03: PROBLEM STATEMENT
          One large statement. One supporting image crop.
          Accordion for details. One panel open at a time.
      ═══════════════════════════════════════════════════════ */}
      <section className="section-space" aria-label="Problem statement">
        <div className="max-w-[var(--content-max)] mx-auto px-[var(--gutter)]">
          {/* Coordinate */}
          <span className="sqs-coordinate block mb-6">Section 03 — The challenge</span>

          {/* Asymmetric grid: 7-col text / 5-col image */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            {/* Left: large statement + accordion */}
            <div className="md:col-span-7 datum-line rounded-none">
              <h2 className="text-sqs-charcoal mb-6">
                Construction projects face cost uncertainty, complexity and disputed outcomes.
              </h2>
              <p className="text-sqs-charcoal/70 text-[var(--step-0)] leading-relaxed mb-8 max-w-md">
                Without rigorous independent oversight, projects risk overruns, delays and financial disputes that erode trust between stakeholders.
              </p>

              {/* Accordion */}
              <div className="space-y-3">
                {problemAccordion.map((item, i) => (
                  <div key={i} className="border-b border-sqs-green/60 rounded-none pb-3 mb-4">
                    <button
                      onClick={() => setAccordionOpen(accordionOpen === i ? null : i)}
                      aria-expanded={accordionOpen === i}
                      className="text-sqs-charcoal font-semibold text-[0.95rem] w-full text-left min-h-[44px] flex items-center justify-between hover:text-sqs-green transition-colors duration-200"
                    >
                      {item.title}
                      <svg className={`w-4 h-4 text-sqs-green/70 transition-transform duration-200 ${accordionOpen === i ? 'rotate-180' : ''}`} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M3 7L6 4L9 7" />
                      </svg>
                    </button>
                    {accordionOpen === i && (
                      <p className="text-sqs-charcoal/60 text-sm leading-relaxed mt-2 mb-2 animate-masked-reveal-down" style={{ animationDuration: '280ms' }}>
                        {item.desc}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: image crop */}
            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] rounded-sqs-content overflow-hidden">
                <img src={IMAGES.about.src} alt={IMAGES.about.alt} width={IMAGES.about.width} height={IMAGES.about.height} className="w-full h-full object-cover" />
                {/* Crop annotation */}
                <div className="absolute top-3 right-3 bg-sqs-green/80 text-sqs-charcoal px-2 py-1 rounded text-[var(--step--2)] font-mono uppercase tracking-wider">
                  Cost planning
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 04: SERVICES SCROLL STORY
          Desktop: vertical service progression, horizontal image.
          Mobile: swipeable snap carousel.
          All four authentic service icons + real route links.
      ═══════════════════════════════════════════════════════ */}
      <section className="section-space sqs-surface-green" aria-label="Services">
        <div className="max-w-[var(--content-max)] mx-auto px-[var(--gutter)]">
          {/* Coordinate */}
          <span className="sqs-coordinate-green block mb-8">Section 04 — Services</span>

          <h2 className="text-sqs-charcoal mb-12">
            Where quantity surveying protects your investment.
          </h2>

          {/* Service index */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left: service names + icons */}
            <div className="lg:col-span-5">
              {SERVICES.map((service, i) => (
                <div
                  key={service.slug}
                  onClick={() => setActiveService(i)}
                  className={`flex items-center gap-4 py-5 border-b border-sqs-charcoal/10 cursor-pointer transition-all duration-300 min-h-[44px] ${
                    i === activeService ? 'opacity-100' : 'opacity-60'
                  }`}
                >
                  <img src={service.icon} alt="" width={32} height={32} className={`w-8 h-8 transition-opacity duration-300 ${i === activeService ? 'opacity-100' : 'opacity-40'}`} aria-hidden="true" />
                  <div>
                    <span className={`block font-bold tracking-tight transition-colors duration-300 ${i === activeService ? 'text-sqs-charcoal' : 'text-sqs-charcoal/50'}`} style={{ fontSize: 'var(--step-1)' }}>
                      {service.name}
                    </span>
                    {i === activeService && (
                      <span className="block text-sqs-charcoal/70 text-sm mt-1 animate-masked-reveal-down" style={{ animationDuration: '280ms' }}>
                        {service.description}
                      </span>
                    )}
                  </div>
                  {/* Datum indicator */}
                  {i === activeService && (
                    <span className="w-[3px] h-full bg-sqs-charcoal rounded-full ml-auto" />
                  )}
                </div>
              ))}
            </div>

            {/* Right: corresponding image field */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] rounded-sqs-content overflow-hidden bg-sqs-charcoal/10">
                <img
                  src={SERVICES[activeService].heroImage}
                  alt={SERVICES[activeService].heroImageAlt}
                  width={SERVICES[activeService].heroImageWidth}
                  height={SERVICES[activeService].heroImageHeight}
                  className="w-full h-full object-cover animate-slide-from-right"
                  style={{ animationDuration: '420ms' }}
                />
                {/* Image crop annotation */}
                <div className="absolute bottom-4 left-4 bg-sqs-green text-sqs-charcoal px-3 py-1.5 rounded-sqs-content text-[var(--step--2)] font-mono uppercase tracking-wider">
                  {SERVICES[activeService].slug}
                </div>
              </div>
              {/* Route link */}
              <Link
                href={`/services/${SERVICES[activeService].slug}`}
                className="mt-4 text-sqs-charcoal font-semibold text-sm inline-flex items-center gap-2 hover:underline transition-colors duration-200"
              >
                View {SERVICES[activeService].name}
                <svg className="w-4 h-4" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66 133.66l-80 80a8 8 0 01-11.32-11.32L196.69 136H40a8 8 0 010-16h156.69l-66.35-66.34a8 8 0 0111.32-11.32l80 80a8 8 0 010 11.32z"/></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 05: PROJECT-STAGE WIDGET
          Interactive tabs. Animated ruler/datum marker.
          Educational, not calculator. No invented figures.
      ═══════════════════════════════════════════════════════ */}
      <section className="section-space" aria-label="Project stages">
        <div className="max-w-[var(--content-max)] mx-auto px-[var(--gutter)]">
          {/* Coordinate */}
          <span className="sqs-coordinate block mb-6">Section 05 — Project lifecycle</span>

          <h2 className="text-sqs-charcoal mb-3">
            Where clarity enters the project.
          </h2>
          <p className="text-sqs-charcoal/60 text-[var(--step-0)] leading-relaxed mb-8 max-w-lg">
            Quantity surveying brings measurable clarity at every stage of a construction project in Namibia.
          </p>

          {/* Tab navigation with ruler */}
          <div className="relative" role="tablist" aria-label="Project stages">
            {/* Animated ruler datum marker */}
            <div className="h-[3px] bg-sqs-concrete/30 mb-6 rounded-full overflow-hidden">
              <div
                className="h-full bg-sqs-green rounded-full transition-all duration-500 ease-[var(--ease-premium)]"
                style={{ width: `${((projectStage + 1) / stages.length) * 100}%` }}
              />
            </div>

            {/* Tab buttons */}
            <div className="flex flex-wrap gap-2 mb-6">
              {stages.map((stage, i) => (
                <button
                  key={i}
                  onClick={() => setProjectStage(i)}
                  role="tab"
                  aria-selected={i === projectStage}
                  aria-controls={`stage-panel-${i}`}
                  className={`font-semibold text-[0.8rem] px-4 py-2.5 rounded-sqs-pill transition-all duration-300 min-h-[44px] ${
                    i === projectStage
                      ? 'bg-sqs-green text-sqs-charcoal sqs-green-glow'
                      : 'bg-sqs-concrete/20 text-sqs-charcoal/60 hover:bg-sqs-concrete/30 hover:text-sqs-charcoal'
                  }`}
                >
                  {stage}
                </button>
              ))}
            </div>

            {/* Stage content */}
            <div
              id={`stage-panel-${projectStage}`}
              role="tabpanel"
              className="datum-line rounded-none animate-masked-reveal-down"
              style={{ animationDuration: '280ms' }}
            >
              <h3 className="text-sqs-charcoal font-bold mb-2" style={{ fontSize: 'var(--step-1)' }}>
                {stages[projectStage]}
              </h3>
              <p className="text-sqs-charcoal/70 text-[var(--step-0)] leading-relaxed max-w-lg">
                {stageDescriptions[projectStage]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 06: VISUAL GALLERY
          Large editorial gallery. Varied frame widths.
          Horizontal drag on desktop. Controls + captions.
      ═══════════════════════════════════════════════════════ */}
      <section className="section-space sqs-surface-ink" aria-label="Gallery">
        <div className="max-w-[var(--content-max)] mx-auto px-[var(--gutter)]">
          {/* Coordinate */}
          <span className="sqs-coordinate-light block mb-6">Section 06 — Visual archive</span>

          <h2 className="text-sqs-mineral mb-3">
            Work and context.
          </h2>
          <p className="text-sqs-concrete text-[var(--step-0)] mb-8 max-w-md">
            Documentary imagery from Namibian construction contexts. Stock and contextual material is labelled honestly.
          </p>

          {/* Horizontal gallery */}
          <div
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: 'thin', scrollbarColor: 'var(--sqs-green) transparent' }}
          >
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className={`flex-shrink-0 ${item.widthClass} min-w-[280px] md:min-w-[360px] snap-center`}
              >
                <div className="relative aspect-[16/10] rounded-sqs-content overflow-hidden group">
                  <img src={item.src} alt={item.alt} width={item.w} height={item.h} className="w-full h-full object-cover transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.02]" />
                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-sqs-ink/80 to-transparent p-4">
                    <span className="sqs-coordinate-light">{item.caption}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Gallery controls */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex gap-2">
              <button
                onClick={() => setGalleryOffset(Math.max(0, galleryOffset - 1))}
                aria-label="Previous gallery item"
                className="text-sqs-concrete/60 hover:text-sqs-green p-2 min-w-[44px] min-h-[44px] transition-colors duration-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66 202.34a8 8 0 01-11.32 11.32l-80-80a8 8 0 010-11.32l80-80a8 8 0 0111.32 11.32L99.31 128l66.35 66.34z"/></svg>
              </button>
              <button
                onClick={() => setGalleryOffset(Math.min(galleryItems.length - 1, galleryOffset + 1))}
                aria-label="Next gallery item"
                className="text-sqs-concrete/60 hover:text-sqs-green p-2 min-w-[44px] min-h-[44px] transition-colors duration-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66 133.66l-80 80a8 8 0 01-11.32-11.32L196.69 136H40a8 8 0 010-16h156.69l-66.35-66.34a8 8 0 0111.32-11.32l80 80a8 8 0 010 11.32z"/></svg>
              </button>
            </div>
            <span className="text-sqs-concrete/40 text-[var(--step--2)] font-mono">{galleryOffset + 1}/{galleryItems.length}</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 07: PROCESS
          Vertical animated sequence. Measurement line progressing.
          Reveal one step at a time.
      ═══════════════════════════════════════════════════════ */}
      <section className="section-space" aria-label="Process">
        <div className="max-w-[var(--content-max)] mx-auto px-[var(--gutter)]">
          {/* Coordinate */}
          <span className="sqs-coordinate block mb-6">Section 07 — Process</span>

          <h2 className="text-sqs-charcoal mb-10">
            From consultation to close-out.
          </h2>

          {/* Vertical measurement line progressing through steps */}
          <div className="relative ml-4">
            {/* Measurement line background */}
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-sqs-concrete/20 rounded-full" />
            {/* Active progress line */}
            <div
              className="absolute left-0 top-0 w-[3px] bg-sqs-green rounded-full transition-all duration-500 ease-[var(--ease-premium)]"
              style={{ height: `${((processStep + 1) / processSteps.length) * 100}%` }}
            />

            {/* Steps */}
            {processSteps.map((step, i) => (
              <div
                key={i}
                onClick={() => setProcessStep(i)}
                className={`relative pl-8 py-4 cursor-pointer transition-opacity duration-300 min-h-[44px] ${
                  i <= processStep ? 'opacity-100' : 'opacity-40'
                }`}
              >
                {/* Step marker — green circle */}
                <div className={`absolute left-[-6px] top-[18px] w-[12px] h-[12px] rounded-full border-[2px] transition-all duration-300 ${
                  i === processStep ? 'bg-sqs-green border-sqs-green' : (i < processStep ? 'bg-sqs-green/60 border-sqs-green/60' : 'bg-sqs-concrete/30 border-sqs-concrete/30')
                }`} />

                {/* Step content */}
                <div>
                  <span className="sqs-coordinate block mb-1">{step.label}</span>
                  <span className={`block font-semibold tracking-tight transition-colors duration-300 ${
                    i === processStep ? 'text-sqs-charcoal' : 'text-sqs-charcoal/50'
                  }`} style={{ fontSize: i === processStep ? 'var(--step-1)' : 'var(--step-0)' }}>
                    {step.title}
                  </span>
                  {i === processStep && (
                    <p className="text-sqs-charcoal/60 text-sm leading-relaxed mt-1 animate-masked-reveal-down" style={{ animationDuration: '280ms' }}>
                      {step.desc}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 08: CONTACT TRANSITION
          Immersive image → SQS-green contact field.
          Measured image-to-colour transition.
          One CTA intent. Concise copy.
      ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden" aria-label="Contact">
        {/* Image layer */}
        <div className="absolute inset-0">
          <img src={IMAGES.contactCta.src} alt={IMAGES.contactCta.alt} width={IMAGES.contactCta.width} height={IMAGES.contactCta.height} className="w-full h-full object-cover" />
        </div>

        {/* Green gradient overlay — measured image-to-colour transition */}
        <div className="absolute inset-0 bg-gradient-to-r from-sqs-green/85 via-sqs-green/70 to-transparent" />

        {/* Content */}
        <div className="relative max-w-[var(--content-max)] mx-auto px-[var(--gutter)] py-[clamp(6rem,12vw,14rem)]">
          <span className="sqs-coordinate-green block mb-6">Section 08 — Contact</span>

          <h2 className="text-sqs-charcoal mb-4" style={{ fontSize: 'var(--step-3)' }}>
            Start with clarity.
          </h2>
          <p className="text-sqs-charcoal/70 text-[var(--step-0)] leading-relaxed mb-8 max-w-md">
            Independent quantity surveying that protects your investment and brings structure to complex projects in Namibia.
          </p>

          <Link
            href="/contact"
            className="bg-sqs-charcoal text-sqs-green font-semibold px-8 py-4 rounded-sqs-pill inline-flex items-center gap-3 sqs-btn-press hover:bg-sqs-ink transition-colors duration-200"
          >
            Get a cost assessment
            <svg className="w-5 h-5" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66 133.66l-80 80a8 8 0 01-11.32-11.32L196.69 136H40a8 8 0 010-16h156.69l-66.35-66.34a8 8 0 0111.32-11.32l80 80a8 8 0 010 11.32z"/></svg>
          </Link>
        </div>
      </section>
    </>
  );
}
