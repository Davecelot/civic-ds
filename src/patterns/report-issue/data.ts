/**
 * Synthetic demo data for the Report a Problem pattern.
 *
 * Everything here is invented for documentation and testing: no real people,
 * no real municipality or government body, no live service calls, and no
 * uploads leave the page. Replace this module with your own content source
 * when adapting the pattern.
 */

export type ReportCategoryId = 'roads' | 'waste' | 'lighting' | 'noise' | 'water' | 'parks';

export const reportCategories: ReadonlyArray<{ id: ReportCategoryId; label: string; description: string }> = [
  {
    id: 'roads',
    label: 'Roads and pavements',
    description: 'Potholes, broken kerbs, damaged footways and missing road markings.',
  },
  {
    id: 'waste',
    label: 'Litter and bins',
    description: 'Overflowing public bins, fly-tipping, litter on streets and in parks.',
  },
  {
    id: 'lighting',
    label: 'Street lighting',
    description: 'Lamps out at night, damaged columns, lights stuck on during the day.',
  },
  {
    id: 'noise',
    label: 'Noise and nuisance',
    description: 'Persistent noise from premises or works, in the demo service area only.',
  },
  {
    id: 'water',
    label: 'Flooding and drainage',
    description: 'Blocked drains, standing water, leaking public water features.',
  },
  {
    id: 'parks',
    label: 'Parks and green spaces',
    description: 'Broken play equipment, damaged benches, overgrown paths.',
  },
];

/** Static demo related services; a real journey would link its own catalogue. */
export const relatedServices: ReadonlyArray<{ title: string; description: string }> = [
  { title: 'Request a bulk waste collection', description: 'Book a pickup for items that do not fit the bin.' },
  { title: 'Check a report you already made', description: 'See the status and reference of an existing report.' },
  { title: 'Apply for a skip permit', description: 'Place a building-waste container on the street.' },
];

/**
 * The journey's ordered page names; every form page shows a Stepper with one
 * of these as the current step. Order is narrative, not routing.
 */
export const journeySteps: ReadonlyArray<string> = [
  'Category',
  'Location',
  'Details',
  'Contact',
  'Review',
  'Confirmation',
];

export type TrackingStage = 'received' | 'triaged' | 'in_progress' | 'resolved';

export const trackingStageLabel: Record<TrackingStage, string> = {
  received: 'Received',
  triaged: 'Triaged',
  in_progress: 'Action under way',
  resolved: 'Resolved',
};

/** Static demo tracking history shown on the tracking page. */
export const trackingHistory: ReadonlyArray<{
  date: string;
  stage: TrackingStage;
  note: string;
}> = [
  { date: '2 December 2026', stage: 'received', note: 'Report RP-2026-0387 was received online.' },
  { date: '3 December 2026', stage: 'triaged', note: 'Assigned to the highways crew for the demo sector.' },
  { date: '5 December 2026', stage: 'in_progress', note: 'A crew visit is scheduled within 10 working days.' },
];

/** Synthetic answers shown on the check-answers page; a real journey reads its own form state. */
export const demoAnswers: ReadonlyArray<{
  section: string;
  items: ReadonlyArray<{ question: string; answer?: string }>;
}> = [
  {
    section: 'The problem',
    items: [
      { question: 'Type of problem', answer: 'Roads and pavements' },
      { question: 'Location', answer: 'Near 12 Example Street, Springfield (fictional demo address)' },
      { question: 'Extra location detail', answer: 'On the kerb side outside the demo bakery' },
    ],
  },
  {
    section: 'Details and photo',
    items: [
      {
        question: 'Describe the problem',
        answer:
          'A pothole roughly 40 centimetres across in the nearside lane, filling with water after rain.',
      },
      { question: 'How long it has been there', answer: 'More than two weeks' },
      { question: 'Photo', answer: 'pothole-photo.jpg selected (demo stub, nothing is uploaded)' },
    ],
  },
  {
    section: 'Your contact details',
    items: [
      { question: 'Name', answer: 'Alex Demo' },
      { question: 'Email address', answer: 'alex.demo@example.net' },
      { question: 'Updates by text', answer: 'Yes' },
    ],
  },
];

