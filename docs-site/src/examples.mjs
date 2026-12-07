/**
 * Live preview markup for each component page, keyed by tag without the prefix.
 * Contracts have no examples field, so the docs site owns these snippets; each
 * uses only attributes documented in the component's contract.
 * `stage: true` gives the preview a constrained width for block-level components.
 */

const i = (paths) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const ic = {
  info: i('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'),
  file: i('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5"/>'),
  search: i('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
  bold: i('<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>'),
  italic: i('<path d="M19 4h-9"/><path d="M14 20H5"/><path d="M15 4 9 20"/>'),
  underline: i('<path d="M6 4v6a6 6 0 0 0 12 0V4"/><path d="M4 20h16"/>'),
  inbox: i('<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>'),
  map: i('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
};

export const EXAMPLES = {
  accordion: {
    stage: true,
    html: `<civic-accordion collapsible>
  <civic-accordion-item value="bring">
    <civic-accordion-trigger>What do I need to bring?</civic-accordion-trigger>
    <civic-accordion-content>An identity document and a proof of address less than three months old.</civic-accordion-content>
  </civic-accordion-item>
  <civic-accordion-item value="long">
    <civic-accordion-trigger>How long does it take?</civic-accordion-trigger>
    <civic-accordion-content>Most requests are answered within ten working days.</civic-accordion-content>
  </civic-accordion-item>
</civic-accordion>`,
  },
  alert: {
    stage: true,
    html: `<civic-alert>
  ${ic.info}
  <civic-alert-title>The town hall is closed on 24 December</civic-alert-title>
  <civic-alert-description>Online services stay open. The counter reopens on 26 December at 9:00.</civic-alert-description>
</civic-alert>
<civic-alert feedback="danger">
  <civic-alert-title>Applications are paused</civic-alert-title>
  <civic-alert-description>New permit applications reopen on 6 January.</civic-alert-description>
</civic-alert>`,
  },
  'aspect-ratio': {
    stage: true,
    html: `<civic-aspect-ratio ratio="16/9"><div class="ex-fill">16 : 9</div></civic-aspect-ratio>`,
  },
  avatar: {
    html: `<civic-avatar size="large"><civic-avatar-fallback label="Camille Exemple">CE</civic-avatar-fallback></civic-avatar>
<civic-avatar><civic-avatar-fallback label="Jules Démo">JD</civic-avatar-fallback></civic-avatar>
<civic-avatar-group role="group" aria-label="Council members">
  <civic-avatar><civic-avatar-fallback label="Inès Modèle">IM</civic-avatar-fallback></civic-avatar>
  <civic-avatar><civic-avatar-fallback label="Paul Spécimen">PS</civic-avatar-fallback></civic-avatar>
  <civic-avatar-group-count label="7 more councillors">+7</civic-avatar-group-count>
</civic-avatar-group>`,
  },
  badge: {
    html: `<civic-badge>Open</civic-badge>
<civic-badge variant="secondary">Online</civic-badge>
<civic-badge variant="tertiary">Beta</civic-badge>
<civic-badge variant="ghost">No fee</civic-badge>
<civic-badge variant="destructive">Paused</civic-badge>`,
  },
  breadcrumb: {
    html: `<civic-breadcrumb>
  <civic-breadcrumb-list>
    <civic-breadcrumb-item><civic-breadcrumb-link href="/showcase/">Home</civic-breadcrumb-link></civic-breadcrumb-item>
    <civic-breadcrumb-separator></civic-breadcrumb-separator>
    <civic-breadcrumb-item><civic-breadcrumb-link href="/showcase/services/">Services</civic-breadcrumb-link></civic-breadcrumb-item>
    <civic-breadcrumb-separator></civic-breadcrumb-separator>
    <civic-breadcrumb-item><civic-breadcrumb-page>Building permit</civic-breadcrumb-page></civic-breadcrumb-item>
  </civic-breadcrumb-list>
</civic-breadcrumb>`,
  },
  button: {
    html: `<civic-button>Apply now</civic-button>
<civic-button variant="secondary">Save draft</civic-button>
<civic-button variant="tertiary">Cancel</civic-button>
<civic-button variant="ghost">Skip</civic-button>
<civic-button variant="link" href="/accessibility/">Read the guidance</civic-button>
<civic-button variant="destructive">Withdraw application</civic-button>
<civic-button loading>Sending</civic-button>`,
  },
  'button-group': {
    html: `<civic-button-group aria-label="Collection calendar view">
  <civic-button variant="tertiary">Week</civic-button>
  <civic-button variant="tertiary">Month</civic-button>
  <civic-button variant="tertiary">Year</civic-button>
</civic-button-group>`,
  },
  card: {
    stage: true,
    html: `<civic-card>
  <civic-card-header>
    <civic-card-title>Book the village hall</civic-card-title>
    <civic-card-description>For residents and local associations. Up to 120 people.</civic-card-description>
  </civic-card-header>
  <civic-card-content>Choose a date, tell us about your event and pay the deposit online.</civic-card-content>
  <civic-card-footer><civic-button>Check dates</civic-button></civic-card-footer>
</civic-card>`,
  },
  checkbox: {
    html: `<civic-checkbox name="consent" label="I confirm the information is correct" description="We may check it with other services."></civic-checkbox>`,
  },
  collapsible: {
    stage: true,
    html: `<civic-collapsible>
  <civic-collapsible-trigger>Show opening hours</civic-collapsible-trigger>
  <civic-collapsible-content>Monday and Thursday 9:00–12:00 and 14:00–17:00. Tuesday and Friday 9:00–12:00.</civic-collapsible-content>
</civic-collapsible>`,
  },
  command: {
    stage: true,
    html: `<civic-command label="Find a service">
  <civic-command-input placeholder="Search services…"></civic-command-input>
  <civic-command-list>
    <civic-command-empty>No services match.</civic-command-empty>
    <civic-command-group label="Popular">
      <civic-command-item keywords="salle hall booking">Book the village hall</civic-command-item>
      <civic-command-item keywords="waste recycling">Bin and recycling days</civic-command-item>
      <civic-command-item keywords="shed extension">Apply for a building permit</civic-command-item>
    </civic-command-group>
  </civic-command-list>
</civic-command>`,
  },
  dialog: {
    html: `<civic-dialog>
  <civic-dialog-trigger><civic-button>Withdraw application</civic-button></civic-dialog-trigger>
  <civic-dialog-content>
    <civic-dialog-header>
      <civic-dialog-title>Withdraw this application?</civic-dialog-title>
      <civic-dialog-description>Your answers will be deleted. You can start a new application at any time.</civic-dialog-description>
    </civic-dialog-header>
    <civic-dialog-footer>
      <civic-dialog-close><civic-button variant="tertiary">Keep application</civic-button></civic-dialog-close>
      <civic-dialog-close><civic-button variant="destructive">Withdraw</civic-button></civic-dialog-close>
    </civic-dialog-footer>
  </civic-dialog-content>
</civic-dialog>`,
  },
  direction: {
    stage: true,
    html: `<civic-direction dir="rtl">
  <civic-breadcrumb>
    <civic-breadcrumb-list>
      <civic-breadcrumb-item><civic-breadcrumb-link href="/showcase/">الرئيسية</civic-breadcrumb-link></civic-breadcrumb-item>
      <civic-breadcrumb-separator></civic-breadcrumb-separator>
      <civic-breadcrumb-item><civic-breadcrumb-page>الخدمات</civic-breadcrumb-page></civic-breadcrumb-item>
    </civic-breadcrumb-list>
  </civic-breadcrumb>
</civic-direction>`,
  },
  empty: {
    stage: true,
    html: `<civic-empty>
  <civic-empty-header>
    <civic-empty-media variant="icon">${ic.search}</civic-empty-media>
    <civic-empty-title>No services match “sheep”</civic-empty-title>
    <civic-empty-description>Check the spelling or browse all services by category.</civic-empty-description>
  </civic-empty-header>
  <civic-empty-content><civic-button variant="tertiary">Clear search</civic-button></civic-empty-content>
</civic-empty>`,
  },
  field: {
    stage: true,
    html: `<civic-field-set legend="Your address">
  <civic-field-group>
    <civic-input name="street" label="Street and number" autocomplete="street-address"></civic-input>
    <civic-input name="postcode" label="Postcode" autocomplete="postal-code"></civic-input>
  </civic-field-group>
</civic-field-set>`,
  },
  illustration: {
    html: `<div class="ex-ground"><civic-illustration asset="pictogram/permit"></civic-illustration></div>
<div class="ex-ground"><civic-illustration asset="spot/success" size="small" label="Application sent"></civic-illustration></div>`,
  },
  input: {
    stage: true,
    html: `<civic-input name="email" type="email" label="Email address" description="We only use it to send your receipt." autocomplete="email"></civic-input>
<civic-input name="ref" label="Application reference" error-message="Enter a reference like SO-2026-0142." value="2026"></civic-input>`,
  },
  'input-group': {
    stage: true,
    html: `<civic-input-group>
  <civic-input hide-label label="Search services" placeholder="Search services…"></civic-input>
  <civic-input-group-addon>${ic.search}</civic-input-group-addon>
</civic-input-group>`,
  },
  item: {
    stage: true,
    html: `<civic-item-group>
  <civic-item href="/patterns/permit-journey/">
    <civic-item-media variant="icon">${ic.file}</civic-item-media>
    <civic-item-content>
      <civic-item-title>Apply for a building permit</civic-item-title>
      <civic-item-description>Garden sheds, extensions, terraces and fences.</civic-item-description>
    </civic-item-content>
  </civic-item>
  <civic-item-separator></civic-item-separator>
  <civic-item href="/showcase/contact/">
    <civic-item-media variant="icon">${ic.map}</civic-item-media>
    <civic-item-content>
      <civic-item-title>Report a problem on a road</civic-item-title>
      <civic-item-description>Potholes, fallen branches, broken lights.</civic-item-description>
    </civic-item-content>
  </civic-item>
</civic-item-group>`,
  },
  kbd: {
    html: `<span>Open search with <civic-kbd-group><civic-kbd>⌘</civic-kbd><civic-kbd>K</civic-kbd></civic-kbd-group></span>`,
  },
  label: {
    html: `<civic-label for="ex-plot">Plot number</civic-label> <input id="ex-plot" class="ex-native" value="AB 0142">`,
  },
  'native-select': {
    stage: true,
    html: `<civic-native-select name="hamlet" label="Hamlet" description="Collection days differ by hamlet.">
  <option value="">Choose a hamlet</option>
  <option>Le Bourg</option>
  <option>La Ribière</option>
  <option>Les Combes</option>
</civic-native-select>`,
  },
  pagination: {
    html: `<civic-pagination label="Search results pages">
  <civic-pagination-content>
    <civic-pagination-item><civic-pagination-previous href="/showcase/news/"></civic-pagination-previous></civic-pagination-item>
    <civic-pagination-item><civic-pagination-link href="/showcase/news/">1</civic-pagination-link></civic-pagination-item>
    <civic-pagination-item><civic-pagination-link href="/showcase/news/" active>2</civic-pagination-link></civic-pagination-item>
    <civic-pagination-item><civic-pagination-link href="/showcase/news/">3</civic-pagination-link></civic-pagination-item>
    <civic-pagination-item><civic-pagination-next href="/showcase/news/"></civic-pagination-next></civic-pagination-item>
  </civic-pagination-content>
</civic-pagination>`,
  },
  progress: {
    stage: true,
    html: `<civic-progress value="60" label="Application 60% complete"></civic-progress>`,
  },
  'radio-group': {
    html: `<civic-field>
  <civic-field-label>Do you own the land?</civic-field-label>
  <civic-radio-group name="owner">
    <civic-radio-group-item value="yes" label="Yes"></civic-radio-group-item>
    <civic-radio-group-item value="no" label="No, I rent it"></civic-radio-group-item>
  </civic-radio-group>
</civic-field>`,
  },
  'scroll-area': {
    stage: true,
    html: `<civic-scroll-area label="Collection calendar" class="ex-scroll">
  <ol class="ex-list">
    <li>6 January: household waste</li><li>13 January: recycling</li><li>20 January: household waste</li>
    <li>27 January: recycling</li><li>3 February: household waste</li><li>10 February: recycling</li>
    <li>17 February: household waste</li><li>24 February: recycling</li>
  </ol>
</civic-scroll-area>`,
  },
  separator: {
    stage: true,
    html: `<p class="ex-text">Opening hours</p><civic-separator></civic-separator><p class="ex-text">Contact details</p>`,
  },
  sidebar: {
    note: 'The navigation on the left of this page is a live Sidebar: a named landmark with labelled groups, the current page marked, and an off-canvas drawer on narrow screens.',
  },
  skeleton: {
    stage: true,
    html: `<div class="ex-skeleton">
  <civic-skeleton class="ex-skeleton__media"></civic-skeleton>
  <div class="ex-skeleton__lines"><civic-skeleton class="ex-skeleton__line"></civic-skeleton><civic-skeleton class="ex-skeleton__line ex-skeleton__line--short"></civic-skeleton></div>
</div>`,
  },
  slider: {
    stage: true,
    html: `<civic-slider name="distance" label="Distance from the village" description="In kilometres." value="5" min="0" max="20"></civic-slider>`,
  },
  spinner: {
    html: `<civic-spinner label="Checking your answers"></civic-spinner> <span>Checking your answers…</span>`,
  },
  stepper: {
    stage: true,
    html: `<civic-stepper label="Application steps">
  <civic-stepper-step state="completed">Eligibility</civic-stepper-step>
  <civic-stepper-step state="current">Your details</civic-stepper-step>
  <civic-stepper-step>Check answers</civic-stepper-step>
  <civic-stepper-step>Pay</civic-stepper-step>
</civic-stepper>`,
  },
  'summary-list': {
    stage: true,
    html: `<civic-summary-list label="Your answers">
  <civic-summary-list-row question="Name"><span slot="answer">Camille Exemple</span><civic-button slot="action" variant="link" href="/patterns/permit-journey/" aria-label="Change name">Change</civic-button></civic-summary-list-row>
  <civic-summary-list-row question="Project"><span slot="answer">Garden shed, 8 m²</span><civic-button slot="action" variant="link" href="/patterns/permit-journey/" aria-label="Change project">Change</civic-button></civic-summary-list-row>
</civic-summary-list>`,
  },
  switch: {
    html: `<civic-switch name="sms" label="Send me a text before collection day"></civic-switch>`,
  },
  table: {
    stage: true,
    html: `<civic-table>
  <civic-table-caption>Village hall rates</civic-table-caption>
  <civic-table-header><civic-table-row><civic-table-head>Booking</civic-table-head><civic-table-head>Residents</civic-table-head><civic-table-head>Others</civic-table-head></civic-table-row></civic-table-header>
  <civic-table-body>
    <civic-table-row><civic-table-cell>Half day</civic-table-cell><civic-table-cell>40 €</civic-table-cell><civic-table-cell>80 €</civic-table-cell></civic-table-row>
    <civic-table-row><civic-table-cell>Full day</civic-table-cell><civic-table-cell>70 €</civic-table-cell><civic-table-cell>140 €</civic-table-cell></civic-table-row>
  </civic-table-body>
</civic-table>`,
  },
  tabs: {
    stage: true,
    html: `<civic-tabs value="overview">
  <civic-tabs-list aria-label="Service sections">
    <civic-tabs-trigger value="overview">Overview</civic-tabs-trigger>
    <civic-tabs-trigger value="requirements">Requirements</civic-tabs-trigger>
    <civic-tabs-trigger value="fees">Fees</civic-tabs-trigger>
  </civic-tabs-list>
  <civic-tabs-content value="overview">Build a shed, terrace or fence on your land.</civic-tabs-content>
  <civic-tabs-content value="requirements">A site plan and a sketch of the project.</civic-tabs-content>
  <civic-tabs-content value="fees">No fee for projects under 20 m².</civic-tabs-content>
</civic-tabs>`,
  },
  textarea: {
    stage: true,
    html: `<civic-textarea name="details" label="Describe the problem" description="Say where it is and since when."></civic-textarea>`,
  },
  toggle: {
    html: `<civic-toggle aria-label="Bold">${ic.bold}</civic-toggle>
<civic-toggle variant="tertiary" selected aria-label="Italic">${ic.italic}</civic-toggle>`,
  },
  'toggle-group': {
    html: `<civic-toggle-group aria-label="Text formatting" selection="multiple">
  <civic-toggle-group-item value="bold" aria-label="Bold">${ic.bold}</civic-toggle-group-item>
  <civic-toggle-group-item value="italic" aria-label="Italic">${ic.italic}</civic-toggle-group-item>
  <civic-toggle-group-item value="underline" aria-label="Underline">${ic.underline}</civic-toggle-group-item>
</civic-toggle-group>`,
  },
  typography: {
    stage: true,
    html: `<civic-typography kind="h2">Council meetings</civic-typography>
<civic-typography kind="lead">Meetings are public and anyone may attend.</civic-typography>
<civic-typography kind="p">The council meets about six times a year in the council room at the town hall.</civic-typography>
<civic-typography kind="muted">Last updated 5 December 2026.</civic-typography>`,
  },
};

export const exampleCss = `
.ex-fill { display: grid; place-items: center; inline-size: 100%; block-size: 100%; border-radius: var(--civic-radius-surface); background: var(--civic-color-band); color: var(--civic-color-band-foreground); font-weight: var(--civic-font-weight-heading); }
.ex-ground { display: inline-block; padding: var(--civic-space-inset-md); background: var(--civic-illustration-surface); vertical-align: middle; }
.ex-native { min-block-size: var(--civic-size-control-default); padding-inline: var(--civic-space-control-padding-x-field); border: var(--civic-border-width-default) solid var(--civic-color-input); border-radius: var(--civic-radius-control); background: var(--civic-color-input-background); color: inherit; font: inherit; }
.ex-scroll { display: block; block-size: 9rem; border: var(--civic-border-width-default) solid var(--civic-color-border); border-radius: var(--civic-radius-control); }
.ex-list { margin: 0; padding: var(--civic-space-inset-md) var(--civic-space-inset-md) var(--civic-space-inset-md) var(--civic-space-prose-heading-3); }
.ex-text { margin: var(--civic-space-stack-sm) 0; }
.ex-skeleton { display: flex; align-items: center; gap: var(--civic-space-stack-loose); }
.ex-skeleton__media { inline-size: var(--civic-size-brand-mark); block-size: var(--civic-size-brand-mark); flex: none; }
.ex-skeleton__lines { display: grid; flex: 1; gap: var(--civic-space-stack-sm); }
.ex-skeleton__line { block-size: var(--civic-space-stack-loose); }
.ex-skeleton__line--short { inline-size: 60%; }
.preview__stage > * + * { margin-block-start: var(--civic-space-stack-loose); }
`;
