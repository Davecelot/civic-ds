import type { PhotoId } from './media';

/**
 * Content for the Municipal Site pattern: every name, date and figure is
 * invented except real French place names (the commune itself is real, the
 * people are not). The stories file renders this data; the module holds no
 * markup so it stays readable as a content sheet.
 */

/** Contact details for the fictional mairie. The .example address cannot resolve. */
export const CONTACT = {
  phone: '05 55 67 43 67',
  email: 'mairie@saint-oradoux-pres-crocq.example',
  address: '2 Le Bourg, 23260 Saint-Oradoux-près-Crocq',
};

/** The real commune the pattern is set in, with its public facts. */
export const commune = {
  name: 'Saint-Oradoux-près-Crocq',
  insee: '23225',
  postalCode: '23260',
  region: 'Nouvelle-Aquitaine',
  department: 'Creuse (23)',
  arrondissement: 'Aubusson',
  canton: 'Auzances',
  population: 109,
  populationYear: 2023,
  populationSource: 'INSEE',
  areaKm2: 13.36,
  altitudeMetres: '614–772 m',
  mountainLaw: true,
  neighbours: ['Crocq', 'Basville', 'La Villeneuve', 'Saint-Bard', 'Mautes', 'La Villetelle', 'Saint-Pardoux-d’Arnet'],
  intercommunality: {
    name: 'Communauté de communes Marche et Combraille en Aquitaine',
    kind: 'EPCI',
    plan: 'The intercommunal plan (PLUI) started in 2025.',
  },
  water: 'SIAEPA de la région de Crocq',
};

/** Services and landmarks in neighbouring towns, for the services and contact pages. */
export const nearbyPlaces: { name: string; distance: string; items: string[] }[] = [
  {
    name: 'Crocq',
    distance: '2–3 km, the nearest town',
    items: [
      'Gendarmerie and bureau de poste',
      'École élémentaire and collège Jacques Grancher',
      'Weekly market on Thursday mornings',
      'Intercommunal library (médiathèque)',
      'Office de tourisme — Crocq is a “pays moutardier”, home of the moutarde de Crocq',
    ],
  },
  {
    name: 'Giat, Moutier-Rozeille and Auzances',
    distance: '10, 15 and 19 km',
    items: ['The three nearest déchèteries (recycling centres)'],
  },
  { name: 'Aubusson', distance: '18 km', items: ['Sous-préfecture', 'Centre hospitalier'] },
  { name: 'Auzances', distance: '21 km', items: ['Weekly market on Tuesday mornings'] },
  { name: 'Guéret', distance: '40–50 km', items: ['Préfecture of the Creuse'] },
  { name: 'Ussel', distance: '36 km', items: ['Service des impôts for the area'] },
];

/** Everyday life and heritage of the commune, for texture on the council page. */
export const localLife: string[] = [
  'Farming is mostly Limousin beef cattle, with forestry around them — five people work in the woods.',
  'The marked footpath “Chemin du Chanvre” runs 8 km (about 2h30) past the foulon, the old hemp mill.',
  'The twelfth-century Tours de Crocq watch over the plateau from the next ridge.',
  'Dry-stone walls (drailles) edge the lanes, rebuilt by hand when they fall.',
  'The parish church is dedicated to Saint-Oradour.',
];

type Task = { title: string; text: string; page: 'services' | 'waste' | 'mairie' | 'contact' | 'documents' | 'civil' | 'associations' | 'permit' };

export const tasks: Task[] = [
  { title: 'Book the village hall', text: 'Check free dates and reserve the salle des fêtes.', page: 'services' },
  { title: 'Report a problem on a road', text: 'Potholes, fallen branches, broken lights.', page: 'contact' },
  { title: 'Bin and recycling days', text: 'Collection calendar for each hamlet.', page: 'waste' },
  { title: 'Apply for a building permit', text: 'Sheds, extensions, terraces and fences.', page: 'permit' },
  { title: 'Register to vote', text: 'Join the electoral roll before 31 December.', page: 'services' },
  { title: 'School canteen and transport', text: 'Enrol, pay and see this term’s menus.', page: 'services' },
  { title: 'Who to contact for what', text: 'Civil status, planning, elections and the cemetery.', page: 'mairie' },
];

/** Every news item has its own article page; the first keeps the original id. */
export type ArticlePage =
  | 'news-article'
  | 'news-article-2'
  | 'news-article-3'
  | 'news-article-4'
  | 'news-article-5'
  | 'news-article-6'
  | 'news-article-7'
  | 'news-article-8'
  | 'news-article-9'
  | 'news-article-10';

export type NewsItem = {
  date: string;
  iso: string;
  tag: string;
  title: string;
  text: string;
  page: ArticlePage;
  photo?: PhotoId;
};

/** Newest first. The first four are page one of the news list; the rest sit behind the pagination. */
export const news: NewsItem[] = [
  {
    date: '2 December 2026',
    iso: '2026-12-02',
    tag: 'Works',
    title: 'Rue du Muret reopens after wall repairs',
    text: 'The dry-stone wall along the lane has been rebuilt by hand. The road is open again in both directions.',
    page: 'news-article',
    photo: 'village-street',
  },
  {
    date: '26 November 2026',
    iso: '2026-11-26',
    tag: 'Community',
    title: 'Winter market moves indoors',
    text: 'From December the Saturday market runs in the village hall, 9:00 to 12:30.',
    page: 'news-article-2',
  },
  {
    date: '18 November 2026',
    iso: '2026-11-18',
    tag: 'Council',
    title: 'Summary of the November council meeting',
    text: 'Snow clearing contract renewed, new bench at the lavoir, budget timetable agreed.',
    page: 'news-article-3',
  },
  {
    date: '7 November 2026',
    iso: '2026-11-07',
    tag: 'Environment',
    title: 'Firewood permits for the communal woods',
    text: 'Residents can ask for one lot per household. Requests close on 15 January.',
    page: 'news-article-4',
    photo: 'moorland',
  },
  {
    date: '30 October 2026',
    iso: '2026-10-30',
    tag: 'Winter',
    title: 'Winter plan: gritting the high lanes',
    text: 'Above 700 m the first frosts arrive early. Salt and grit are stacked at the three high hamlets, and the snow-clearing contractor is on call from mid-November.',
    page: 'news-article-5',
  },
  {
    date: '21 October 2026',
    iso: '2026-10-21',
    tag: 'Planning',
    title: 'Have your say on the intercommunal plan',
    text: 'The communauté de communes is drawing up a plan for housing, shops and building land across the area. Permanences are held at the town hall on the first Wednesday of each month.',
    page: 'news-article-6',
  },
  {
    date: '12 October 2026',
    iso: '2026-10-12',
    tag: 'Community',
    title: 'Autumn loto raises funds for school transport',
    text: 'The parents’ association filled the village hall for its annual loto. The takings go towards the school bus to Crocq.',
    page: 'news-article-7',
  },
  {
    date: '2 October 2026',
    iso: '2026-10-02',
    tag: 'Works',
    title: 'Waymarkers renewed on the Chemin du Chanvre',
    text: 'The 8 km footpath has new painted markers and a repainted board at the foulon, the old hemp mill that gives the walk its name.',
    page: 'news-article-8',
  },
  {
    date: '24 September 2026',
    iso: '2026-09-24',
    tag: 'Community',
    title: 'The new population figure is in',
    text: 'The commune counts 109 inhabitants this year, a handful fewer than last. The mayor writes about what a small number means for the school and the budget in the News section.',
    page: 'news-article-9',
  },
  {
    date: '17 September 2026',
    iso: '2026-09-17',
    tag: 'Community',
    title: 'The book cupboard opens on Saturday mornings',
    text: 'The small shelf of the intercommunal médiathèque, at the back of the village hall, now opens every Saturday from 10:00 to 12:00.',
    page: 'news-article-10',
  },
];

