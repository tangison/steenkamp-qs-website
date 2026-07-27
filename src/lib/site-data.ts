// SQS Site Data — Source of truth derived from content/company.json
// Never invent facts not present here

export const SITE = {
  legalName: 'Steenkamp Quantity Surveyors',
  shortName: 'SQS',
  description: 'Registered Quantity Surveying practice located in Windhoek, Namibia.',
  founded: 2019,
  location: {
    city: 'Windhoek',
    region: 'Khomas',
    country: 'Namibia',
    // Street address unresolved — display only city/country until client confirms
  },
  contact: {
    phone: '+264 81 234 1896',
    email: 'ewald@steenkampqs.com',
    website: 'https://steenkampqs.com/',
    facebook: 'https://www.facebook.com/p/Steenkamp-Quantity-Surveyors-100057536825568/',
    linkedin: 'https://na.linkedin.com/company/steenkamp-quantity-surveyors',
  },
  positioning: {
    eyebrow: 'INTEGRITY \u00b7 TRUST \u00b7 STEWARDSHIP',
    headline: 'Clarity in construction.',
    lead: 'Independent quantity surveying that protects your investment, controls costs and brings structure to complex projects in Namibia.',
  },
  values: ['Integrity', 'Trust', 'Stewardship'],
  registrationClaim: 'Registered with and regulated by the Namibia Council of Architects and Quantity Surveyors and the Institute of Namibian Quantity Surveyors.',
} as const;

