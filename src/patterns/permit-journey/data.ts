/**
 * Synthetic demo data for the Permit Journey pattern.
 *
 * Everything here is invented for documentation and testing: no real people,
 * no real municipality or government body, no live service calls. Names,
 * reference numbers and fees are deliberately generic and clearly fictional.
 * Replace this module with your own content source when adapting the pattern.
 */

export type ServiceStatus = 'available' | 'paused' | 'draft';

export interface ServiceListing {
  id: string;
  name: string;
  description: string;
  category: CategoryId;
  /** Extra words folded into the discovery demo's client-side match. */
  keywords: string[];
  status: ServiceStatus;
  /** Whole-currency demo amount; payment is out of scope for the pattern. */
  feeAmount: number;
  processingTime: string;
}

export type CategoryId = 'building' | 'business' | 'events' | 'environment' | 'mobility';

export const categories: ReadonlyArray<{ id: CategoryId; label: string }> = [
  { id: 'building', label: 'Building and renovation' },
  { id: 'business', label: 'Business and trading' },
  { id: 'events', label: 'Events and gatherings' },
  { id: 'environment', label: 'Environment and waste' },
  { id: 'mobility', label: 'Streets and mobility' },
];

export const categoryLabel = (id: CategoryId): string => categories.find((c) => c.id === id)?.label ?? id;

/**
 * A second, deliberately very long string to check wrapping and 320px reflow.
 */
export const services: ReadonlyArray<ServiceListing> = [
  {
    id: 'permit-shed',
    name: 'Garden shed and small outbuilding permit',
    description: 'Permission to build a shed, greenhouse or other small outbuilding in a residential garden.',
    category: 'building',
    keywords: ['construction', 'backyard', 'structure'],
    status: 'available',
    feeAmount: 40,
    processingTime: 'Up to 20 working days',
  },
  {
    id: 'permit-facade',
    name: 'Facade alteration permit',
    description: 'Changes to the outside face of a building: repainting, new cladding, window openings.',
    category: 'building',
    keywords: ['paint', 'windows', 'exterior'],
    status: 'available',
    feeAmount: 65,
    processingTime: 'Up to 30 working days',
  },
  {
    id: 'permit-market-stall',
    name: 'Market stall trading permit',
    description: 'A seasonal or annual permit to trade from a stall on a public market square.',
    category: 'business',
    keywords: ['vendor', 'stall', 'season'],
    status: 'available',
    feeAmount: 25,
    processingTime: 'Up to 10 working days',
  },
  {
    id: 'permit-street-table',
    name: 'Street furniture for cafés',
    description: 'Permission to place tables, chairs or planters on the pavement in front of a food business.',
    category: 'business',
    keywords: ['terrace', 'seating', 'pavement'],
    status: 'available',
    feeAmount: 30,
    processingTime: 'Up to 15 working days',
  },
  {
    id: 'permit-street-party',
    name: 'Street party and neighbourhood event permit',
    description: 'Closing a residential street for a neighbourhood celebration, with road-safety conditions attached.',
    category: 'events',
    keywords: ['closure', 'party', 'neighbourhood'],
    status: 'available',
    feeAmount: 0,
    processingTime: 'Up to 8 working days',
  },
  {
    id: 'permit-tree-work',
    name: 'Tree felling and pruning permit',
    description: 'Permission to fell or heavily prune a tree protected by the local tree register.',
    category: 'environment',
    keywords: ['tree', 'pruning', 'felling'],
    status: 'paused',
    feeAmount: 20,
    processingTime: 'Up to 25 working days',
  },
  {
    id: 'permit-skipping',
    name: 'Skip and building-waste container permit',
    description: 'Placing a waste container on the street during building or clearance work.',
    category: 'environment',
    keywords: ['skip', 'waste', 'container'],
    status: 'available',
    feeAmount: 15,
    processingTime: 'Up to 5 working days',
  },
  {
    id: 'permit-street-closure',
    name: 'Temporary road closure for utility works',
    description:
      'Closing a road, footway or parking bay for scheduled utility or construction works, including the very long descriptive case used to check that titles and controls wrap without clipping at narrow widths.',
    category: 'mobility',
    keywords: ['roadworks', 'closure', 'diversion'],
    status: 'available',
    feeAmount: 55,
    processingTime: 'Up to 12 working days',
  },
];

export const statusLabel: Record<ServiceStatus, string> = {
  available: 'Available',
  paused: 'Paused',
  draft: 'In preparation',
};

