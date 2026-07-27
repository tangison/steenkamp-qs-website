'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { SITE, SERVICES, IMAGES } from '@/lib/site-data';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

/* ── Constants ──────────────────────────────────────────────── */

const PROJECT_STAGES = [
  'Pre-design / feasibility',
  'Design and tendering',
  'Construction',
  'Post-completion',
  'Dispute or claim',
  'Not sure yet',
] as const;

const enquirySchema = z.object({
  name: z.string().min(2, 'Your name is required (at least 2 characters)'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  projectType: z.string().min(1, 'Please select a project type'),
  projectStage: z.string().min(1, 'Please select a project stage'),
  message: z.string().min(10, 'Please describe your project needs (at least 10 characters)'),
  consent: z.literal(true, {
    message: 'You must consent before submitting',
  }),
  honeypot: z.string().max(0),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

/* ── Windhoek Location Artifact ────────────────────────────── */

function WindhoekArtifact() {
  return (
    <div className="animate-masked-reveal-up stagger-2">
      {/* Coordinate reference */}
      <div className="flex items-baseline gap-3 mb-4">
        <span className="sqs-coordinate">S22°34′ E17°05′</span>
        <span className="sqs-coordinate" aria-hidden="true">—</span>
        <span className="sqs-coordinate">{SITE.location.region}</span>
      </div>

      {/* Typographic city layout with datum lines */}
      <div className="space-y-0">
        <div className="datum-line pl-4 py-3">
          <h2 className="text-sqs-white text-left">{SITE.location.city}</h2>
        </div>
        <div className="datum-line pl-4 py-3">
          <p className="text-sqs-concrete/80 text-left tracking-[0.06em] text-base font-medium">
            {SITE.location.country}
          </p>
        </div>
      </div>

      {/* Scale ticks — surveyor reference */}
      <div className="mt-4" aria-hidden="true">
        <div className="scale-ticks">
          <span className="tick tick-major" style={{ width: '2px' }} />
          <span className="tick tick-minor" style={{ width: '1px' }} />
          <span className="tick tick-minor" style={{ width: '1px' }} />
          <span className="tick tick-mid" style={{ width: '1px' }} />
          <span className="tick tick-minor" style={{ width: '1px' }} />
          <span className="tick tick-minor" style={{ width: '1px' }} />
          <span className="tick tick-major" style={{ width: '2px' }} />
          <span className="tick tick-minor" style={{ width: '1px' }} />
          <span className="tick tick-minor" style={{ width: '1px' }} />
          <span className="tick tick-mid" style={{ width: '1px' }} />
          <span className="tick tick-minor" style={{ width: '1px' }} />
          <span className="tick tick-minor" style={{ width: '1px' }} />
          <span className="tick tick-major" style={{ width: '2px' }} />
        </div>
        <div className="flex justify-between mt-1">
          <span className="sqs-coordinate text-[10px]">0</span>
          <span className="sqs-coordinate text-[10px]">50</span>
          <span className="sqs-coordinate text-[10px]">100 km</span>
        </div>
      </div>

      {/* Contact details — verified only from SITE.contact */}
      <div className="mt-6 space-y-3">
        <div className="measurement-line mb-4" />

        <div className="datum-line pl-4">
          <p className="sqs-label text-sqs-green mb-1">Telephone</p>
          <a
            href={`tel:${SITE.contact.phone}`}
            className="text-sqs-white text-left hover:text-sqs-green transition-colors duration-200 inline-block min-h-[44px] flex items-center"
          >
            {SITE.contact.phone}
          </a>
        </div>

        <div className="datum-line pl-4">
          <p className="sqs-label text-sqs-green mb-1">Email</p>
          <a
            href={`mailto:${SITE.contact.email}`}
            className="text-sqs-white text-left hover:text-sqs-green transition-colors duration-200 inline-block min-h-[44px] flex items-center"
          >
            {SITE.contact.email}
          </a>
        </div>

        {/* Address notice — truthful */}
        <div className="datum-line pl-4">
          <p className="sqs-label text-sqs-concrete/60 mb-1">Street address</p>
          <p className="text-sqs-concrete/60 text-xs text-left">
            Pending client confirmation — not yet published
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Logo Display (responsive) ──────────────────────────────── */

function LogoDisplay() {
  return (
    <div className="animate-masked-reveal-up stagger-1" aria-label={SITE.legalName}>
      {/* Desktop: full lockup */}
      <div className="hidden lg:block">
        <img
          src="/brand/logo-lockup-light.svg"
          alt={SITE.legalName}
          className="h-10 w-auto"
        />
      </div>
      {/* Mobile: mark only */}
      <div className="block lg:hidden">
        <img
          src="/brand/mark-light.svg"
          alt={`${SITE.shortName} mark`}
          className="h-8 w-auto"
        />
      </div>
    </div>
  );
}

/* ── Form Success State ─────────────────────────────────────── */

function FormSuccess({ onReset }: { onReset: () => void }) {
  return (
    <div className="animate-masked-reveal-down">
      <div className="measurement-line mb-6" />
      <div className="flex items-center gap-3 mb-4">
        <div className="w-2 h-2 rounded-full bg-sqs-green animate-pulse" aria-hidden="true" />
        <span className="sqs-label text-sqs-green">Simulated delivery</span>
      </div>

      <h2 className="text-sqs-charcoal text-left mb-4">
        Simulated submission received
      </h2>

      <p className="text-sqs-ink-soft mb-4 text-left">
        This confirmation is simulated. No data has been transmitted, stored
        or forwarded to {SITE.legalName}. In a production deployment,
        your enquiry would be delivered securely to the practice for review.
      </p>

      <p className="text-sqs-concrete text-xs mb-6 text-left">
        For real enquiries in the interim, contact {SITE.shortName} directly
        at{' '}
        <a
          href={`mailto:${SITE.contact.email}`}
          className="text-sqs-ink-soft hover:text-sqs-green transition-colors duration-200 underline underline-offset-4"
        >
          {SITE.contact.email}
        </a>
        {' '}or{' '}
        <a
          href={`tel:${SITE.contact.phone}`}
          className="text-sqs-ink-soft hover:text-sqs-green transition-colors duration-200 underline underline-offset-4"
        >
          {SITE.contact.phone}
        </a>
        .
      </p>

      <div className="measurement-line mb-6" />
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onReset}
          className="sqs-btn-press text-sqs-charcoal font-semibold text-xs px-5 py-3 min-h-[44px] rounded-sqs-pill bg-sqs-green hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap"
        >
          Submit another enquiry
        </button>
        <Link
          href="/services"
          className="text-sqs-ink-soft text-xs font-medium underline underline-offset-4 hover:text-sqs-green transition-colors duration-200 min-h-[44px] flex items-center"
        >
          View our services
        </Link>
      </div>
    </div>
  );
}

/* ── Main Component ─────────────────────────────────────────── */

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      projectType: '',
      projectStage: '',
      message: '',
      consent: false as unknown as true,
      honeypot: '',
    },
  });

  const onSubmit = async (_data: EnquiryFormValues) => {
    setSubmitError(null);
    setIsSubmitting(true);
    // DEMO MODE: no data is transmitted or stored
    // Simulate a brief network delay for realistic UX feedback
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setSubmitError(null);
    form.reset();
  };

  return (
    <section className="min-h-[100dvh] flex flex-col">
      {/* ── Split visual opening ─────────────────────────────── */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2">

        {/* ── Left side: Image + location artifact ───────────── */}
        <div className="relative sqs-surface-charcoal flex flex-col min-h-[320px] lg:min-h-full">
          {/* Background image */}
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src={IMAGES.contactCta.src}
              alt={IMAGES.contactCta.alt}
              width={IMAGES.contactCta.width}
              height={IMAGES.contactCta.height}
              className="object-cover w-full h-full opacity-40"
              priority
            />
          </div>

          {/* Overlay gradient for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-sqs-charcoal/80 via-sqs-charcoal/70 to-sqs-charcoal/95 lg:bg-gradient-to-r lg:from-sqs-charcoal/40 lg:via-sqs-charcoal/60 lg:to-sqs-charcoal/95" />

          {/* Content layer */}
          <div className="relative z-10 flex flex-col px-5 md:px-8 lg:px-12 xl:px-20 py-8 md:py-12 lg:py-18">
            {/* Logo */}
            <div className="mb-8 lg:mb-12">
              <LogoDisplay />
            </div>

            {/* Section coordinate */}
            <p className="sqs-coordinate mb-2 animate-masked-reveal-up">Section C‑01</p>

            {/* Eyebrow */}
            <p className="sqs-label text-sqs-green mb-4 animate-masked-reveal-up stagger-1">
              Contact
            </p>

            {/* Heading */}
            <h1 className="text-sqs-white text-left mb-6 animate-masked-reveal-up stagger-2">
              Get in touch
            </h1>

            {/* Lead text */}
            <p className="text-sqs-concrete/80 text-left leading-relaxed max-w-[var(--measure)] mb-8 animate-masked-reveal-up stagger-3">
              Independent quantity surveying that protects your investment.
              Reach out to discuss your project needs.
            </p>

            {/* Windhoek location artifact */}
            <WindhoekArtifact />

            {/* Professional registration */}
            <div className="mt-6 animate-masked-reveal-up stagger-4">
              <div className="measurement-line mb-4" />
              <div className="datum-line pl-4">
                <p className="sqs-label text-sqs-concrete/60 mb-1">Registration</p>
                <p className="text-sqs-concrete/60 text-xs text-left">
                  {SITE.registrationClaim}
                </p>
              </div>
            </div>

            {/* Bottom measurement line */}
            <div className="mt-auto pt-8">
              <div className="measurement-line" />
              <p className="sqs-coordinate mt-2 text-[10px]">Datum RL 0.00</p>
            </div>
          </div>
        </div>

        {/* ── Right side: Form surface (sqs-surface-green) ──── */}
        <div className="sqs-surface-green flex flex-col">
          <div className="px-5 md:px-8 lg:px-12 xl:px-20 py-8 md:py-12 lg:py-18 flex-1">
            {/* Section coordinate */}
            <p className="sqs-coordinate mb-2 animate-masked-reveal-down">
              Section C‑02
            </p>

            {/* Measurement line */}
            <div className="measurement-line mb-6 animate-masked-reveal-down" />

            {/* Form heading */}
            <p className="sqs-label text-sqs-charcoal mb-2 animate-masked-reveal-down stagger-1">
              Project enquiry
            </p>

            {/* Demo notice — truthful */}
            <p className="text-sqs-charcoal/70 text-xs mb-6 animate-masked-reveal-down stagger-2 text-left">
              This is a demo form. No data will be transmitted or stored.
            </p>

            {/* Honeypot — hidden from humans, visible to bots */}
            <div className="absolute opacity-0 h-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="contact-honeypot">Do not fill this field</label>
              <input
                id="contact-honeypot"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...form.register('honeypot')}
              />
            </div>

            {/* Error state banner */}
            {submitError && (
              <div
                role="alert"
                className="bg-destructive/10 border border-destructive/30 text-destructive text-sm p-4 rounded-sqs-md mb-6 animate-masked-reveal-down"
              >
                <p className="text-left">{submitError}</p>
              </div>
            )}

            {submitted ? (
              <FormSuccess onReset={resetForm} />
            ) : (
              /* ── Enquiry form ─────────────────────────────── */
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-5 animate-masked-reveal-down stagger-3"
                  noValidate
                >
                  {/* Name */}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="sqs-label text-sqs-charcoal/70">
                          Your name
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Full name"
                            {...field}
                            aria-required="true"
                            className="bg-sqs-white/90 border-sqs-charcoal/14 text-sqs-charcoal placeholder:text-sqs-charcoal/40 focus-visible:border-sqs-charcoal focus-visible:ring-sqs-charcoal/50 min-h-[44px]"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Email and Phone — side by side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="sqs-label text-sqs-charcoal/70">
                            Email address
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="you@example.com"
                              {...field}
                              aria-required="true"
                              className="bg-sqs-white/90 border-sqs-charcoal/14 text-sqs-charcoal placeholder:text-sqs-charcoal/40 focus-visible:border-sqs-charcoal focus-visible:ring-sqs-charcoal/50 min-h-[44px]"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="sqs-label text-sqs-charcoal/70">
                            Phone <span className="normal-case tracking-normal font-normal">(optional)</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              placeholder="+264 ..."
                              {...field}
                              className="bg-sqs-white/90 border-sqs-charcoal/14 text-sqs-charcoal placeholder:text-sqs-charcoal/40 focus-visible:border-sqs-charcoal focus-visible:ring-sqs-charcoal/50 min-h-[44px]"
                            />
                          </FormControl>
                          <FormDescription className="text-sqs-charcoal/40 text-xs">
                            Namibian or international format
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Project Type — from SERVICES */}
                  <FormField
                    control={form.control}
                    name="projectType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="sqs-label text-sqs-charcoal/70">
                          Project type
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger
                              className="bg-sqs-white/90 border-sqs-charcoal/14 text-sqs-charcoal w-full focus-visible:border-sqs-charcoal focus-visible:ring-sqs-charcoal/50 min-h-[44px]"
                              aria-required="true"
                            >
                              <SelectValue placeholder="Select project type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {SERVICES.map((service) => (
                              <SelectItem key={service.slug} value={service.name}>
                                {service.name}
                              </SelectItem>
                            ))}
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Project Stage */}
                  <FormField
                    control={form.control}
                    name="projectStage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="sqs-label text-sqs-charcoal/70">
                          Project stage
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger
                              className="bg-sqs-white/90 border-sqs-charcoal/14 text-sqs-charcoal w-full focus-visible:border-sqs-charcoal focus-visible:ring-sqs-charcoal/50 min-h-[44px]"
                              aria-required="true"
                            >
                              <SelectValue placeholder="Select project stage" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {PROJECT_STAGES.map((stage) => (
                              <SelectItem key={stage} value={stage}>
                                {stage}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Message */}
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="sqs-label text-sqs-charcoal/70">
                          Project description
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe your project, scope, timeline and any specific concerns..."
                            rows={5}
                            {...field}
                            aria-required="true"
                            className="bg-sqs-white/90 border-sqs-charcoal/14 text-sqs-charcoal placeholder:text-sqs-charcoal/40 focus-visible:border-sqs-charcoal focus-visible:ring-sqs-charcoal/50 min-h-[120px]"
                          />
                        </FormControl>
                        <FormDescription className="text-sqs-charcoal/40 text-xs">
                          Include location, approximate budget and key dates if known
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Consent checkbox */}
                  <FormField
                    control={form.control}
                    name="consent"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start gap-3">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-1 border-sqs-charcoal/14 data-[state=checked]:bg-sqs-charcoal data-[state=checked]:text-sqs-white data-[state=checked]:border-sqs-charcoal min-w-[20px] min-h-[20px]"
                            aria-required="true"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sqs-charcoal/70 text-xs font-medium cursor-pointer">
                            I understand this is a client demo website. No personal
                            data will be transmitted, stored or processed.
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

                  {/* Measurement line divider */}
                  <div className="measurement-line" />

                  {/* Coordinate reference */}
                  <p className="sqs-coordinate text-[10px]">C‑02 / Submit</p>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="sqs-btn-press sqs-green-glow bg-sqs-charcoal text-sqs-white font-semibold text-xs px-6 py-3 min-h-[44px] rounded-sqs-pill hover:bg-sqs-ink transition-all duration-200 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed tracking-[0.04em]"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg
                          className="animate-spin h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Processing…
                      </span>
                    ) : (
                      'Submit enquiry'
                    )}
                  </button>
                </form>
              </Form>
            )}

            {/* Bottom datum for right side */}
            <div className="mt-auto pt-8">
              <div className="measurement-line" />
              <p className="sqs-coordinate mt-2 text-[10px]">Datum RL 0.00</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