type EventItem = { day: string; month: string; iso: string; title: string; text: string };

export const events: EventItem[] = [
  { day: '12', month: 'Dec', iso: '2026-12-12', title: 'Winter market', text: 'Saturday · Village hall · 9:00–12:30' },
  {
    day: '16',
    month: 'Dec',
    iso: '2026-12-16',
    title: 'Council meeting, open to the public',
    text: 'Wednesday · Council room · 20:00',
  },
  {
    day: '9',
    month: 'Jan',
    iso: '2027-01-09',
    title: 'New Year gathering',
    text: 'Saturday · Village hall · 18:00 · All residents welcome',
  },
  {
    day: '6',
    month: 'Feb',
    iso: '2027-02-06',
    title: 'Loto of the associations',
    text: 'Saturday · Village hall · 20:00 · In aid of the school transport fund',
  },
  {
    day: '10',
    month: 'May',
    iso: '2027-05-10',
    title: 'Guided walk on the Chemin du Chanvre',
    text: 'Monday · Departure from the town hall car park · 14:00 · 8 km, about 2h30',
  },
  {
    day: '23',
    month: 'Jun',
    iso: '2027-06-23',
    title: 'Feu de la Saint-Jean',
    text: 'Wednesday · Le Bourg · From 21:00 · Bar and music',
  },
  {
    day: '11',
    month: 'Jul',
    iso: '2027-07-11',
    title: 'Summer brocante and vide-grenier',
    text: 'Sunday · Le Bourg · All morning · Exhibitors welcome, ask at the town hall',
  },
];

/** Town hall opening hours. One day stays closed, as in the real pattern. */
export const hours: [string, string][] = [
  ['Monday', '9:00–17:00'],
  ['Tuesday', 'Closed'],
  ['Wednesday', '9:00–13:00'],
  ['Thursday', '9:00–12:30'],
  ['Friday', '9:00–12:30 and 14:00–17:00'],
];

type ServiceGroup = {
  title: string;
  id: string;
  items: { title: string; text: string; badges: string[]; page: 'services' | 'news' | 'waste' | 'mairie' | 'contact' | 'documents' | 'civil' | 'associations' | 'heritage' | 'permit' }[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    title: 'Planning and housing',
    id: 'planning',
    items: [
      {
        title: 'Apply for a building permit',
        text: 'Garden sheds, extensions, terraces and fences.',
        badges: ['Online'],
        page: 'permit',
      },
      {
        title: 'Ask for a certificate of urbanism',
        text: 'Find out what can be built on a plot before you buy.',
        badges: ['Online', 'At the counter'],
        page: 'contact',
      },
    ],
  },
  {
    title: 'Roads and water',
    id: 'roads',
    items: [
      {
        title: 'Report a problem on a road or path',
        text: 'Tell us where it is; add a photo if you can.',
        badges: ['Online'],
        page: 'contact',
      },
      {
        title: 'Water supply and meter readings',
        text: `Report a leak, give a meter reading, pay your bill. The network is run by the water syndicate, ${commune.water}.`,
        badges: ['Online', 'By phone'],
        page: 'contact',
      },
    ],
  },
  {
    title: 'Waste and recycling',
    id: 'waste',
    items: [
      {
        title: 'Bin and recycling days',
        text: 'Collection days for the village and each hamlet, and the glass drop points.',
        badges: ['Information'],
        page: 'waste',
      },
      {
        title: 'Déchèteries near the commune',
        text: 'Giat (about 10 km), Moutier-Rozeille (about 15 km) and Auzances (about 19 km), run by the communauté de communes.',
        badges: ['Information'],
        page: 'waste',
      },
      {
        title: 'Compost and bulky waste',
        text: 'Compost bins from the intercommunal scheme, and where bulky items go.',
        badges: ['Information'],
        page: 'waste',
      },
    ],
  },
  {
    title: 'Documents and notices',
    id: 'documents',
    items: [
      {
        title: 'Official notices and documents',
        text: 'Budget, council minutes, arrêtés and the bulletin municipal, all in one place.',
        badges: ['Information'],
        page: 'documents',
      },
    ],
  },
  {
    title: 'Family, school and community',
    id: 'community',
    items: [
      {
        title: 'School canteen and transport',
        text: 'Enrol your child, pay for meals and see the menus.',
        badges: ['Online'],
        page: 'contact',
      },
      {
        title: 'Book the village hall',
        text: 'For residents and local associations.',
        badges: ['Online', 'At the counter'],
        page: 'contact',
      },
      {
        title: 'Register to vote',
        text: 'Join the electoral roll or update your address.',
        badges: ['At the counter'],
        page: 'contact',
      },
    ],
  },
  {
    title: 'Associations and clubs',
    id: 'associations',
    items: [
      {
        title: 'Find a local association',
        text: 'The comité des fêtes, the chasse, the parents d’élèves and the others: contacts and meeting times.',
        badges: ['Information'],
        page: 'associations',
      },
      {
        title: 'Book the village hall for your association',
        text: 'Meetings, loto evenings and the annual repas.',
        badges: ['Online', 'At the counter'],
        page: 'contact',
      },
    ],
  },
  {
    title: 'Heritage and environment',
    id: 'heritage',
    items: [
      {
        title: 'Heritage and environment of the commune',
        text: 'The parish church, the Chemin du Chanvre, the dry-stone walls and the communal woods.',
        badges: ['Information'],
        page: 'heritage',
      },
      {
        title: 'Firewood from the communal woods',
        text: 'One lot per household each winter; requests close on 15 January.',
        badges: ['At the counter'],
        page: 'news',
      },
    ],
  },
  {
    title: 'Nearby services',
    id: 'nearby',
    items: [
      {
        title: 'Everyday services in Crocq',
        text: 'Gendarmerie, post office, primary school and collège, Thursday market, library and tourist office.',
        badges: ['Information'],
        page: 'contact',
      },
      {
        title: 'Health and administration in Aubusson',
        text: 'The sous-préfecture and the centre hospitalier are about 18 km away; the préfecture is in Guéret.',
        badges: ['Information'],
        page: 'contact',
      },
      {
        title: 'Impôts and other state services',
        text: 'The service des impôts for the area is in Ussel, about 36 km away.',
        badges: ['Information'],
        page: 'contact',
      },
    ],
  },
];

/** Service directory (L1): one pictogram per topic, never inside the link (brand/illustration/README.md). */
type Topic = {
  title: string;
  text: string;
  pictogram: string;
  to: 'services' | 'waste' | 'mairie' | 'contact' | 'accessibility' | 'documents' | 'civil' | 'associations' | 'permit' | `#${string}`;
};

export const topics: Topic[] = [
  {
    title: 'Planning and housing',
    text: 'Permits, certificates and what you may build.',
    pictogram: 'permit',
    to: '#planning',
  },
  {
    title: 'Roads and water',
    text: 'Report a problem on a road, water meters and bills.',
    pictogram: 'transport',
    to: '#roads',
  },
  {
    title: 'Waste and recycling',
    text: 'Bin days, the nearest déchèteries and how to throw away less.',
    pictogram: 'waste',
    to: '#waste',
  },
  {
    title: 'Family, school and community',
    text: 'Canteen, the village hall and the electoral roll.',
    pictogram: 'library',
    to: '#community',
  },
  {
    title: 'Associations and clubs',
    text: 'The comité des fêtes, the chasse, the parents d’élèves and the others.',
    pictogram: 'association',
    to: '#associations',
  },
  {
    title: 'Heritage and environment',
    text: 'The parish church, the marked footpath, the dry-stone walls and the communal woods.',
    pictogram: 'church',
    to: '#heritage',
  },
  {
    title: 'Nearby services',
    text: 'Shops, schools and services in the neighbouring towns.',
    pictogram: 'park',
    to: '#nearby',
  },
  {
    title: 'Documents and notices',
    text: 'Budget, minutes, arrêtés and the bulletin municipal.',
    pictogram: 'document',
    to: '#documents',
  },
  { title: 'Pay a bill', text: 'Water, canteen and village hall invoices.', pictogram: 'payment', to: 'contact' },
  {
    title: 'Book an appointment',
    text: 'See someone at the counter without waiting.',
    pictogram: 'appointment',
    to: 'contact',
  },
  {
    title: 'Town hall and contacts',
    text: 'Who to contact for what, hours and where to go next.',
    pictogram: 'contact',
    to: 'mairie',
  },
  {
    title: 'Access to the town hall',
    text: 'Step-free entry, hearing loop and help on arrival.',
    pictogram: 'accessibility',
    to: 'accessibility',
  },
];