/** Looks one listing up by id (undefined when the id is unknown). */
export const serviceById = (id: string): ServiceListing | undefined => services.find((s) => s.id === id);

/** Static demo eligibility options; a real journey would fetch these. */

export const eligibilityOptions: ReadonlyArray<{ id: string; label: string }> = [
  { id: 'any', label: 'Any applicant' },
  { id: 'resident', label: 'Local residents' },
  { id: 'business', label: 'Registered businesses' },
  { id: 'association', label: 'Community associations' },
];

/**
 * The journey's ordered page names; every application page shows a Stepper
 * with one of these as the current step. Order is narrative, not routing.
 */
export const journeySteps: ReadonlyArray<string> = [
  'Check eligibility',
  'Sign in',
  'Apply',
  'Check answers',
  'Pay',
  'Confirmation',
];

/** Synthetic answers shown on the check-answers page; a real journey reads its own form state. */
export const demoAnswers: ReadonlyArray<{ section: string; items: ReadonlyArray<{ question: string; answer?: string }> }> = [
  {
    section: 'About you',
    items: [
      { question: 'Full name', answer: 'Alex Demo' },
      {
        question: 'Address of the work',
        answer: '12 Example Street, Springfield (fictional demo address)',
      },
      { question: 'Email address', answer: 'alex.demo@example.net' },
    ],
  },
  {
    section: 'Your application',
    items: [
      { question: 'Permit', answer: 'Garden shed and small outbuilding permit' },
      { question: 'When the work starts', answer: 'March 2027' },
      {
        question: 'Describe the work',
        answer:
          'One timber shed, 2.5 by 3 metres, in the rear garden behind the existing fence line. No plumbing is connected.',
      },
      { question: 'Site sketch', answer: 'shed-site-sketch.pdf (demo stub, nothing is uploaded)' },
      { question: 'Declarations', answer: 'Accepted' },
    ],
  },
];