/** Journey copy, grouped per page so stories stay readable. */
export const journeyCopy = {
  landing: {
    title: 'Report a problem',
    lead: 'Tell us about a problem on a street, in a park or in a public building in the demo service area.',
    noticeTitle: 'This is a demonstration service',
    noticeBody:
      'Reports are never sent anywhere and nothing is stored. Use it to check structure, not as live guidance.',
    categoriesTitle: 'What is the problem about?',
    categoriesDescription: 'Pick the closest match. You can change it later before you send the report.',
    urgentTitle: 'Is it an emergency or a risk to life?',
    urgentBody:
      'Do not report it here. In a real service you would call the emergency services. This pattern is for non-urgent problems only.',
  },
  overview: {
    title: 'About this service',
    lead: 'What reporting a problem covers, how long it takes and who handles it.',
    purposeTitle: 'What you can report',
    purposeBody:
      'Non-urgent problems with public streets, parks, lighting, drainage and waste in the fictional town of Saint-Oradoux. The report goes to the demo council, which triages it within one working day.',
    nextTitle: 'What happens next',
    next: [
      'You get a reference number as soon as the report is sent.',
      'The demo triage team checks the report within 1 working day.',
      'Most street problems are inspected within 10 working days.',
      'You can track the report online with your reference.',
    ],
    requirementsTitle: 'What you need',
    requirements: [
      'The location of the problem, as precisely as you can.',
      'A description in your own words; a photo helps but is optional.',
      'Contact details, so the demo team can ask follow-up questions.',
    ],
    processingTitle: 'Processing time',
    processingBody: 'Triage within 1 working day; inspection within 10 working days for street problems.',
    teamTitle: 'Responsible team',
    teamBody: 'Demo Environment and Highways service, Saint-Oradoux demonstration council.',
    contactTitle: 'Need help with this form?',
    contactBody: 'Demo service desk, Monday to Friday 9am to 5pm, on 01 23 45 67 89 (fictional number).',
    lastUpdated: 'Last updated: 1 December 2026 (demo content).',
    start: 'Start a report',
  },
  category: {
    title: 'Choose a category',
    lead: 'Step 1 of the report. Pick the category that fits best.',
    otherLabel: 'None of these',
    back: 'Back to the service overview',
  },
  location: {
    title: 'Where is the problem?',
    lead: 'Step 2 of the report. Be as precise as you can.',
    addressLabel: 'Street address or nearest building',
    addressDescription: 'For example “12 Example Street” or “outside the demo bakery”.',
    detailLabel: 'Extra location detail (optional)',
    detailDescription: 'Kerb side, park entrance, lamp column number — anything that narrows it down.',
    wardLabel: 'Demo ward',
    wardDescription: 'Leave on the default if you are not sure.',
    wards: ['Saint-Oradoux centre', 'Les Moulins', 'Le Claix', 'Beaulieu'],
    back: 'Back to the category',
    continue: 'Continue to details',
  },
  details: {
    title: 'Describe the problem',
    lead: 'Step 3 of the report. A short description and an optional photo.',
    descriptionLabel: 'Describe the problem',
    descriptionDescription: 'What it is, roughly how big, and anything that makes it urgent.',
    ageLabel: 'How long has it been there?',
    ageOptions: ['Today', 'Less than a week', 'More than a week', 'More than two weeks'],
    uploadLabel: 'Add a photo (optional)',
    uploadDescription: 'JPG or PNG. In this pattern nothing is uploaded and no file leaves the page.',
    uploadNone: 'No photo selected.',
    uploadSelected: 'pothole-photo.jpg selected.',
    back: 'Back to the location',
    continue: 'Continue to contact details',
  },
  uploadError: {
    title: 'Describe the problem · upload error',
    lead: 'The same details page with a failed photo upload shown.',
    errorTitle: 'The photo could not be uploaded',
    errorBody:
      'This is a demonstration error. You can try again or continue without a photo — the report can still be sent.',
    retry: 'Try again (demo)',
  },
  contact: {
    title: 'Your contact details',
    lead: 'Step 4 of the report, so the demo team can ask follow-up questions.',
    nameLabel: 'Your name',
    nameDescription: 'First and last name, as it should appear in the report.',
    emailLabel: 'Email address',
    emailDescription: 'We send the reference and follow-up questions here.',
    updatesLabel: 'Text updates',
    updatesHint: 'Optional progress updates by text message to the number you give.',
    anonymousLabel: 'Send this report without contact details',
    anonymousHint:
      'The report is still triaged, but the demo team cannot ask questions or tell you the outcome.',
    back: 'Back to the details',
    continue: 'Continue to check answers',
  },
  review: {
    title: 'Check your answers',
    lead: 'Read the report through. Use a Change link to fix anything before you send it.',
    changeLabel: 'Change',
    changeAriaLabel: 'Change your answer to',
    summaryLabel: 'Your report',
    send: 'Send the report',
    back: 'Back to contact details',
    noticeTitle: 'Nothing is sent from this page',
    noticeBody: 'The Send button is part of the narrative only; in the pattern no data leaves the page.',
  },
  confirmation: {
    title: 'Report sent',
    lead: 'Your demo report is complete. This page proves nothing was really sent.',
    reference: 'RP-2026-0387',
    noticeTitle: 'Reference number RP-2026-0387',
    noticeBody: 'Keep it for your records. In a real service it would appear in the confirmation email.',
    nextTitle: 'What happens next',
    next: [
      'The demo triage team checks the report within 1 working day.',
      'If anything is unclear, the team contacts you by email.',
      'Inspection is scheduled within 10 working days for street problems.',
    ],
    track: 'Track this report',
    print: 'Print this page',
    backHome: 'Back to the report home page',
  },
  tracking: {
    title: 'Track a report',
    lead: 'The status of report RP-2026-0387 in the demo system.',
    noticeTitle: 'This is a demonstration tracker',
    noticeBody: 'The reference and history are invented; in a real service you would enter your own reference.',
    lookupLabel: 'Report reference',
    lookupDescription: 'The reference from the confirmation page, for example RP-2026-0387.',
    lookup: 'Find the report',
    statusLabel: 'Current status',
    historyLabel: 'What has happened so far',
    historyCaption: 'Report history (demo data)',
    dateHeader: 'Date',
    stageHeader: 'Stage',
    noteHeader: 'Detail',
    outcomeTitle: 'What happens next',
    outcomeBody: 'A crew visit is scheduled; this page updates when the demo report moves on.',
  },
  paused: {
    title: 'Reporting is paused',
    lead: 'The demo service is not accepting new reports right now.',
    noticeTitle: 'This service is paused',
    noticeBody:
      'New reports are not accepted while the demo service is paused, so the send button is switched off. Existing reports keep their references and can still be tracked. Please try again after the pause ends.',
    submit: 'Send a report',
    reasonHeading: 'Why it is paused',
    reasonBody:
      'The demo incident desk is at capacity. This text is the readable reason for the disabled submit action.',
    trackLink: 'Track an existing report',
  },
  shared: {
    feedbackTitle: 'Was this page helpful?',
    feedbackHint: 'Your answer is not stored in this demonstration.',
    feedbackOptions: ['Yes, it helped', 'No, it did not help', 'There is a problem with this page'],
    relatedTitle: 'Related services',
    demoNotice: 'Demonstration content for the Saint-Oradoux demo brand: every name, reference and figure is invented.',
  },
} as const;