/** The full eleven-seat council. All names are invented puns, never real people. */
type Councillor = { initials: string; name: string; role: string };

export const councillors: Councillor[] = [
  { initials: 'CE', name: 'Camille Exemple', role: 'Mayor' },
  { initials: 'JD', name: 'Jules Démo', role: 'Deputy mayor, roads and water' },
  { initials: 'IM', name: 'Inès Modèle', role: 'Deputy mayor, school and community life' },
  { initials: 'PS', name: 'Paul Spécimen', role: 'Councillor, woods and environment' },
  { initials: 'LC', name: 'Léa Croquis', role: 'Councillor, finance and budget' },
  { initials: 'ME', name: 'Marc Éprouvette', role: 'Councillor, farming and local life' },
  { initials: 'NE', name: 'Nina Esquisse', role: 'Councillor, associations and events' },
  { initials: 'TF', name: 'Théo Figurant', role: 'Councillor, planning and housing' },
  { initials: 'CM', name: 'Clara Mannequin', role: 'Councillor, heritage and tourism' },
  { initials: 'GS', name: 'Gabin Semaille', role: 'Councillor, young people and sport' },
  { initials: 'YT', name: 'Yvonne Toison', role: 'Councillor, seniors and communication' },
];

type Meeting = [date: string, items: string, papers: string];

export const meetings: Meeting[] = [
  ['16 December 2026', 'Budget direction for 2027, snow clearing, village hall rates', 'Agenda published'],
  ['27 January 2027', 'Communal woods plan, school transport', 'Agenda in January'],
  ['24 March 2027', 'Vote on the 2027 budget', 'Agenda in March'],
];

// ---------------------------------------------------------------------------
// Waste page (SB-0138 draft: pictogram/waste on the services directory and here)
// ---------------------------------------------------------------------------

/** Waste content. Collection and the déchèteries are managed by the EPCI, not the commune. */
export const waste = {
  operator: commune.intercommunality.name,
  /** [weekday, what to put out, frequency] — one row per collection. */
  schedule: [
    ['Monday', 'Grey bin — household refuse', 'Every week, from 5:00, Le Bourg and every hamlet'],
    ['Thursday', 'Yellow bin — packaging and paper', 'Every other week, the same weeks as Crocq'],
    ['First Monday of the month', 'Green waste — garden clippings', 'March to November, in the village hall car park'],
  ] as [string, string, string][],
  /** Container sites for glass; glass is never collected at the kerb here. */
  glass: [
    'Le Bourg — beside the town hall car park, next to the notice board.',
    'Crocq — on the market square, emptied twice a week in season.',
    'Basville — at the D982 crossroads, shared with the neighbours.',
  ],
  /** The three nearest déchèteries; distances are from the town hall. */
  centres: [
    {
      name: 'Giat',
      distance: 'about 10 km',
      hours: 'Wednesday 9:00–12:00 and 14:00–17:30, Saturday 9:00–12:00',
    },
    {
      name: 'Moutier-Rozeille',
      distance: 'about 15 km',
      hours: 'Tuesday 9:00–12:00, Friday 14:00–17:30, Saturday 9:00–12:00',
    },
    {
      name: 'Auzances',
      distance: 'about 19 km',
      hours: 'Monday to Saturday, 9:00–12:00 and 14:00–18:00',
    },
  ],
  centresNote: 'All three are run by the communauté de communes, not the town hall. Free for residents of the area with proof of address; bring a means of closing the trailer or the boot.',
  /** [summary, detail] pairs, opened one at a time in the Accordion. */
  tips: [
    [
      'Compost what the bin never sees',
      'Peelings, leaves and garden waste make up a third of the average bin. A compost bin costs little and the intercommunal scheme subsidises one per household — ask at the counter or on the EPCI site.',
    ],
    [
      'Bulky items go to the déchèterie',
      'Old furniture, a broken stove, scrap iron: the three déchèteries take it free. The commune does not run a door-to-door bulky collection, and burning waste in the open is forbidden.',
    ],
    [
      'Hazardous waste has its own bay',
      'Oils, paints, batteries, plant treatments and gas bottles go to the déchèterie in the hazardous-waste bay, not in the grey bin and never in a ditch.',
    ],
    [
      'Textiles go in the yellow containers',
      'Clean clothes, shoes and household linen, even worn out, go in the textile containers — the one at Crocq is on the market square.',
    ],
  ] as [string, string][],
};

// ---------------------------------------------------------------------------
// Mairie page (town hall and contacts). Contact details come from CONTACT and
// hours; the services nearby come from nearbyPlaces, not duplicated here.
// ---------------------------------------------------------------------------

/** Who to ask about what. Urbanisme and waste sit with the EPCI; the rest are communal. */
export const contacts: { for: string; what: string; where: string }[] = [
  {
    for: 'Civil status (état civil)',
    what: 'Birth, marriage and death certificates, recognitions, name changes.',
    where: 'At the counter or by email; copies are free and issued the same day on request.',
  },
  {
    for: 'Planning (urbanisme)',
    what: 'Building permits and certificates of urbanism.',
    where: 'The plan is the intercommunal PLUI, so forms start at the town hall and are handled with the communauté de communes; a permanence is held here on the first Wednesday of each month.',
  },
  {
    for: 'Elections',
    what: 'Registering on the electoral roll, proxy forms, polling cards.',
    where: 'Before 31 December for the next year, or within the deadlines for a move. Bring photo ID.',
  },
  {
    for: 'Cemetery',
    what: 'Concessions, renewals, burial and ashes arrangements.',
    where: 'At the counter; the cemetery is at the edge of Le Bourg, on the Crocq road.',
  },
  {
    for: 'Council registers',
    what: 'Reading the deliberations and the communal accounts.',
    where: 'Minutes are posted on the board outside the town hall within eight days and kept at the counter on request.',
  },
];

/** The France Services angle, phrased as demonstration copy (the service is real; this site is not). */
export const franceServices = {
  title: 'France Services',
  text: 'Most state paperwork — CAF, carnet de conduite, impôts, retirement — can be done with help at a France Services desk. In a demonstration site this line would point to the nearest desk; from here it is the one at Crocq, in the community hall on the market square, open two days a week, and the travelling bus that stops at Auzances.',
};

/** A single line for the mayor, consistent with the invented council (see councillors). */
export const mayor = {
  name: 'Camille Exemple',
  role: 'Mayor',
  line: '“Come to the counter on a Wednesday morning, or write to the town hall — at our size, everyone gets an answer.”',
  permanence: 'The mayor holds a permanence on Wednesday mornings, 9:00–13:00, or by appointment.',
};

// ---------------------------------------------------------------------------
// Documents page (official notices and documents). The filter is a labelled
// demonstration like the contact form: it searches nothing; the empty panel
// beside it shows what an empty result looks like. Notice numbers and dates
// are invented; a real site would link each entry to a signed PDF.
// ---------------------------------------------------------------------------

