// Centralised, single-file content configuration for the Product Video Studio.
// Replace development fallbacks with confirmed studio inputs before launch.
// Never place credentials or private API keys in this file.

export type ServiceId = 'ad' | 'review' | 'unboxing';
export type BookingServiceParam = ServiceId | 'choose';
export type ProductionStyleId = 'presenter' | 'faceless';

export interface StudioMeta {
  /** Clearly marked development placeholder until studio name is confirmed. */
  name: string;
  wordmark: string;
  /** Leave undefined until production domain is confirmed (gates canonical & sitemap). */
  domain?: string;
  isDevelopmentPlaceholder: boolean;
  defaultTitle: string;
  defaultDescription: string;
}

export interface ContactConfig {
  /** International E.164 digits without '+' (e.g. '15551234567'). Leave undefined until verified. */
  whatsappNumber?: string;
  /** Verified business email address. Leave undefined until confirmed. */
  email?: string;
}

export interface SocialProfile {
  platform: string;
  handle: string;
  url: string;
}

export interface WorkItem {
  id: string;
  product: string;
  service: string;
  productionStyle: string;
  platform: string;
  actionLabel: string;
  postUrl: string;
  /** Local cleared cover image path (e.g. '/assets/work-1.webp'). Omit if unavailable. */
  coverImage?: string;
  coverAlt?: string;
}

export interface ServiceItem {
  id: ServiceId;
  title: string;
  description: string;
  bookingValue: ServiceId;
  ctaLabel: string;
}

export interface ProductionStyleItem {
  id: ProductionStyleId;
  title: string;
  summary: string;
  bestFor: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  detail: string;
}

export interface WhyUsEvidence {
  heading: string;
  summary: string;
  image?: string;
  imageAlt?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const studioMeta: StudioMeta = {
  name: 'Product Video Studio (Dev)',
  wordmark: 'STUDIO // DEV',
  domain: undefined,
  isDevelopmentPlaceholder: true,
  defaultTitle: 'Product Video Studio — Show your product in action',
  defaultDescription:
    'We make product ads, hands-on reviews and unboxings with on-camera presenters, faceless storytelling and AI-assisted visuals.',
};

export const contact: ContactConfig = {
  whatsappNumber: undefined,
  email: undefined,
};

export const socialProfiles: SocialProfile[] = [];

export const workItems: WorkItem[] = [];

export const heroContent = {
  label: 'Product video studio',
  headline: 'Show your product in action.',
  supportingLine:
    'We make product ads, hands-on reviews and unboxings with on-camera presenters, faceless storytelling and AI-assisted visuals.',
  primaryCtaLabel: 'Explore our work',
  fallbackPrimaryCtaLabel: 'Explore services',
  secondaryCtaLabel: 'Start a project',
};

export const studioIntro = {
  heading: 'Built around what buyers need to see',
  body: 'We plan each video around what your customer needs to see, from the first look inside the box to the detail that makes the product useful.',
};

export const services: ServiceItem[] = [
  {
    id: 'ad',
    title: 'Product ads',
    description:
      'A short commercial built around one product benefit and a clear call to action.',
    bookingValue: 'ad',
    ctaLabel: 'Request product ad',
  },
  {
    id: 'review',
    title: 'Product reviews',
    description:
      'A demonstration of how the product works, with close-ups of the features that matter.',
    bookingValue: 'review',
    ctaLabel: 'Request product review',
  },
  {
    id: 'unboxing',
    title: 'Unboxing',
    description:
      'A first look at packaging, contents, setup and product details.',
    bookingValue: 'unboxing',
    ctaLabel: 'Request unboxing',
  },
];

export const productionStyles: ProductionStyleItem[] = [
  {
    id: 'presenter',
    title: 'Presenter-led',
    summary:
      'An on-camera presenter demonstrates the product, speaks directly to camera and walks through real use.',
    bestFor: 'Trust-building reviews, guided demos and founder or creator-style ads.',
  },
  {
    id: 'faceless',
    title: 'Faceless',
    summary:
      'Hands-on tabletop cinematography, macro close-ups, clear pacing and captions or voiceover with the product as the sole focus.',
    bestFor: 'Clean unboxing sequences, tactile feature highlights and evergreen ad cuts.',
  },
];

export const aiAssistanceNote = {
  heading: 'AI-assisted visuals & voice',
  body: 'AI-assisted settings, cleanups, voice or visual treatments can complement either presenter-led or faceless production when agreed in scope. We never imply that synthetic presenters have personally tested a product.',
};

export const processSteps: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Brief',
    detail: 'Share your product, target format and what the video needs to show.',
  },
  {
    stepNumber: '02',
    title: 'Agree scope & quote',
    detail: 'Confirm deliverables, timeline, usage and pricing directly before work starts.',
  },
  {
    stepNumber: '03',
    title: 'Plan shots & script',
    detail: 'Lock key angles, talking points and physical sample shipping details if needed.',
  },
  {
    stepNumber: '04',
    title: 'Produce',
    detail: 'Film, light and edit the agreed treatment with clean product focus.',
  },
  {
    stepNumber: '05',
    title: 'Review',
    detail: 'Check the cut against the agreed brief and request scoped refinements.',
  },
  {
    stepNumber: '06',
    title: 'Deliver',
    detail: 'Receive final exports ready for your social channels and ad placements.',
  },
];

/** Leave undefined until real comparison/BTS evidence is cleared for launch. */
export const whyUsEvidence: WhyUsEvidence | undefined = undefined;

export const faqs: FaqItem[] = [
  {
    question: 'How is pricing determined?',
    answer:
      'Pricing depends on the video type, production style, number of deliverables and any custom visual treatments. Scope and cost are agreed upfront in conversation before production begins.',
  },
  {
    question: 'What is the typical turnaround?',
    answer:
      'Timelines vary based on scope, sample shipping and review rounds. A target delivery schedule is confirmed once your brief and scope are agreed.',
  },
  {
    question: 'Do we need to ship physical product samples?',
    answer:
      'For hands-on reviews, unboxings and filmed product ads, yes—shipping details are shared once scope is agreed. Digital or AI-assisted concept treatments may not require physical shipping.',
  },
  {
    question: 'How do you use AI-assisted visuals?',
    answer:
      'AI tools can support background environments, voiceover or visual treatments alongside real product capture. We never present synthetic visuals as real hands-on product testing.',
  },
  {
    question: 'How are revisions handled?',
    answer:
      'Revision rounds are agreed in the project scope so feedback stays focused on pacing, captions and agreed shot coverage.',
  },
  {
    question: 'What final formats do we receive?',
    answer:
      'Exports are delivered in the aspect ratios agreed in your brief—typically 9:16 vertical for reels/shorts, with 16:9 or 4:5 options when scoped.',
  },
];

export const closingCta = {
  heading: 'What are you launching?',
  primaryActionLabel: 'Start a project',
};

export const privacyInfo = {
  heading: 'Privacy & contact data',
  intro:
    'This website is static and does not store personal enquiry details in cookies, browser storage, analytics or a backend database.',
};
