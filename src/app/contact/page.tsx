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

const PROJECT_TYPES = [
  'Residential',
  'Commercial',
  'Industrial',
  'Institutional',
  'Civil infrastructure',
  'Other',
] as const;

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
  honeypot: z.string().max(0), // hidden anti-spam field
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    setIsSubmitting(true);
    // DEMO MODE: no data is transmitted or stored
    // Simulate a brief network delay for realistic UX
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section className="min-h-[100dvh] flex flex-col">
      {/* Hero image */}
      <div className="relative w-full aspect-[16/9] md:aspect-[2/1] overflow-hidden">
        <Image
          src={IMAGES.contactCta.src}
          alt={IMAGES.contactCta.alt}
          width={IMAGES.contactCta.width}
          height={IMAGES.contactCta.height}
          className="object-cover w-full h-full"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-sqs-ink/60" />
        <div className="absolute inset-0 flex items-center justify-center px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="max-max-w-[43rem] text-center">
            <p className="sqs-label text-sqs-green mb-3">Contact</p>
            <h1 className="text-sqs-white mb-4">Get in touch</h1>
            <p className="text-sqs-concrete max-max-w-[43rem] mx-auto">
              Independent quantity surveying that protects your investment.
              Reach out to discuss your project needs.
            </p>
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 px-5 md:px-8 lg:px-12 xl:px-20 py-18 md:py-24 lg:py-36">
        <div className="max-w-full max-w-[90rem] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Contact info column */}
            <div className="lg:col-span-2">
              <div className="measurement-line mb-6" />
              <p className="sqs-label text-sqs-green mb-4">Verified contact</p>

              <div className="space-y-6">
                <div className="datum-line pl-6">
                  <h2 className="text-lg text-sqs-ink mb-2">{SITE.legalName}</h2>
                  <p className="text-sqs-ink-soft">
                    Registered Quantity Surveying practice
                  </p>
                </div>

                <div className="datum-line pl-6 space-y-4">
                  <div>
                    <p className="sqs-label text-sqs-concrete mb-1">Location</p>
                    <p className="text-sqs-ink">{SITE.location.city}, {SITE.location.country}</p>
                    <p className="text-sqs-concrete text-xs mt-1">
                      Street address pending client confirmation
                    </p>
                  </div>

                  <div>
                    <p className="sqs-label text-sqs-concrete mb-1">Telephone</p>
                    <a
                      href={`tel:${SITE.contact.phone}`}
                      className="text-sqs-ink hover:text-sqs-green transition-colors duration-200"
                    >
                      {SITE.contact.phone}
                    </a>
                  </div>

                  <div>
                    <p className="sqs-label text-sqs-concrete mb-1">Email</p>
                    <a
                      href={`mailto:${SITE.contact.email}`}
                      className="text-sqs-ink hover:text-sqs-green transition-colors duration-200"
                    >
                      {SITE.contact.email}
                    </a>
                  </div>

                  <div>
                    <p className="sqs-label text-sqs-concrete mb-1">Professional registration</p>
                    <p className="text-sqs-ink-soft text-xs">
                      {SITE.registrationClaim}
                    </p>
                  </div>
                </div>

                {/* Social links */}
                <div className="datum-line pl-6">
                  <p className="sqs-label text-sqs-concrete mb-3">Online</p>
                  <div className="flex gap-4">
                    <a
                      href={SITE.contact.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sqs-ink-soft hover:text-sqs-green transition-colors duration-200 text-xs font-medium"
                    >
                      Facebook
                    </a>
                    <a
                      href={SITE.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sqs-ink-soft hover:text-sqs-green transition-colors duration-200 text-xs font-medium"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Form column */}
            <div className="lg:col-span-3">
              {submitted ? (
                /* ── DEMO SUCCESS STATE ── */
                <div className="bg-white border border-border rounded-lg p-6 md:p-8">
                  <div className="measurement-line mb-6" />
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-2 h-2 rounded-full bg-sqs-green" aria-hidden="true" />
                    <span className="sqs-label text-sqs-green">Received</span>
                  </div>

                  <h2 className="text-lg text-sqs-ink mb-4">
                    Your enquiry has been received.
                  </h2>

                  <p className="text-sqs-ink-soft mb-4">
                    This is a client demo. No data has been transmitted, stored
                    or forwarded to {SITE.legalName}. In a production deployment,
                    your enquiry would be delivered securely to the practice and
                    acknowledged within two business days.
                  </p>

                  <p className="text-sqs-concrete text-xs mb-6">
                    For real enquiries in the interim, contact {SITE.shortName} directly
                    at {SITE.contact.email} or {SITE.contact.phone}.
                  </p>

                  <div className="measurement-line mb-6" />
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        form.reset();
                      }}
                      className="text-sqs-ink-soft text-xs font-medium underline underline-offset-4 hover:text-sqs-green transition-colors duration-200"
                    >
                      Submit another enquiry
                    </button>
                    <Link
                      href="/services"
                      className="text-sqs-ink-soft text-xs font-medium underline underline-offset-4 hover:text-sqs-green transition-colors duration-200"
                    >
                      View our services
                    </Link>
                  </div>
                </div>
              ) : (
                /* ── ENQUIRY FORM ── */
                <div className="bg-white border border-border rounded-lg p-6 md:p-8">
                  <div className="measurement-line mb-6" />
                  <p className="sqs-label text-sqs-green mb-2">Project enquiry</p>
                  <p className="text-sqs-ink-soft text-xs mb-6">
                    This is a demo form. No data will be transmitted or stored.
                  </p>

                  {/* Honeypot: hidden from humans, visible to bots */}
                  <div className="absolute opacity-0 h-0 overflow-hidden" aria-hidden="true">
                    <label htmlFor="honeypot">Do not fill this field</label>
                    <input
                      id="honeypot"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...form.register('honeypot')}
                    />
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
                      {/* Name */}
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="sqs-label text-sqs-concrete">
                              Your name
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Full name"
                                {...field}
                                className="bg-sqs-paper border-sqs-ink/14 text-sqs-ink placeholder:text-sqs-concrete/60 focus-visible:border-sqs-green focus-visible:ring-sqs-green/50"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Email and Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="sqs-label text-sqs-concrete">
                                Email address
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="you@example.com"
                                  {...field}
                                  className="bg-sqs-paper border-sqs-ink/14 text-sqs-ink placeholder:text-sqs-concrete/60 focus-visible:border-sqs-green focus-visible:ring-sqs-green/50"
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
                              <FormLabel className="sqs-label text-sqs-concrete">
                                Phone (optional)
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="tel"
                                  placeholder="+264 ..."
                                  {...field}
                                  className="bg-sqs-paper border-sqs-ink/14 text-sqs-ink placeholder:text-sqs-concrete/60 focus-visible:border-sqs-green focus-visible:ring-sqs-green/50"
                                />
                              </FormControl>
                              <FormDescription className="text-sqs-concrete/60 text-xs">
                                Namibian or international format
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Project Type */}
                      <FormField
                        control={form.control}
                        name="projectType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="sqs-label text-sqs-concrete">
                              Project type
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-sqs-paper border-sqs-ink/14 text-sqs-ink w-full focus-visible:border-sqs-green focus-visible:ring-sqs-green/50">
                                  <SelectValue placeholder="Select project type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {PROJECT_TYPES.map((type) => (
                                  <SelectItem key={type} value={type}>
                                    {type}
                                  </SelectItem>
                                ))}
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
                            <FormLabel className="sqs-label text-sqs-concrete">
                              Project stage
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-sqs-paper border-sqs-ink/14 text-sqs-ink w-full focus-visible:border-sqs-green focus-visible:ring-sqs-green/50">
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
                            <FormLabel className="sqs-label text-sqs-concrete">
                              Project description
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Describe your project, scope, timeline and any specific concerns..."
                                rows={5}
                                {...field}
                                className="bg-sqs-paper border-sqs-ink/14 text-sqs-ink placeholder:text-sqs-concrete/60 focus-visible:border-sqs-green focus-visible:ring-sqs-green/50 min-h-[120px]"
                              />
                            </FormControl>
                            <FormDescription className="text-sqs-concrete/60 text-xs">
                              Include location, approximate budget and key dates if known
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Consent */}
                      <FormField
                        control={form.control}
                        name="consent"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start gap-3">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                className="mt-1 border-sqs-ink/14 data-[state=checked]:bg-sqs-green data-[state=checked]:text-sqs-ink data-[state=checked]:border-sqs-green"
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="text-sqs-ink-soft text-xs font-medium cursor-pointer">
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

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-sqs-green text-sqs-ink font-semibold text-xs px-6 py-3 rounded-[9999px] hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed tracking-[0.04em]"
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
                            Sending...
                          </span>
                        ) : (
                          'Submit enquiry'
                        )}
                      </button>
                    </form>
                  </Form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