/** Documents the commune must publish, with an invented type badge, date and size. */
export const documents = {
  filterLabel: 'Filter by type',
  /** The select options; the first is the empty choice. */
  filterTypes: ['All types', 'PDF', 'Notice', 'Arrêté', 'Bulletin'],
  filterNote:
    'Demonstration: this filter does not change the list on a static page. The panel below shows what the page looks like when a filter finds nothing.',
  /** [type badge, title, published, size] rows, newest first. */
  library: [
    ['PDF', 'Budget primitif 2027 — deliberation of the council', '24 March 2027', '12 pages · 480 KB'],
    ['PDF', 'Compte rendu — council meeting of 16 December 2026', '30 December 2026', '4 pages · 210 KB'],
    ['Bulletin', 'Bulletin municipal — winter issue', '30 October 2026', '16 pages · 3.1 MB'],
    ['Arrêté', 'Dog population control on the communal paths', '12 November 2026', '2 pages · 95 KB'],
    ['Notice', 'PLUI — notice to owners about the intercommunal plan', '21 October 2026', '6 pages · 1.2 MB'],
    ['Arrêté', 'Temporary road closure, Rue du Muret (wall repairs)', '2 October 2026', '2 pages · 90 KB'],
  ] as [string, string, string, string][],
  empty: {
    title: 'No documents match this filter',
    text: 'Change the type above, or ask the town hall — we can post or email a copy of any document.',
  },
  noticesIntro:
    'Official notices are posted on the board outside the town hall and published here. The arrêtés, their numbers and their dates on this demonstration site are invented; on a real site each notice links to a signed PDF.',
  /** [number and title, published, what it says] rows, newest first. */
  notices: [
    [
      'Arrêté n° 2026-48 — Clearing brush and fire risk',
      '20 November 2026',
      'Owners and tenants must clear brush and stack cuttings along the lanes before 15 March, when the dry season starts. The mayor reminds everyone that burning garden waste in the open is forbidden.',
    ],
    [
      'Arrêté n° 2026-45 — Dog population control',
      '12 November 2026',
      'Dogs must be identified and kept on a lead on the communal paths and near the herds. Free microchipping days are organised with the communauté de communes; ask at the counter for the dates.',
    ],
    [
      'Arrêté n° 2026-41 — Temporary road closure, Rue du Muret',
      '2 October 2026',
      'The lane is closed to traffic from 5 to 30 October while the dry-stone wall is rebuilt. Residents of the three houses beyond the wall keep access on foot.',
    ],
  ] as [string, string, string][],
};

// ---------------------------------------------------------------------------
// Civil registry page (état civil). Who-to-contact comes from CONTACT; the
// "mairie of your domicile" note points at the neighbouring communes through
// nearbyPlaces, never duplicated here. The online pre-steps live on
// service-public.fr; the link below is labelled as a demo link.
// ---------------------------------------------------------------------------

export const civil = {
  /** Who to contact, drawn from CONTACT at render time. */
  contactIntro:
    'The town hall secretariat handles état civil. Call during opening hours or write to the town hall — copies and extracts are free.',
  /** Why the mairie and not a portal, with the service-public.fr demo link framing. */
  onlineNote:
    'Most dossiers start online: {service-public.fr} (demo link) explains the pre-steps and lets you book an appointment. The declaration itself is always made at the counter of the mairie.',
  /** One démarche each: what it is, where it happens, what to bring. */
  steps: [
    {
      title: 'Declare a birth',
      text: 'Within three working days of the birth, at the mairie of the place of birth. The declaration is free and the full copy is drawn up on the spot.',
      docs: [
        'The certificate issued by the doctor or the midwife',
        'Proof of identity for each parent',
        'The acknowledgement of recognition, if one was signed before the birth',
      ],
    },
    {
      title: 'Recognition, and getting married',
      text: 'A child may be recognised before or after the birth by either parent, at any mairie. For a marriage, the dossier is collected here and the bans are published at both mairies for ten days.',
      docs: [
        'Proof of identity and proof of address for each of you',
        'A full birth certificate less than three months old',
        'The names and details of the two witnesses',
        'For a recognition: proof of identity of the parent',
      ],
    },
    {
      title: 'Declare a death',
      text: 'Within twenty-four hours, at the mairie of the place of death — here or in the neighbouring towns. We issue the copies the funeral director, the bank and the notary ask for.',
      docs: ['The medical certificate of death', 'Proof of identity of the person declaring'],
    },
    {
      title: 'Register a PACS',
      text: 'A civil solidarity pact is registered at the mairie of your common residence, by appointment. The partnership is recorded the day you both come to the counter.',
      docs: [
        'The PACS convention, signed by both of you',
        'Full birth certificates of each partner',
        'Proof of identity and a shared proof of address',
      ],
    },
    {
      title: 'Recensement citoyen at 16',
      text: 'A young person who turns sixteen is counted at the mairie. It is quick, and it opens the way to the defence day and to registering for exams and a first driving file.',
      docs: ['Proof of identity of the young person', 'Proof of address in the commune'],
    },
  ],
  /** Why “your” mairie: certificates come from the mairie of the domicile, and the neighbours are
   *  listed through nearbyPlaces at render time — never duplicated here. */
  domicileNote:
    'A certificate is delivered by the mairie of your domicile (or of the place of the event, for a birth or a death). If you live in one of the communes next door, your mairie handles it — they are listed with their services below.',
};

// ---------------------------------------------------------------------------
// Waste page extras. The collection-calendar details dialog: why the calendar
// is the EPCI's, what happens on a public holiday and where changes are
// announced. The dialog opens from the calendar section; the copy lives here.
// ---------------------------------------------------------------------------

export const wasteCalendarDialog = {
  title: 'How the collection calendar works',
  description: 'The calendar is the communauté de communes’; the town hall passes it on.',
  /** Body paragraphs of the details dialog. */
  paragraphs: [
    'Household refuse and packaging are collected by the communauté de communes, which sets the rounds, the weeks and the hours. The table above is the commune’s share of that calendar: the same rounds cover Crocq and the neighbouring communes.',
    'When a collection day falls on a public holiday, the round moves to the next working day, for that hamlet only. The change is announced on the board outside the town hall and in the winter and summer issues of the bulletin municipal.',
    'Bins are put out the evening before, at the edge of the road, with the handles towards the house. A bin that is over-full or badly sorted is left behind; the collector leaves a note saying why.',
  ],
  close: 'Close',
  open: 'How the calendar works',
};

// ---------------------------------------------------------------------------
// News filter demonstration. The chips are a static demo: they select nothing
// that changes the list (the listing is rendered as plain pages).
// ---------------------------------------------------------------------------

export const newsFilter = {
  label: 'Filter the news',
  options: [
    { value: 'all', label: 'All' },
    { value: 'announcements', label: 'Announcements' },
    { value: 'events', label: 'Events' },
  ] as { value: string; label: string }[],
  note: 'Demonstration: the filter chips above are a preview. On a static page they do not change the list; a real site would filter the cards below.',
};

// ---------------------------------------------------------------------------
// Civil registry extras: the order-a-copy demonstration form (radio group for
// the act, date input for the date of the event) and the steps of an order in
// the Stepper. It is labelled as a demonstration; it sends nothing.
// ---------------------------------------------------------------------------

export const civilOrder = {
  intro:
    'The secretariat prepares copies of the acts it holds. The form below shows how a request would look online; like every form on this site, it sends nothing — the request itself stays at the counter.',
  fieldset: 'Request a copy (demonstration)',
  actLabel: 'Which act do you need?',
  acts: [
    { value: 'birth', label: 'Full copy of a birth act' },
    { value: 'marriage', label: 'Full copy of a marriage act' },
    { value: 'death', label: 'Copy of a death act' },
  ] as { value: string; label: string }[],
  dateLabel: 'Date of the event',
  dateDescription: 'The date as it is written on the act — check the family record book.',
  note: 'Copies are free. Bring a proof of identity to the counter, or send one with the request by post.',
  stepsLabel: 'How a copy order runs',
  steps: [
    { state: 'current', label: 'Choose the act', description: 'and the date of the event' },
    { state: 'upcoming', label: 'Send a proof of identity', description: 'or bring it to the counter' },
    { state: 'upcoming', label: 'Receive the copy', description: 'at the counter, or by post' },
  ] as { state: string; label: string; description: string }[],
};