/** Journey copy, grouped per page so stories stay readable. */
export const journeyCopy = {
  home: {
    title: 'Permits and approvals',
    lead: 'Find the permit you need, check what it costs and apply online.',
    noticeTitle: 'Application windows open on the first working day of each month',
    noticeBody:
      'This is a demonstration service. No data is stored, no payments are taken and no real applications are created.',
    searchLabel: 'Search permits',
    searchDescription: 'Try a keyword such as “tree”, “stall” or “terrace”.',
    topTasksTitle: 'Top tasks',
    categoriesTitle: 'Browse by category',
    topTasks: [
      { title: 'Apply for a permit', description: 'Start a new application for any listed permit.' },
      { title: 'Check an existing application', description: 'See where your application is in the review process.' },
      { title: 'Understand the fees', description: 'What a permit costs, when it is free and how refunds work.' },
    ],
  },
  discovery: {
    title: 'Find a permit',
    lead: 'Filter the full list of permits, or search by keyword.',
    searchLabel: 'Search permits',
    categoryLabel: 'Category',
    categoryDescription: 'Leave on “All categories” to search every permit.',
    sortLabel: 'Sort results',
    resultsLabel: 'Results',
    noResultsTitle: 'No permit matches your search',
    noResultsBody:
      'Try a shorter keyword, or remove the category filter. If the permit does not exist yet, contact the permits desk.',
    paginationLabel: 'Permit search results pages',
  },
  detail: {
    breadcrumbRoot: 'Permits and approvals',
    breadcrumbList: 'Find a permit',
    noticeTitle: 'This permit is paused',
    noticeBody: 'New applications are not accepted while the service is paused. Existing applications continue.',
    tabs: {
      overview: 'Overview',
      requirements: 'Requirements',
      fees: 'Fees and status',
    },
    feesCaption: 'Fee schedule for this permit (demo data)',
    apply: 'Apply for this permit',
    save: 'Save for later',
  },
  eligibility: {
    title: 'Check you are eligible',
    lead: 'Three quick questions before you start. Nothing is sent anywhere.',
    noticeTitle: 'Answer based on the situation on the day you apply',
    noticeBody:
      'This is a demonstration eligibility check. The answers are not stored and no eligibility is recorded.',
    questions: [
      {
        id: 'resident',
        title: 'Are you a resident of the demo service area?',
        hint: 'Residents and registered community groups answer yes.',
      },
      {
        id: 'owner',
        title: 'Do you own the property, or have the owner’s written permission?',
        hint: 'Tenants need the property owner’s permission before applying.',
      },
      {
        id: 'started',
        title: 'Has any part of the work already started?',
        hint: 'Permission cannot be granted for work that has begun.',
      },
    ],
    outcomeEligibleTitle: 'You can apply for this permit',
    outcomeEligibleBody: 'The next step is signing in with your demo account. Your answers are not saved.',
    outcomeIneligibleTitle: 'You cannot apply for this permit yet',
    outcomeIneligibleBody:
      'In this demonstration, work that has already started cannot be permitted. Answer the third question differently to see the eligible outcome.',
    continue: 'Continue to sign in',
    unanswered: 'Answer every question to see the result.',
  },
  auth: {
    title: 'Sign in to continue',
    lead: 'Your application is kept with your demo account so you can return to it.',
    noticeTitle: 'This is a fictional sign-in handoff',
    noticeBody:
      'The pattern never contacts a real identity provider, stores credentials or sets cookies. The dialog below is a stub for the handoff step.',
    dialogTrigger: 'Continue to sign in',
    dialogTitle: 'Sign in with your demo account',
    dialogBody:
      'In a real service this step hands off to an identity provider and returns to the application. In this pattern nothing is sent and no account is checked.',
    dialogContinue: 'Open the demo account',
    dialogCancel: 'Go back',
    helpTitle: 'No account yet?',
    helpBody: 'In a real service this links to registration. In this pattern the button below is decorative.',
  },
  form: {
    title: 'Apply for the permit',
    lead: 'Fill in the sections below. Every field is synthetic and nothing is submitted.',
    applicantTitle: 'About you',
    applicationTitle: 'Your application',
    declarationsTitle: 'Declarations',
    nameDescription: 'Use your full name as it should appear on the permit.',
    addressDescription: 'The address where the work will happen.',
    startLabel: 'When will the work start?',
    workDescription: 'One or two sentences is enough.',
    uploadTitle: 'Upload a site sketch',
    uploadDescription:
      'File upload is stubbed in this pattern: the control is deferred, disabled, and nothing is uploaded or stored.',
    uploadStubBadge: 'Demo stub',
    uploadNotReady: 'Not wired to storage',
    declarations: [
      'The information I have given is true to the best of my knowledge.',
      'I understand the permit can be refused if the work does not match the application.',
    ],
    back: 'Back to sign in',
    continue: 'Continue to check answers',
  },
  review: {
    title: 'Check your answers',
    lead: 'Read through your application. Use a Change link to fix anything before you pay.',
    changeLabel: 'Change',
    changeAriaLabel: 'Change your answer to',
    summaryLabel: 'Your application',
    confirm: 'Continue to payment',
    back: 'Back to the application',
    noticeTitle: 'Nothing is submitted from this page',
    noticeBody: 'The Confirm button is part of the narrative only; in the pattern no data leaves the page.',
  },
  payment: {
    title: 'Pay the application fee',
    lead: 'The final step before confirmation. In this pattern no payment is taken.',
    noticeTitle: 'This is a fictional payment handoff',
    noticeBody:
      'The pattern never contacts a payment provider, stores card data or confirms a transaction. The dialog below is a stub for the handoff step.',
    summaryLabel: 'What you will pay',
    rows: [
      { question: 'Permit', answer: 'Garden shed and small outbuilding permit' },
      { question: 'Application fee', answer: '40 demo units (fictional currency)' },
      { question: 'Card surcharge', answer: 'None in this demonstration' },
    ],
    dialogTrigger: 'Pay 40 demo units',
    dialogTitle: 'Demo payment',
    dialogBody:
      'A real service would hand off to a payment provider here and return with a result. Nothing is charged in this pattern.',
    dialogContinue: 'Finish the demo payment',
    dialogCancel: 'Go back',
  },
  confirmation: {
    title: 'Application received',
    lead: 'Your demo application is complete. This page proves nothing was really submitted.',
    noticeTitle: 'Reference number SUB-2026-0142',
    noticeBody: 'Keep it for your records. In a real service it would appear in confirmation email and SMS.',
    referenceLabel: 'Application summary',
    nextTitle: 'What happens next',
    next: [
      'A demo officer reviews the application within 20 working days.',
      'If anything is missing, the service asks for it by message.',
      'The decision is published in the demo register.',
    ],
    actionsTitle: 'Save your confirmation',
    actionsBody: 'Both actions below are decorative; no file is produced and nothing prints from the pattern.',
    print: 'Print this page',
    download: 'Download a demo receipt',
    backHome: 'Back to the permits home page',
  },
} as const;
