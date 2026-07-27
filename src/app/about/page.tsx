import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { SITE, IMAGES } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'About — Principled oversight. Clear decisions.',
  description:
    'Steenkamp Quantity Surveyors is a registered practice in Windhoek, Namibia, built on integrity, trust and stewardship. Independent quantity surveying and calm financial oversight for construction projects.',
  openGraph: {
    title: 'About — Steenkamp Quantity Surveyors',
    description:
      'Principled oversight. Clear decisions. A registered Windhoek practice built on integrity, trust and stewardship.',
    url: 'https://steenkampqs.com/about',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <article className="min-h-[100dvh]">
      {/* ── Hero ────────────────────────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Text column */}
            <div className="lg:col-span-7">
              <p className="sqs-label text-sqs-green mb-4">
                {SITE.positioning.eyebrow}
              </p>
              <h1 className="text-sqs-ink mb-6">
                Principled oversight. Clear decisions.
              </h1>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">
                Steenkamp Quantity Surveyors is a registered quantity surveying
                practice located in Windhoek, Namibia. Founded in{' '}
                {SITE.founded}, the practice exists to give building projects the
                financial clarity and contractual structure they need to succeed.
                That work is built on four principles that shape every estimate,
                valuation and recommendation: independent judgement, integrity,
                stewardship and trust.
              </p>
              <p className="text-sqs-ink-soft leading-relaxed mb-8">
                Construction projects carry real financial risk. Costs shift,
                scopes change and the contractual framework must hold under
                pressure. SQS provides calm, systematic oversight so that
                clients, contractors and stakeholders can make decisions on the
                basis of verified information, not assumption. The practice does
                not claim scale it does not have. It claims precision,
                independence and the discipline that comes from professional
                registration and regulatory accountability.
              </p>
              <Link
                href="/contact"
                className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap inline-block"
              >
                Book a consultation
              </Link>
            </div>

            {/* Image column */}
            <div className="lg:col-span-5 lg:mt-8">
              <div className="datum-line pl-6">
                <Image
                  src={IMAGES.about.src}
                  alt={IMAGES.about.alt}
                  width={IMAGES.about.width}
                  height={IMAGES.about.height}
                  loading="lazy"
                  className="w-full h-auto rounded-sqs-md object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Measurement line ───────────────────────────── */}
      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      {/* ── Values ─────────────────────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <h2 className="text-sqs-ink mb-12">What guides the practice</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Integrity */}
            <div className="datum-line pl-6">
              <h3 className="text-sqs-green sqs-label mb-3">Integrity</h3>
              <p className="text-sqs-ink-soft leading-relaxed">
                Integrity means that cost advice, valuations and contractual
                recommendations reflect the facts as they are, not as any party
                might prefer them. SQS does not adjust a measurement to suit a
                client or dilute a finding to avoid friction. The practice
                reports what the numbers show and what the contract requires.
                That independence is the foundation on which every other
                professional relationship is built. When a quantity surveyor
                can be relied upon to present accurate information without
                favour, the project gains a shared reference point that reduces
                suspicion and shortens dispute.
              </p>
            </div>

            {/* Trust */}
            <div className="datum-line pl-6">
              <h3 className="text-sqs-green sqs-label mb-3">Trust</h3>
              <p className="text-sqs-ink-soft leading-relaxed">
                Trust in construction is earned through consistent, transparent
                conduct over the course of a project. It is not claimed in a
                proposal or assumed at the start. SQS builds trust by setting
                clear expectations, communicating progress honestly and ensuring
                that every financial milestone is verified before it is
                reported. Clients and contractors who work with SQS know that
                cost information will be accurate, timelines will be tracked
                and contractual obligations will be administered with
                impartiality. Trust is the practical result of doing the work
                correctly, not a marketing statement appended to it.
              </p>
            </div>

            {/* Stewardship */}
            <div className="datum-line pl-6">
              <h3 className="text-sqs-green sqs-label mb-3">Stewardship</h3>
              <p className="text-sqs-ink-soft leading-relaxed">
                Stewardship is the principle that acknowledges a quantity
                surveyor does not simply manage numbers but safeguards a
                client&apos;s investment. Construction budgets represent real
                commitments of capital and the professional responsible for cost
                control must treat that responsibility with the same care the
                client would apply directly. SQS approaches cost planning,
                measurement and final account agreement as acts of stewardship
                on behalf of the project and its stakeholders. The practice
                takes seriously the obligation to prevent unnecessary waste,
                contain financial risk and deliver project outcomes that meet
                the budget commitments made at inception.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Measurement line ───────────────────────────── */}
      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      {/* ── Practice and people ────────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Practice details */}
            <div className="lg:col-span-7 datum-line pl-6">
              <p className="sqs-label text-sqs-green mb-4">The practice</p>
              <h2 className="text-sqs-ink mb-6">Registered and accountable</h2>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">
                Steenkamp Quantity Surveyors is {SITE.registrationClaim} This
                registration means the practice operates under professional
                standards set by the regulatory bodies governing quantity
                surveying in Namibia. It also means that every cost estimate,
                bill of quantities, tender evaluation and final account prepared
                by the practice meets the measurement and reporting standards
                those bodies require.
              </p>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">
                Registration is not a ceremonial detail. It is the mechanism by
                which clients, contractors and the wider construction industry
                can verify that the professional advice they receive has been
                prepared by someone subject to regulatory oversight and
                disciplinary standards. For SQS, that accountability is part of
                the value delivered. The practice was established in{' '}
                {SITE.founded} in {SITE.location.city}, {SITE.location.country}
                , and has operated from Windhoek since that time, providing
                quantity surveying, project management, contractor assistance
                and dispute resolution services to clients in the building
                construction sector.
              </p>
            </div>

            {/* People column */}
            <div className="lg:col-span-5 bg-sqs-ink rounded-sqs-md p-6 lg:p-8 flex flex-col justify-center">
              <p className="sqs-label text-sqs-green mb-4">People</p>
              <h3 className="text-sqs-white mb-3">Ewald Steenkamp</h3>
              <p className="text-sqs-concrete leading-relaxed text-xs mb-4">
                Quantity Surveyor + Project Manager
              </p>
              <p className="text-sqs-concrete/80 leading-relaxed">
                Ewald Steenkamp provides the quantity surveying and project
                management services that SQS delivers. His professional role
                and the practice&apos;s registration are the verified facts
                available for publication. Additional biographical detail,
                formal qualifications and professional registrations will be
                included after client approval and verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Measurement line ───────────────────────────── */}
      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      {/* ── Closing CTA ───────────────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="bg-sqs-ink rounded-sqs-md p-8 lg:p-12 text-center">
            <h2 className="text-sqs-white mb-4">
              Need principled cost oversight?
            </h2>
            <p className="text-sqs-concrete leading-relaxed max-max-w-[43rem] mx-auto mb-8">
              Whether your project is at feasibility, mid-construction or facing
              a contractual dispute, SQS provides the independent financial and
              contractual analysis that protects your position and clarifies
              your next step. Contact the practice to discuss your project
              requirements.
            </p>
            <Link
              href="/contact"
              className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap inline-block"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