// ---------------------------------------------------------------------------
// E-services portal extras: the supporting-documents upload demonstration and
// the loading-states block (skeletons for the applications list, one spinner).
// ---------------------------------------------------------------------------

export const portalExtras = {
  upload: {
    title: 'Attach a supporting document (demonstration)',
    intro:
      'Some services ask for a proof — a plan for a permit application, a photo for a reported problem. The picker below shows how that looks; chosen files stay on the page, nothing is sent.',
    label: 'Supporting documents',
    description: 'A photo or a scan, JPG, PNG or PDF, up to 5 MB per file.',
    accept: '.pdf,.jpg,.jpeg,.png',
  },
  loading: {
    title: 'What loading looks like (demonstration)',
    intro:
      'While the portal fetches the list of your applications it shows placeholders of the same shape, so the page does not jump when the real cards arrive.',
    spinnerLabel: 'Loading your applications',
    cardTitle: 'Permit application',
    note: 'Demonstration: the placeholders below are static. The spinner is announced politely by screen readers; the skeleton blocks are decorative.',
  },
};

// ---------------------------------------------------------------------------
// Contact page FAQ. One Collapsible per entry; the questions are the ones the
// secretariat answers most often. The values are stable keys, not visible copy.
// ---------------------------------------------------------------------------

export const contactFaq: { value: string; question: string; answer: string }[] = [
  {
    value: 'appointment',
    question: 'Do I need an appointment at the counter?',
    answer:
      'No. Come during opening hours; for a marriage dossier or a PACS, an appointment lets the secretariat reserve the time the dossier needs.',
  },
  {
    value: 'hours',
    question: 'Can I report a problem outside opening hours?',
    answer:
      'Yes — the form on this page is read the next working day. For a danger on a road, call 15 or the gendarmerie at Crocq; the town hall is not an emergency service.',
  },
  {
    value: 'reply',
    question: 'Who answers, and how fast?',
    answer:
      'The town hall secretariat answers every message within five working days. If your message is for the communauté de communes or another body, we pass it on and tell you where it went.',
  },
  {
    value: 'copies',
    question: 'What can I do at the counter?',
    answer:
      'Civil status copies, the electoral roll, cemetery concessions, firewood requests and the village hall booking. Planning files start here and are handled with the communauté de communes.',
  },
];

// ---------------------------------------------------------------------------
// Accessibility page extras: two preference switches as a demonstration of what
// a preferences panel looks like. They are labelled as a demonstration; a real
// site would apply the setting at once.
// ---------------------------------------------------------------------------

export const accessibilityPreferences = {
  title: 'Try the preference controls (demonstration)',
  intro:
    'A real municipal site offers reading preferences that apply at once. The two switches below are a demonstration of those controls; on this fictional site they change nothing.',
  items: [
    {
      label: 'Larger text',
      description: 'A real site would enlarge the text immediately and remember the choice on the device.',
    },
    {
      label: 'Subtitles on videos',
      description: 'The commune’s few videos — council replays, the guided walk — would show subtitles.',
    },
  ] as { label: string; description: string }[],
};

// ---------------------------------------------------------------------------
// Mairie page practical-information sidebar. The address and phone come from
// CONTACT, the hours from hours, at render time — never duplicated here. Every
// link is a real page of this site.
// ---------------------------------------------------------------------------

export const mairiePractical = {
  sidebarLabel: 'Town hall practical information',
  headerTitle: 'Town hall of Saint-Oradoux',
  triggerLabel: 'Practical information menu',
  groups: [
    {
      title: 'Practical information',
      items: [
        { label: 'Town hall and contacts', page: 'mairie' as const },
        { label: 'Civil registry (état civil)', page: 'civil' as const },
        { label: 'Waste and recycling', page: 'waste' as const },
        { label: 'Official notices and documents', page: 'documents' as const },
        { label: 'Accessibility statement', page: 'accessibility' as const },
      ],
    },
    {
      title: 'Online',
      items: [
        { label: 'E-services portal', page: 'portal' as const },
        { label: 'All services', page: 'services' as const },
      ],
    },
  ],
  footerNote: 'The office is closed on public holidays.',
};

// ---------------------------------------------------------------------------
// Home weather alert. A seasonal demonstration banner: the vigilance bulletin
// itself is invented (a real site would republish Météo-France), dated inside
// the December 2026 window and marked as a demonstration. The alert component
// has no dismiss affordance, so the banner stays on the page by design.
// ---------------------------------------------------------------------------

export const weatherAlert = {
  title: 'Verglas warning above 700 m — morning of Thursday 17 December 2026 (demonstration)',
  text:
    'This banner is a demonstration of what a weather alert on this page would look like; the bulletin itself is invented. Ice (verglas) is expected from dawn on the lanes above 700 m — the Crocq road, the three high hamlets and every shaded bend. The gritter goes out at 5:00, but expect ice if you drive before 9:00. School transport may run late; updates would be posted here and on the board outside the town hall.',
  /** The banner on the home page: a short title, the rest of the one-line label (read inline after the
   *  title) and the way to the details (the services page carries the full notice). */
  barTitle: 'Verglas warning above 700 m',
  barDetail: 'Thursday 17 December 2026 (demonstration)',
  barLink: 'Read the details',
};

// ---------------------------------------------------------------------------
// Associations directory. Eight village associations, all invented: the names
// of the people are fictional, the contact addresses are .example, and the
// event dates are the ones already on the home page (never duplicated data).
// ---------------------------------------------------------------------------

export type Association = {
  name: string;
  pictogram: string;
  activity: string;
  contact: string;
  meeting: string;
};

export const associations: Association[] = [
  {
    name: 'Comité des fêtes',
    pictogram: 'news',
    activity:
      'Runs the village’s big days: the winter market indoors, the Feu de la Saint-Jean (23 June) and the summer brocante and vide-grenier (11 July).',
    contact: 'Marlène Roux, president, via the town hall or fetes@saint-oradoux-pres-crocq.example',
    meeting: 'First Monday of the month, 18:30, village hall',
  },
  {
    name: 'Société de chasse La Plaine',
    pictogram: 'park',
    activity:
      'Organises the hunting rounds on the communal woods and the neighbouring plots, keeps the grass strips cut along them, and shares the autumn firewood lots.',
    contact: 'Émile Roussel, president, by phone through the town hall',
    meeting: 'Second Friday of the month, 20:00, village hall, September to February',
  },
  {
    name: 'Anciens combattants',
    pictogram: 'document',
    activity:
      'Holds the remembrance ceremonies on 8 May and 11 November at the monument by the church, and keeps the commemorative register.',
    contact: 'Henriette Lambert, president, via the town hall',
    meeting: 'Four times a year, before each ceremony, at members’ homes',
  },
  {
    name: 'Parents d’élèves',
    pictogram: 'library',
    activity:
      'Raises money for the school bus to Crocq with the annual loto (the autumn one filled the village hall) and the February loto of the associations.',
    contact: 'Claire Bonal, president, parents@saint-oradoux-pres-crocq.example',
    meeting: 'Once a term, at the school in Crocq',
  },
  {
    name: 'Comité de jumelage',
    pictogram: 'transport',
    activity:
      'Keeps the address book of the former twinning with a small Bavarian commune, paused since 2019. It writes twice a year and hopes to find a new partner town.',
    contact: 'Gilbert Fontane, secretary, via the town hall',
    meeting: 'Twice a year, when the letters arrive',
  },
  {
    name: 'Amicale bouliste',
    pictogram: 'park',
    activity:
      'Plays pétanque on the terrain behind the village hall every fine evening from May, with a concours in July during the brocante.',
    contact: 'Robert Dumas, president, at the terrain',
    meeting: 'Thursday evenings from May to September, from 18:00',
  },
  {
    name: 'Randonneurs du Chemin du Chanvre',
    pictogram: 'park',
    activity:
      'Walks the 8 km marked footpath past the foulon, repainted the waymarkers with the commune in October, and keeps an eye on the stiles.',
    contact: 'Léonie Bard, contact person, via the town hall',
    meeting: 'One Sunday a month, 14:00, town hall car park',
  },
  {
    name: 'Bibliothèque volunteers',
    pictogram: 'library',
    activity:
      'Stuffs and opens the book cupboard at the back of the village hall — the small shelf of the intercommunal médiathèque — on Saturday mornings.',
    contact: 'Marius Teillat, volunteer in charge, via the médiathèque at Crocq',
    meeting: 'Saturday mornings, 10:00–12:00, book cupboard',
  },
];