export const SERVICES = [
  {
    slug: 'quantity-surveying',
    name: 'Quantity Surveying',
    description: 'Cost management for Namibian construction projects, from first estimate to final account.',
    icon: '/icons/quantity-surveying.svg',
    heroImage: '/images/generated/service-quantity-surveying.webp',
    heroImageAlt: 'Architectural plans, scale ruler and material samples arranged for cost planning',
    heroImageWidth: 1536,
    heroImageHeight: 1024,
    capabilities: [
      'Early cost planning',
      'Measurement and bills of quantities',
      'Tender support and evaluation',
      'Cost reporting and financial control',
      'Valuations and final-account support',
    ],
    detail: {
      h1: 'Quantity Surveying',
      lead: 'End-to-end cost management that protects your investment from first estimate to final account.',
      problem: 'Construction costs are inherently uncertain. Without rigorous cost management, projects face budget overruns, payment disputes and financial risk that erode trust between stakeholders.',
      role: 'SQS provides independent, systematic cost control throughout the entire construction lifecycle. From initial feasibility estimates through tender evaluation, progress valuations to final account settlement, we bring the measurement discipline and financial clarity that complex projects demand.',
      stages: ['Cost feasibility and planning', 'Bills of quantities and measurement', 'Tender documentation and evaluation', 'Progress valuation and cost reporting', 'Final account agreement'],
      outcomes: ['Budget transparency from inception', 'Reduced financial risk and disputes', 'Clear payment milestones', 'Independent cost verification', 'Informed project decisions'],
    },
  },
  {
    slug: 'project-management',
    name: 'Project Management',
    description: 'Coordination that keeps Namibian construction projects on time and accountable.',
    icon: '/icons/project-management.svg',
    heroImage: '/images/generated/service-project-management.webp',
    heroImageAlt: 'Two construction professionals reviewing drawings on a Windhoek site',
    heroImageWidth: 1672,
    heroImageHeight: 941,
    capabilities: [
      'Project planning and scheduling',
      'Scope and budget coordination',
      'Contract administration',
      'Progress monitoring and reporting',
      'Stakeholder communication',
    ],
    detail: {
      h1: 'Project Management',
      lead: 'Structured coordination that keeps projects on time, on scope and accountable.',
      problem: 'Complex construction projects involve multiple contractors, shifting scopes, regulatory requirements and time pressures. Without coordinated oversight, delays compound and costs escalate unpredictably.',
      role: 'SQS provides structured project management that aligns scope, schedule, cost and accountability. We coordinate contractors, manage contractual obligations, monitor progress against plan and keep stakeholders informed with clear, honest reporting.',
      stages: ['Project scoping and planning', 'Contractor selection and coordination', 'Progress monitoring against milestones', 'Contract administration and compliance', 'Project completion and handover'],
      outcomes: ['Clear project milestones and timelines', 'Accountability across all parties', 'Early identification of risks', 'Coordinated stakeholder communication', 'Structured project completion'],
    },
  },
  {
    slug: 'contractor-assistance',
    name: 'Contractor Assistance',
    description: 'Commercial and measurement support for contractors delivering in Namibia.',
    icon: '/icons/contractor-assistance.svg',
    heroImage: '/images/generated/service-project-management.webp',
    heroImageAlt: 'Two construction professionals reviewing drawings on a Windhoek site',
    heroImageWidth: 1672,
    heroImageHeight: 941,
    capabilities: [
      'Measurement and quantity support',
      'Tender and bid preparation',
      'Commercial administration',
      'Valuation and payment claims',
      'Variation and claim management',
    ],
    detail: {
      h1: 'Contractor Assistance',
      lead: 'Commercial and measurement support that helps contractors deliver with confidence.',
      problem: 'Contractors face significant commercial risk when measurement, valuation and contractual administration lack rigour. Payment delays, disputed variations and unclear scope can undermine project delivery and profitability.',
      role: 'SQS provides contractors with professional commercial support throughout the construction process. From accurate measurement for tender submissions through progress valuation, variation assessment to final account negotiation, we ensure that commercial matters are handled with precision and fairness.',
      stages: ['Bid and tender measurement support', 'Commercial documentation and administration', 'Progress valuation and payment claims', 'Variation identification and quantification', 'Final account preparation and agreement'],
      outcomes: ['Accurate tender submissions', 'Timely and fair payment claims', 'Clear variation records', 'Reduced commercial disputes', 'Confident project delivery'],
    },
  },
  {
    slug: 'dispute-resolution',
    name: 'Dispute Resolution',
    description: 'Independent guidance for claims and disputes in Namibian construction.',
    icon: '/icons/dispute-resolution.svg',
    heroImage: '/images/generated/service-dispute-resolution.webp',
    heroImageAlt: 'Construction documents arranged for an independent dispute review',
    heroImageWidth: 1672,
    heroImageHeight: 941,
    capabilities: [
      'Contract review and interpretation',
      'Claim assessment and quantification',
      'Independent dispute analysis',
      'Mediation support and facilitation',
      'Expert witness and reporting',
    ],
    detail: {
      h1: 'Dispute Resolution',
      lead: 'Independent guidance for claims, contracts and amicable resolution.',
      problem: 'Construction disputes are costly, time-consuming and can damage professional relationships permanently. When contractual interpretation, payment claims or scope disagreements escalate without independent analysis, resolution becomes protracted and expensive.',
      role: 'SQS provides independent, professional guidance for construction claims, contractual disputes and resolution processes. We assess the facts, quantify the positions, interpret the contract terms and support mediation or adjudication with clear, evidence-based analysis that helps parties reach fair outcomes.',
      stages: ['Contract review and position assessment', 'Claim quantification and documentation', 'Independent analysis and opinion', 'Mediation and negotiation support', 'Resolution and settlement facilitation'],
      outcomes: ['Clear understanding of contractual positions', 'Evidence-based claim assessment', 'Reduced dispute duration', 'Fair and informed resolution', 'Preserved professional relationships'],
    },
  },
] as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services', hasDropdown: true },
  { label: 'Work', href: '/work' },
  { label: 'Contact', href: '/contact' },
] as const;

export const FOOTER_LINKS = {
  explore: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Work', href: '/work' },
    { label: 'Contact', href: '/contact' },
  ],
  services: SERVICES.map(s => ({ label: s.name, href: `/services/${s.slug}` })),
} as const;

export const IMAGES = {
  hero: {
    src: '/images/generated/hero-construction-clarity.webp',
    alt: 'Quantity surveyor reviewing construction drawings at a Windhoek building site',
    width: 1672,
    height: 941,
  },
  about: {
    src: '/images/generated/about-cost-planning.webp',
    alt: 'Hands measuring an architectural plan in a Windhoek studio',
    width: 1536,
    height: 1024,
  },
  contactCta: {
    src: '/images/generated/contact-cta-dusk.webp',
    alt: 'Contemporary Windhoek building entrance at dusk',
    width: 1672,
    height: 941,
  },
} as const;

export type ServiceDetail = (typeof SERVICES)[number];
