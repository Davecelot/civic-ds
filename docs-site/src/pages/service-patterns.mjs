import { layout, pagehead } from '../layout.mjs';
import { storybookBase } from '../data.mjs';

const page = (title, description, active, content) => layout({ title, description, active, content });

const archetype = (name, when, what) => `
<section aria-labelledby="sp-${name.toLowerCase().replace(/\s+/g, '-')}-title">
  <h2 id="sp-${name.toLowerCase().replace(/\s+/g, '-')}-title">${name}</h2>
  <p>${when}</p>
  <ul>${what.map((item) => `<li>${item}</li>`).join('')}</ul>
</section>`;

const archetypes = [
  {
    name: 'Find and understand',
    when: 'Use for the public front of a service catalogue: the pages residents use to find out what a body offers and what a service involves.',
    what: [
      'Home, popular tasks and service directory.',
      'Search with filters, a clear empty state and accessible pagination.',
      'Service detail with the shared content anatomy.',
      'Locations, alerts and related services.',
    ],
  },
  {
    name: 'Apply, register, renew',
    when: 'Use for a transaction the person starts and finishes: a permit, enrolment, licence or registration.',
    what: [
      'Eligibility checker, sign-in handoff and application form.',
      'Structured date entry and file upload.',
      'Review, payment handoff, confirmation and reference.',
      'Paused and unavailable states with a readable reason.',
    ],
  },
  {
    name: 'Report and track',
    when: 'Use for a “tell us about something” journey that ends with a reference the person can keep.',
    what: [
      'Category, location, details, contact, review and confirmation.',
      'Tracking page with current status and history.',
      'Upload-error and paused states.',
      'Shared page ending: contact/help → related services → feedback → last updated.',
    ],
  },
  {
    name: 'Book and manage',
    when: 'Use for appointments, venue bookings and facility reservations.',
    what: [
      'Service, location, date/slot, details, confirmation.',
      'Reschedule, cancel and receipt states.',
      'Booking rules as content on the service page.',
    ],
  },
  {
    name: 'Pay a bill',
    when: 'Use for invoices, fees, school canteen payments and similar debts.',
    what: [
      'Bill lookup, amount and period, payment handoff/return.',
      'Receipt and failure states.',
      'No card capture or live provider calls in the design system.',
    ],
  },
  {
    name: 'Account and applications',
    when: 'Use for the personal area around a service.',
    what: [
      'Sign-in handoff that preserves the current journey.',
      'Drafts, submitted applications, status timeline and messages.',
      'Notification and profile preferences.',
    ],
  },
  {
    name: 'Local information',
    when: 'Use for address-based or locality-based information that is not a transaction.',
    what: [
      'Waste collection days, transport or service status.',
      'Office search, opening hours and physical accessibility details.',
      'Address or locality lookup.',
    ],
  },
  {
    name: 'Feedback and participation',
    when: 'Use for the journeys that make a public body answerable and keep people informed.',
    what: [
      'Page feedback, contact and complaints.',
      'Consultations and participatory processes.',
      'News, events and subscriptions.',
    ],
  },
];

export const servicePatternsCss = `
.sp-archetypes > section {
  display: grid;
  gap: var(--civic-space-stack-sm);
  padding-block: var(--civic-space-stack-loose);
  border-block-end: var(--civic-border-width-default) solid var(--civic-color-border);
}

.sp-archetypes h2 {
  margin: 0;
}

.sp-archetypes ul {
  margin: 0;
  padding-inline-start: var(--civic-space-prose-indent);
}
`;

export const servicePatterns = page(
  'Service patterns',
  'The archetypes that cover the common municipal journeys, and how to use them without building a bespoke page for every service.',
  '/patterns/service-patterns/',
  `
${pagehead({
  eyebrow: 'Service patterns',
  title: 'Service patterns',
  lead: 'Civic DS treats common municipal journeys as reusable archetypes, not as one-off pages. Each archetype covers a family of real tasks; you swap the content, not the structure.',
})}
<div class="sp-archetypes">
${archetypes.map((a) => archetype(a.name, a.when, a.what)).join('')}
</div>
<h2 id="sp-shared-rules-title">Shared rules</h2>
<ul>
  <li>Every pattern is a Storybook story set and an installable kit; the components it uses are already in the library.</li>
  <li>Every pattern keeps one <code>h1</code> and one <code>main</code> per page, a logical heading order and labelled fields.</li>
  <li>Every pattern covers the failure states, not only the happy path.</li>
  <li>Every pattern reflows to 320px, works in light and dark, respects RTL and long strings, and uses semantic tokens only.</li>
  <li>Real integrations stay outside the system: sign-in, payment and upload handoffs are explicit and recoverable.</li>
</ul>
<h2 id="sp-storybook-title">Interactive demos</h2>
<p>See the live stories on <a href="${storybookBase}">Storybook</a>. The installable kits are listed on the <a href="/patterns/">Patterns</a> page.</p>
`,
);