export const associationsIntro =
  'In a commune of a hundred and nine inhabitants, the associations do a great deal of the work: the fêtes, the loto, the walks and the book cupboard. Every contact named below is a fictional person, as everywhere on this site, and the addresses are .example ones. To add your association or correct an entry, write to the town hall.';

export const associationsOutro = {
  title: 'Starting something new, or need a room?',
  text:
    'An association is declared at the mairie of the commune’s seat with a simple form — the town hall secretariat walks you through it. The village hall can be booked for meetings, loto evenings and the annual repas.',
  action: 'Book the village hall',
};

// ---------------------------------------------------------------------------
// E-services portal (sign in). A static demonstration: no authentication script
// exists, so the form submits nowhere and the failed state is rendered as a
// second, equally static panel. The real journeys it would open are the Permit
// Journey and Report a problem patterns; they are linked in copy only.
// ---------------------------------------------------------------------------

export const portal = {
  lead:
    'One door for the online services: sign in to track your permit applications and follow the problems you have reported. Most town hall services stay open to everyone without an account.',
  demo: {
    title: 'Demonstration portal',
    text:
      'This portal is part of the fictional site, so nothing is sent and nothing is checked. The permit application and problem reports it would open are demonstrated in the Permit Journey and Report a problem patterns of the documentation.',
  },
  signin: {
    legend: 'Sign in',
    email: 'Email address',
    password: 'Password',
    remember: 'Remember me on this device',
    submit: 'Sign in',
    forgot: 'Forgot your password? Ask the town hall during opening hours.',
  },
  france: {
    title: 'FranceConnect (demonstration)',
    text:
      'A real portal offers FranceConnect, the national identity service, so you can sign in with an account you already trust. This button is a stand-in: it opens nothing, and this fictional commune site is not connected to FranceConnect.',
    button: 'Continue with FranceConnect',
  },
  account: {
    title: 'New here?',
    text:
      'You do not need an account for most of what the town hall does: bin days, official documents and the civil registry are open to all. An account is only worth creating to track a permit application or a reported problem. In this demonstration there is no form behind the button; on a real site it would ask for your name, an email address and a proof of address.',
    button: 'Create an account (demonstration)',
  },
  failed: {
    intro: 'What a failed sign-in looks like',
    note: 'Demonstration: the panel below is static. On a real portal, submitting an empty form would focus this error summary.',
    heading: 'There is a problem',
    description: 'Fix the two fields below and try again.',
    emailError: 'Enter your email address, like prenom.nom@exemple.fr',
    passwordError: 'Enter your password. It has not been checked — this is a demonstration.',
  },
};

// ---------------------------------------------------------------------------
// Heritage and environment page (SB-0138 draft: pictograms church and forest).
// The commune, Crocq and the Parc naturel régional are real; the people,
// dates and arrangements are invented, as everywhere on this site. The
// associations content is reused by reference — the Randonneurs are named with
// a link, never re-described. Firewood keeps the permit pictogram (the permit
// journey demonstrates the request); the forest pictogram is for the woods.
// ---------------------------------------------------------------------------

export const heritage = {
  lead:
    'The parish church, a marked footpath, dry-stone walls and the communal woods: what the commune looks after, and what you can visit.',
  demo: {
    title: 'Real places, invented details',
    text:
      'Saint-Oradoux-près-Crocq, Crocq and the Parc naturel régional de Millevaches en Limousin are real, and the figures below are the commune’s own. The people, dates and arrangements on this page are invented for the demonstration, as everywhere on this site.',
  },
  /** One row per site or path. The pictogram sits outside the link (L1); there is no link where none exists. */
  sites: [
    {
      pictogram: 'church',
      title: 'Église Saint-Oradour',
      text:
        'The parish church stands at the edge of Le Bourg. Masses and ceremonies are arranged with the parish of Crocq; the commune keeps the roof and the churchyard wall on its works list.',
    },
    {
      pictogram: 'park',
      title: 'Sentier “Chemin du Chanvre”',
      text:
        'A marked 8 km footpath, about 2h30 on foot, past the foulon — the old hemp mill that gives the walk its name. The Randonneurs du Chemin du Chanvre repainted the waymarkers with the commune in October, and a guided walk is on the What’s on list each spring.',
      links: [
        { label: 'the Randonneurs and the other associations', page: 'associations' as const },
        { label: 'the guided walk (10 May)', page: 'home' as const },
      ],
    },
  ] as { pictogram: string; title: string; text: string; links?: { label: string; page: 'associations' | 'home' }[] }[],
  landscape: {
    title: 'Stones and landscape',
    paragraphs: [
      'On the next ridge, in the neighbouring commune of Crocq, the Tours de Crocq are the vestiges of the twelfth-century château fort that watched over the plateau. Crocq is two to three kilometres away, and the view from the tower base takes in the whole commune.',
      'Closer to hand, the drailles and coudercs — the dry-stone walls of the plateau — edge the lanes and fold the grazing. They are rebuilt by hand with the stones of the wall itself, the same craft as the autumn work on Rue du Muret.',
    ],
    link: { label: 'the wall repairs on Rue du Muret', page: 'news-article' as const },
  },
  environment: {
    title: 'Woods and environment',
    /** One row per topic. Firewood keeps the permit pictogram; the woods take forest. */
    items: [
      {
        pictogram: 'forest',
        title: 'Woodland and grazing',
        text:
          'Thirty-eight per cent of the commune is woodland and forty-eight per cent permanent grassland; five people work in the woods. The communal woods sit on the plateau, at the edge of the Parc naturel régional de Millevaches en Limousin.',
      },
      {
        pictogram: 'permit',
        title: 'Firewood lots',
        text:
          'One lot per household each winter, cut in the communal woods; requests close on 15 January. Requests are taken at the counter — the Permit Journey pattern shows how an online request would look.',
        link: { label: 'how an online request would look (demonstration)', permit: true },
      },
    ] as { pictogram: string; title: string; text: string; link?: { label: string; permit: boolean } }[],
  },
};

export const heritageOutro = {
  title: 'Care of the paths and walls',
  text:
    'Report a fallen waymarker, a broken stile or a slumped wall to the town hall. The Randonneurs walk the footpath once a month and tell us what needs doing.',
  action: 'Report a problem',
};

// ---------------------------------------------------------------------------
// News article prose. The lead, tag and date come from news[0]; the body below
// is the article's own copy, grouped by its two sections.
// ---------------------------------------------------------------------------

export const articleBody = {
  /** The masonry section. */
  whatDoneTitle: 'What was done',
  whatDone: [
    'Thirty metres of the wall along Rue du Muret had slumped onto the lane after the autumn storms. Over four weeks a local mason rebuilt it in the traditional way, without mortar, reusing the original granite.',
    'The lane was closed to traffic during the work. Residents of the three houses beyond the wall kept access on foot at all times.',
  ] as string[],
  quote: '“Every stone went back where the plateau put it. It should stand for another hundred years.”',
  /** The follow-up section, as list items. */
  nextTitle: 'What happens next',
  nextItems: [
    'Speed is limited to 30 km/h on the lane until the verges have settled, about two months.',
    'The council will survey the other walls on communal land in the spring.',
    'Tell us about a damaged wall by using the road problem form.',
  ] as string[],
};

