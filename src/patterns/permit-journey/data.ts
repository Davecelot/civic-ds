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
} as const;