// ---------------------------------------------------------------------------
// Article copy for the other nine news items. The lead, tag and date come from
// the matching news item above; the body below is each article's own copy,
// grouped by section, with its optional photo (from the imagery ledger, L3) or
// the news-placeholder spot (L2), and its related pages — every one a real
// page of this site, never a dead end.
// ---------------------------------------------------------------------------

/** A real page the article may point at. */
export type RelatedPage =
  | 'council'
  | 'documents'
  | 'services'
  | 'contact'
  | 'waste'
  | 'heritage'
  | 'associations'
  | 'mairie'
  | 'portal'
  | 'accessibility';

type ArticleSection = { title: string; paragraphs: string[] };

type ArticleCopy = {
  /** A picture from the imagery ledger when the subject has one; otherwise the news-placeholder spot (L2). */
  photo?: { id: PhotoId; caption: string };
  sections: ArticleSection[];
  list?: { title: string; items: string[] };
  related: { label: string; page: RelatedPage }[];
};

export const articleCopy: Record<
  Exclude<ArticlePage, 'news-article'>,
  ArticleCopy
> = {
  'news-article-2': {
    sections: [
      {
        title: 'From the hall this winter',
        paragraphs: [
          'The Saturday market moves into the village hall from December, 9:00 to 12:30. The usual stallholders keep their places: bread, cheese, vegetables, and the wool stall that appears when the weather allows it.',
          'The hall is warm and dry, and there is room to stop and talk — which, the comité des fêtes admits, is half of what a village market is for.',
        ],
      },
      {
        title: 'What does not change',
        paragraphs: [
          'Prices, producers and the day do not change: it is still Saturday morning. The outdoor market returns in spring, once the square has dried out.',
          'If you sell at the market and have not confirmed a place for the winter, contact the comité des fêtes through the town hall.',
        ],
      },
    ],
    related: [
      { label: 'the comité des fêtes and the other associations', page: 'associations' },
      { label: 'booking the village hall', page: 'contact' },
    ],
  },
  'news-article-3': {
    sections: [
      {
        title: 'The meeting of 18 November',
        paragraphs: [
          'The council met on Wednesday 18 November with all eleven members present. The public session lasted about an hour and a half; the minutes will be posted on the board outside the town hall within eight days and published on the documents page.',
        ],
      },
    ],
    list: {
      title: 'What was decided',
      items: [
        'The snow-clearing contract was renewed with the same contractor for the next three winters, at an unchanged rate.',
        'A new bench will be set by the lavoir, replacing the one that rotted through; it is on the spring works list.',
        'The budget timetable was agreed: the draft is debated in December, and the vote takes place at the meeting of 24 March 2027.',
      ],
    },
    related: [
      { label: 'the council, its members and the next meetings', page: 'council' },
      { label: 'official notices and documents', page: 'documents' },
    ],
  },
  'news-article-4': {
    photo: {
      id: 'moorland',
      caption: 'The communal woods sit on the plateau, at the edge of the Parc naturel régional de Millevaches.',
    },
    sections: [
      {
        title: 'One lot per household',
        paragraphs: [
          'Residents may ask for one lot of firewood per household from the communal woods, cut this autumn and stacked at the forest track. The wood is a mix of oak and beech, sold by the stere at the rate the council sets each year.',
          'Requests are taken at the town hall counter until 15 January. Bring a proof of address; the lots are attributed in order of request, and the remaining wood is kept for the following winter.',
        ],
      },
      {
        title: 'Collecting your lot',
        paragraphs: [
          'You collect the wood yourself, or arrange with a neighbour who has a trailer. The track is gated; the town hall gives the key against a deposit when your lot is attributed.',
          'The rules are the same as every year: no cutting outside the marked plots, and no fire on the site. The woods plan is revisited at the council meeting of 27 January 2027.',
        ],
      },
    ],
    related: [
      { label: 'the woods and the environment of the commune', page: 'heritage' },
      { label: 'opening hours and how to reach us', page: 'mairie' },
    ],
  },
  'news-article-5': {
    sections: [
      {
        title: 'The three high hamlets',
        paragraphs: [
          'Above 700 m the first frosts arrive early, so the winter plan starts before the calendar says winter. Salt and grit are stacked at the three high hamlets, and the boxes along the lanes are filled from mid-November.',
          'The snow-clearing contractor is on call from mid-November to the end of March. Clearing starts with the bus route and the Crocq road, then the hamlet loops, then the farm tracks.',
        ],
      },
      {
        title: 'If the weather turns',
        paragraphs: [
          'In an icy spell the gritter goes out before dawn, but shaded bends can stay slick until mid-morning. Drive slowly on the high lanes, and let the school transport run late rather than take the car.',
          'To report an icy spot or a blocked lane, use the town hall’s contact details — the roads crew is told the same day.',
        ],
      },
    ],
    related: [
      { label: 'reporting a problem on a road', page: 'contact' },
      { label: 'all services, online and at the counter', page: 'services' },
    ],
  },
  'news-article-6': {
    sections: [
      {
        title: 'What the plan decides',
        paragraphs: [
          'The communauté de communes is drawing up a plan local de l’urbanisme intercommunal (PLUI) for its communes: where housing may be built, where shops and workshops are welcome, and what stays agricultural or woodland.',
          'For a commune like ours, the plan matters more than anything else the intercommunality does. It decides whether a plot can be built on, whether a barn may become a house, and where the next ten years of building go.',
        ],
      },
      {
        title: 'Have your say',
        paragraphs: [
          'A permanence is held at the town hall on the first Wednesday of each month, 9:00 to 12:00, where the plan’s team presents the maps and takes observations. You can also write to the town hall; every remark is recorded.',
          'The plan is expected to go to public inquiry next year. Nothing is decided until then — but the maps are drawn now, which is the moment to speak.',
        ],
      },
    ],
    related: [
      { label: 'planning services at the town hall', page: 'services' },
      { label: 'who to contact about planning', page: 'mairie' },
    ],
  },
  'news-article-7': {
    sections: [
      {
        title: 'A full hall',
        paragraphs: [
          'The parents’ association filled the village hall for its annual loto on Saturday 12 October. About a hundred and forty people played through twenty rounds, with the tombola drawn at midnight.',
          'The association thanks the stallholders who gave prizes and the volunteers who ran the bar and the raffle table.',
        ],
      },
      {
        title: 'Where the money goes',
        paragraphs: [
          'The takings go towards the school bus to Crocq: the association tops up the cost of the transport that takes the commune’s children to school each day.',
          'The next loto is the one of the associations, on Saturday 6 February 2027, in aid of the same fund.',
        ],
      },
    ],
    related: [
      { label: 'the parents d’élèves and the other associations', page: 'associations' },
      { label: 'school and canteen services', page: 'services' },
    ],
  },
  'news-article-8': {
    photo: {
      id: 'dry-stone-wall',
      caption: 'The drailles edge the lanes; the waymarkers follow them for eight kilometres.',
    },
    sections: [
      {
        title: 'Eight kilometres repainted',
        paragraphs: [
          'The waymarkers of the Chemin du Chanvre have been repainted, and the information board at the foulon — the old hemp mill that gives the walk its name — has been redone. The work was done with the Randonneurs du Chemin du Chanvre over two mornings in October.',
          'The markers follow the drailles, the dry-stone walls that fold the grazing, and cross two stiles that were checked and re-nailed at the same time.',
        ],
      },
      {
        title: 'Walk it yourself',
        paragraphs: [
          'The path makes a loop of about 8 km, or two and a half hours at an easy pace, from the town hall car park. In wet weather the hollow way past the foulon holds water; boots are a good idea.',
          'A guided walk is on the What’s on list each spring. If you find a fallen marker or a broken stile, tell the town hall and the Randonneurs will pick it up on their next round.',
        ],
      },
    ],
    related: [
      { label: 'the footpath, the church and the dry-stone landscape', page: 'heritage' },
      { label: 'the Randonneurs and the other associations', page: 'associations' },
    ],
  },
  'news-article-9': {
    sections: [
      {
        title: 'A hundred and nine',
        paragraphs: [
          'The commune counts 109 inhabitants this year, a handful fewer than last, according to the INSEE figure the mayor has just received. The count moves a few souls up or down almost every year; a birth here, a move to Aubusson there.',
        ],
      },
      {
        title: 'What a small number means',
        paragraphs: [
          'The mayor writes: “At our size, every figure is a neighbour. The school bus runs for four children this year; the budget is built the same way, line by line, around the people who are actually here.”',
          'The population figure sets the commune’s share of several intercommunal and departmental contributions, which is why the council follows it each autumn as closely as the weather.',
        ],
      },
    ],
    related: [
      { label: 'the council and the commune in figures', page: 'council' },
      { label: 'all the town hall’s services', page: 'services' },
    ],
  },
  'news-article-10': {
    sections: [
      {
        title: 'Saturday mornings',
        paragraphs: [
          'The book cupboard at the back of the village hall — the small shelf of the intercommunal médiathèque — now opens every Saturday from 10:00 to 12:00, kept by the volunteer who stuffs it with the returns each week.',
          'You can borrow two books for three weeks, with or without a card from the médiathèque at Crocq; the volunteer keeps a simple register.',
        ],
      },
      {
        title: 'How it works',
        paragraphs: [
          'The shelf is restocked from the médiathèque’s rotation every few weeks, so what is there changes: novels, documentaries, and a growing corner for children on Wednesday afternoons when the bus comes back from school.',
          'To suggest a title, or to lend a hand on a Saturday, write to the town hall — the volunteers pass every request on to the médiathèque.',
        ],
      },
    ],
    related: [
      { label: 'the Bibliothèque volunteers and the other associations', page: 'associations' },
      { label: 'contacting the town hall', page: 'contact' },
    ],
  },
};

// ---------------------------------------------------------------------------
// Council FAQ. One entry per Accordion item; the values are stable keys, not
// visible copy.
// ---------------------------------------------------------------------------

export const councilFaq: { value: string; question: string; answer: string }[] = [
  {
    value: 'attend',
    question: 'Can I attend a council meeting?',
    answer:
      'Yes. Meetings are public. Arrive a few minutes early; the room has twenty seats and step-free access from the town hall car park.',
  },
  {
    value: 'question',
    question: 'How do I ask the council a question?',
    answer: 'Write to the town hall at least a week before the meeting. The mayor reads questions from residents at the end of the agenda.',
  },
  {
    value: 'minutes',
    question: 'Where are the minutes published?',
    answer: 'Minutes are posted on the board outside the town hall within eight days and published in the News section.',
  },
];

// ---------------------------------------------------------------------------
// Contact form topics. The placeholder option is the empty choice; values are
// sent nowhere (the form is a labelled demonstration).
// ---------------------------------------------------------------------------

export const contactTopics = {
  placeholder: 'Choose a topic',
  options: [
    { value: 'roads', label: 'Roads and paths' },
    { value: 'water', label: 'Water supply' },
    { value: 'hall', label: 'Village hall booking' },
    { value: 'school', label: 'School and canteen' },
    { value: 'other', label: 'Something else' },
  ] as { value: string; label: string }[],
};

// ---------------------------------------------------------------------------
// Accessibility statement. The Feedback row's contact button and its aria-label
// stay in the stories (markup); the copy lives here.
// ---------------------------------------------------------------------------

export const accessibilityStatement = {
  lead: 'We want everyone to be able to use this website. This statement explains how accessible it is and how to tell us about problems.',
  summaryLabel: 'Statement details',
  demo: {
    title: 'Compliance status: partially compliant (demonstration)',
    text: 'This statement is an example. A real commune completes it after an audit of its own site.',
  },
  standard: 'WCAG 2.2, level AA',
  scope: 'All pages of this demonstration site',
  lastReviewed: '5 December 2026',
  feedback: `Town hall, ${CONTACT.email}`,
  contactLabel: 'Contact',
  worksWell: {
    title: 'What works well',
    items: [
      'Every page can be used with a keyboard alone, with a visible focus indicator.',
      'Text can be enlarged to 200% and the layout reflows down to 320 pixels wide.',
      'Colour is never the only way information is shown, and text contrast meets AA in light and dark modes.',
    ] as string[],
  },
  limitations: {
    title: 'Known limitations',
    items: [
      'Council minutes published before 2026 are scanned PDF files. Ask us for an accessible copy.',
      'Some older news items link to documents from other public bodies that we cannot fix. Ask us and we will send the information another way.',
    ] as string[],
  },
  reportProblem: {
    title: 'Report a problem',
    text: 'If something on this site is hard to use, tell us what page it was and what happened. We will reply within five working days.',
    button: 'Contact the town hall',
  },
};

// ---------------------------------------------------------------------------
// Search no-results. The empty state's example query and its way on; the spot
// illustration and the title template stay in the stories.
// ---------------------------------------------------------------------------

export const searchNoResults = {
  /** The query filled in on the search page and in the empty state. */
  defaultQuery: 'sheep shearing',
  hintBefore: 'Check the spelling, or try a shorter word such as “sheep”. You can also',
  servicesLink: 'browse all services',
  button: 'Ask the town hall',
};

// ---------------------------------------------------------------------------
// Confirmation, 404 and 500 pages. Where a sentence carries an in-site link the
// copy is split around the anchor so the markup stays in the stories; the
// contact details come from CONTACT, not duplicated.
// ---------------------------------------------------------------------------

export const confirmation = {
  title: 'Message sent',
  referenceLabel: 'Your reference number',
  reference: 'SO-2026-0412',
  nextTitle: 'What happens next',
  copySent: 'We have sent a copy to the email address you gave. Someone from the town hall will reply within five working days.',
  /** "If it is urgent, call ${CONTACT.phone} during <a>opening hours</a> and give your reference number." */
  urgentBefore: `If it is urgent, call ${CONTACT.phone} during`,
  urgentLink: 'opening hours',
  urgentAfter: 'and give your reference number.',
  backHome: 'Back to the home page',
  /** The confirmation preview on the contact form: the trigger button opens the
   *  dialog that shows the same reference the confirmation page carries. */
  dialogTrigger: 'Preview the confirmation',
  dialogDescription: 'What the page after this form would show.',
  dialogClose: 'Close',
};

export const errorPages = {
  notFound: {
    title: 'Page not found',
    typed: 'If you typed the web address, check it is correct.',
    pasted: 'If you pasted the web address, check you copied the entire address.',
    /** "You can <a>search the site</a>, go to the <a>home page</a> or <a>browse all services</a>." */
    waysOnBefore: 'You can',
    searchLink: 'search the site',
    homeIntro: 'go to the',
    homeLink: 'home page',
    servicesIntro: 'or',
    servicesLink: 'browse all services',
  },
  serverError: {
    title: 'Sorry, there is a problem with the service',
    tryAgain: 'Try again later. Anything you were filling in has not been saved, so you will need to start again.',
    /** "You can still call the town hall on ${CONTACT.phone} during <a>opening hours</a>, or come to the counter at ${CONTACT.address}." */
    callBefore: `You can still call the town hall on ${CONTACT.phone} during`,
    hoursLink: 'opening hours',
    counterAfter: `or come to the counter at ${CONTACT.address}.`,
    homeButton: 'Go to the home page',
  },
};

