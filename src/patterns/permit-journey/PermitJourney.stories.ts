import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, svg } from 'lit';

import './permit-journey.css';

import type { ServiceListing } from './data';

import { categories, categoryLabel, demoAnswers, eligibilityOptions, journeyCopy, journeySteps, serviceById, services, statusLabel } from './data';

/**
 * # Permit Journey pattern
 *
 * A fictional municipal permit journey composed from existing Civic DS
 * components only: home with top tasks, service discovery with search/filter
 * and an empty state, a service detail page, and then the application pages —
 * eligibility checker, sign-in handoff (Dialog), application form with a
 * deferred file-upload stub, check answers (Summary List), payment handoff
 * and confirmation, each showing journey position in a Stepper.
 *
 * ## What this pattern is
 * A thin, accessible composition recipe. It introduces **no new components**
 * and **no routing**: page transitions in the stories are visual only (plain
 * `#anchor` hrefs). It exists so product teams can copy a page layout and
 * swap in their own data.
 *
 * ## How to adapt it
 * - Replace `data.ts` with your own content source; every string in the
 *   stories comes from it.
 * - All styling comes from semantic tokens (`--civic-color-*`,
 *   `--civic-space-*`, ...) declared in `permit-journey.css`; no hard-coded
 *   colors, fonts or sizes live here, so the pattern follows the demo brand
 *   (Saint-Oradoux) and the Storybook mode toolbar automatically.
 * - The discovery story's search/filter and the eligibility checker's outcome
 *   are small client-side demos over the rendered markup (see
 *   `bindDiscoveryFilter` and `bindEligibilityCheck`). A real journey replaces
 *   them with routing or service calls; the markup does not change.
 * - Keyboard operation, visible focus, dark mode, RTL (components mirror
 *   internally), very long strings and 320px reflow follow from the
 *   components' own contracts; the pattern only composes them.
 *
 * ## Component inventory
 * Typography, Card, Item (group/media/content/title/description), Input,
 * Native Select, Empty, Pagination, Breadcrumb, Tabs, Table, Badge, Button,
 * Alert, Stepper, Summary List, Field (set/group/label/description),
 * Radio Group, Checkbox, Textarea, Dialog.
 */

const meta: Meta = {
  title: 'Patterns/Permit Journey',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A fictional municipal permit journey built from existing Civic DS components: home with top tasks, service discovery (search, filter, no-results state), service detail (breadcrumbs, tabs, fees, actions), then eligibility checker, sign-in handoff, application form with a deferred file-upload stub, check answers, payment handoff and confirmation — each application page showing journey position in a Stepper. All content is synthetic demo data; styling comes from semantic tokens only.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

// ---------------------------------------------------------------------------
// Decorative inline SVGs. Replace with the project's icon set when adapting.
// ---------------------------------------------------------------------------

// SVG paths are built with the svg`` template (XML parsing), so self-closed
// non-void elements are valid; they are nested into the html`` svg wrapper.
const icon = (paths: unknown) =>
  html`<svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    ${paths}
  </svg>`;

const iconSearch = icon(svg`<circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />`);
const iconFile = icon(
  svg`<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" /><path d="M15 2v5h5" />`,
);
const iconClock = icon(svg`<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />`);
const iconInfo = icon(svg`<circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />`);

// ---------------------------------------------------------------------------
// Shared fragments
// ---------------------------------------------------------------------------

const statusBadge = (listing: ServiceListing) =>
  listing.status === 'available'
    ? html`<civic-badge variant="secondary">${statusLabel[listing.status]}</civic-badge>`
    : html`<civic-badge variant="tertiary">${statusLabel[listing.status]}</civic-badge>`;

const feeBadge = (listing: ServiceListing) =>
  listing.feeAmount === 0
    ? html`<civic-badge variant="ghost">No fee</civic-badge>`
    : html`<civic-badge variant="ghost">Fee: ${listing.feeAmount} demo units</civic-badge>`;

const resultRow = (listing: ServiceListing) => html`
  <civic-item
    href="#service-${listing.id}"
    data-search=${[listing.name, listing.description, ...listing.keywords].join(' ')}
    data-category=${listing.category}
  >
    <civic-item-media variant="icon">${iconFile}</civic-item-media>
    <civic-item-content>
      <civic-item-title>${listing.name}</civic-item-title>
      <civic-item-description>${listing.description}</civic-item-description>
    </civic-item-content>
    <civic-item-actions class="permit-journey__badges">${statusBadge(listing)} ${feeBadge(listing)}</civic-item-actions>
  </civic-item>
  <civic-item-separator></civic-item-separator>
`;

const discoveryPage = (queryValue: string) => {
  const copy = journeyCopy.discovery;
  return html`
    <div class="permit-journey__filters">
      <civic-input
        class="permit-journey__search"
        type="search"
        label=${copy.searchLabel}
        name="search"
        placeholder="e.g. shed, market, terrace"
        .value=${queryValue}
      ></civic-input>
      <civic-native-select
        class="permit-journey__category"
        label=${copy.categoryLabel}
        description=${copy.categoryDescription}
        name="category"
      >
        <option value="">All categories</option>
        ${categories.map((c) => html`<option value=${c.id}>${c.label}</option>`)}
      </civic-native-select>
    </div>

    <section aria-label=${copy.resultsLabel}>
      <civic-typography kind="h2">${copy.resultsLabel} (${services.length})</civic-typography>
      <civic-item-group class="permit-journey__results"> ${services.map(resultRow)} </civic-item-group>

      <civic-empty class="permit-journey__empty" hidden>
        <civic-empty-header>
          <civic-empty-media variant="icon">${iconSearch}</civic-empty-media>
          <civic-empty-title>${copy.noResultsTitle}</civic-empty-title>
          <civic-empty-description>${copy.noResultsBody}</civic-empty-description>
        </civic-empty-header>
        <civic-empty-content>
          <civic-button variant="tertiary">Clear filters</civic-button>
        </civic-empty-content>
      </civic-empty>

      <div class="permit-journey__scroller" role="region" aria-label=${copy.paginationLabel} tabindex="0">
        <civic-pagination label=${copy.paginationLabel}>
          <civic-pagination-content>
            <civic-pagination-item
              ><civic-pagination-previous href="#results-1"></civic-pagination-previous
            ></civic-pagination-item>
            <civic-pagination-item
              ><civic-pagination-link href="#results-1" active>1</civic-pagination-link></civic-pagination-item
            >
            <civic-pagination-item
              ><civic-pagination-link href="#results-2">2</civic-pagination-link></civic-pagination-item
            >
            <civic-pagination-item
              ><civic-pagination-link href="#results-3">3</civic-pagination-link></civic-pagination-item
            >
            <civic-pagination-item
              ><civic-pagination-next href="#results-2"></civic-pagination-next
            ></civic-pagination-item>
          </civic-pagination-content>
        </civic-pagination>
      </div>
    </section>
  `;
};

/**
 * Demo-only client-side filter for the discovery stories. Shows/hides the
 * rendered rows (and their separators) against the demo controls, and swaps
 * the list for the Empty state when nothing matches. A real journey replaces
 * this with routing or a service call; the markup does not change.
 */
function bindDiscoveryFilter(root: HTMLElement) {
  const queryField = root.querySelector('civic-input.permit-journey__search');
  const categoryField = root.querySelector('civic-native-select.permit-journey__category');
  const group = root.querySelector('civic-item-group.permit-journey__results');
  const empty = root.querySelector('civic-empty.permit-journey__empty');
  if (!queryField || !categoryField || !group || !empty) return;

  const apply = () => {
    const query = (queryField.shadowRoot?.querySelector('input')?.value ?? '').trim().toLowerCase();
    const category = categoryField.shadowRoot?.querySelector('select')?.value ?? '';
    let shown = 0;
    for (const row of group.querySelectorAll('civic-item[data-search]')) {
      const haystack =
        `${row.getAttribute('data-search') ?? ''} ${row.getAttribute('data-category') ?? ''}`.toLowerCase();
      const visible =
        (!query || haystack.includes(query)) && (!category || row.getAttribute('data-category') === category);
      row.toggleAttribute('hidden', !visible);
      const separator = row.nextElementSibling;
      if (separator?.localName === 'civic-item-separator') separator.toggleAttribute('hidden', !visible);
      if (visible) shown += 1;
    }
    empty.toggleAttribute('hidden', shown > 0);
  };

  queryField.addEventListener('input', apply);
  queryField.addEventListener('change', apply);
  categoryField.addEventListener('change', apply);
  apply();
}

// ---------------------------------------------------------------------------
// Page 1 — Home / top tasks
// ---------------------------------------------------------------------------

/**
 * The journey's front door: a service notice, a search field, the most
 * common tasks as linked rows, and category cards that lead into discovery.
 */
export const Home: Story = {
  name: 'Home · top tasks',
  render: () => {
    const copy = journeyCopy.home;
    return html`
      <main class="permit-journey">
        <header>
          <civic-typography kind="h1">${copy.title}</civic-typography>
          <civic-typography kind="lead">${copy.lead}</civic-typography>
        </header>

        <civic-alert>
          ${iconInfo}
          <civic-alert-title>${copy.noticeTitle}</civic-alert-title>
          <civic-alert-description>${copy.noticeBody}</civic-alert-description>
        </civic-alert>

        <div class="permit-journey__filters">
          <civic-input
            class="permit-journey__search"
            type="search"
            label=${copy.searchLabel}
            description=${copy.searchDescription}
            name="search"
            placeholder="e.g. shed, market, terrace"
          ></civic-input>
        </div>

        <section aria-label=${copy.topTasksTitle}>
          <civic-typography kind="h2">${copy.topTasksTitle}</civic-typography>
          <civic-item-group>
            ${copy.topTasks.map(
              (task) => html`
                <civic-item href="#apply">
                  <civic-item-media variant="icon">${iconFile}</civic-item-media>
                  <civic-item-content>
                    <civic-item-title>${task.title}</civic-item-title>
                    <civic-item-description>${task.description}</civic-item-description>
                  </civic-item-content>
                </civic-item>
                <civic-item-separator></civic-item-separator>
              `,
            )}
          </civic-item-group>
        </section>

        <section aria-label=${copy.categoriesTitle}>
          <civic-typography kind="h2">${copy.categoriesTitle}</civic-typography>
          <div class="permit-journey__categories">
            ${categories.map(
              (category) => html`
                <civic-card size="small">
                  <civic-card-header>
                    <civic-card-title>${category.label}</civic-card-title>
                    <civic-card-description
                      >${services.filter((s) => s.category === category.id).length} permits</civic-card-description
                    >
                  </civic-card-header>
                  <civic-card-content>
                    <civic-button variant="tertiary" size="small" href="#discover">Browse</civic-button>
                  </civic-card-content>
                </civic-card>
              `,
            )}
          </div>
        </section>
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Page 2 — Service discovery (search + filter, results, no-results, pagination)
// ---------------------------------------------------------------------------

/**
 * Service discovery: keyword search, a category filter and the full result
 * list with status and fee badges, plus pagination for long result lists.
 * Type or pick a category to see the live demo filter.
 */
export const Discovery: Story = {
  name: 'Service discovery',
  render: () => html`
    <main class="permit-journey">
      <header>
        <civic-typography kind="h1">${journeyCopy.discovery.title}</civic-typography>
        <civic-typography kind="lead">${journeyCopy.discovery.lead}</civic-typography>
      </header>
      ${discoveryPage('')}
    </main>
  `,
  play: ({ canvasElement }) => {
    bindDiscoveryFilter(canvasElement);
  },
};

/**
 * The same discovery page with a search that matches nothing: the Empty
 * state replaces the result list. Clear the search box to bring the results
 * back (the demo filter is live).
 */
export const DiscoveryNoResults: Story = {
  name: 'Service discovery · no results',
  render: () => html`
    <main class="permit-journey">
      <header>
        <civic-typography kind="h1">${journeyCopy.discovery.title}</civic-typography>
        <civic-typography kind="lead">${journeyCopy.discovery.lead}</civic-typography>
      </header>
      ${discoveryPage('zzz no match')}
    </main>
  `,
  play: ({ canvasElement }) => {
    bindDiscoveryFilter(canvasElement);
  },
};

// ---------------------------------------------------------------------------
// Page 3 — Service detail
// ---------------------------------------------------------------------------

const demoListing = serviceById('permit-tree-work'); // Paused, so the danger notice reads well.
if (!demoListing) throw new Error('permit-journey demo data is missing the paused permit');

const feesTable = (listing: ServiceListing) => {
  const copy = journeyCopy.detail;
  return html`
    <civic-table>
      <civic-table-caption>${copy.feesCaption}</civic-table-caption>
      <civic-table-header>
        <civic-table-row>
          <civic-table-head scope="col">Item</civic-table-head>
          <civic-table-head scope="col">Amount</civic-table-head>
          <civic-table-head scope="col">When it applies</civic-table-head>
        </civic-table-row>
      </civic-table-header>
      <civic-table-body>
        <civic-table-row>
          <civic-table-cell>Standard application</civic-table-cell>
          <civic-table-cell>${listing.feeAmount} demo units</civic-table-cell>
          <civic-table-cell>Every application</civic-table-cell>
        </civic-table-row>
        <civic-table-row>
          <civic-table-cell>Community rate</civic-table-cell>
          <civic-table-cell>No fee</civic-table-cell>
          <civic-table-cell>Community associations and resident groups</civic-table-cell>
        </civic-table-row>
        <civic-table-row>
          <civic-table-cell>Fast-track review</civic-table-cell>
          <civic-table-cell>Extra ${Math.round(listing.feeAmount / 2)} demo units</civic-table-cell>
          <civic-table-cell>Optional, shortens the review window</civic-table-cell>
        </civic-table-row>
      </civic-table-body>
    </civic-table>
  `;
};

const applyCard = (listing: ServiceListing) => {
  const copy = journeyCopy.detail;
  return html`
    <civic-card>
      <civic-card-header>
        <civic-card-title>Apply</civic-card-title>
        <civic-card-description>Applications are checked for completeness before review starts.</civic-card-description>
      </civic-card-header>
      <civic-card-content>
        <civic-native-select label="Applicant group" name="eligibility">
          ${eligibilityOptions.map((o) => html`<option value=${o.id}>${o.label}</option>`)}
        </civic-native-select>
      </civic-card-content>
      <civic-card-footer>
        <div class="permit-journey__actions">
          <civic-button type="button" variant="primary" ?disabled=${listing.status !== 'available'}>
            ${listing.status === 'available' ? copy.apply : 'Start application'}
          </civic-button>
          <civic-button type="button" variant="tertiary">${copy.save}</civic-button>
        </div>
      </civic-card-footer>
    </civic-card>
  `;
};

const detailHeader = (listing: ServiceListing) => html`
  <header>
    <civic-typography kind="h1">${listing.name}</civic-typography>
    <civic-typography kind="lead">${listing.description}</civic-typography>
    <div class="permit-journey__badges">
      ${statusBadge(listing)} ${feeBadge(listing)}
      <civic-badge variant="secondary">${categoryLabel(listing.category)}</civic-badge>
    </div>
  </header>
`;

const detailBreadcrumb = (listing: ServiceListing) => {
  const copy = journeyCopy.detail;
  return html`
    <civic-breadcrumb label="Breadcrumb">
      <civic-breadcrumb-list>
        <civic-breadcrumb-item
          ><civic-breadcrumb-link href="#home">${copy.breadcrumbRoot}</civic-breadcrumb-link></civic-breadcrumb-item
        >
        <civic-breadcrumb-separator></civic-breadcrumb-separator>
        <civic-breadcrumb-item
          ><civic-breadcrumb-link href="#discover">${copy.breadcrumbList}</civic-breadcrumb-link></civic-breadcrumb-item
        >
        <civic-breadcrumb-separator></civic-breadcrumb-separator>
        <civic-breadcrumb-item><civic-breadcrumb-page>${listing.name}</civic-breadcrumb-page></civic-breadcrumb-item>
      </civic-breadcrumb-list>
    </civic-breadcrumb>
  `;
};

/**
 * Service detail: breadcrumbs, status and fee badges, structured content in
 * Tabs (overview, requirements, fees), a fee Table, a service notice, and
 * the journey actions. This instance is a paused permit, so the notice is a
 * danger Alert and the apply button is disabled.
 */
export const ServiceDetail: Story = {
  name: 'Service detail',
  render: () => {
    const copy = journeyCopy.detail;
    return html`
      <main class="permit-journey">
        ${detailBreadcrumb(demoListing)} ${detailHeader(demoListing)}
        <civic-alert feedback="danger">
          ${iconInfo}
          <civic-alert-title>${copy.noticeTitle}</civic-alert-title>
          <civic-alert-description>${copy.noticeBody}</civic-alert-description>
        </civic-alert>

        <civic-tabs value="overview" aria-label="Permit information">
          <civic-tabs-list variant="line" class="permit-journey__tabs-list" aria-label="Permit information">
            <civic-tabs-trigger value="overview">${copy.tabs.overview}</civic-tabs-trigger>
            <civic-tabs-trigger value="requirements">${copy.tabs.requirements}</civic-tabs-trigger>
            <civic-tabs-trigger value="fees">${copy.tabs.fees}</civic-tabs-trigger>
          </civic-tabs-list>

          <civic-tabs-content value="overview">
            <civic-typography kind="h2">What this permit covers</civic-typography>
            <civic-typography kind="p">
              This fictional permit covers work on protected trees inside the demo service area. Use it to check
              structure, not as legal guidance.
            </civic-typography>
            <civic-typography kind="list">
              <li>Typical review time: ${demoListing.processingTime}.</li>
              <li>Decisions are published in a demo register; nothing is sent anywhere.</li>
              <li>Appeals follow the demo service's standard process.</li>
            </civic-typography>
          </civic-tabs-content>

          <civic-tabs-content value="requirements">
            <civic-typography kind="h2">Before you apply</civic-typography>
            <civic-typography kind="list">
              <li>Proof that you are the applicant of record (demo only).</li>
              <li>A site sketch marking each tree involved.</li>
              <li>The reason for the work, in one paragraph.</li>
            </civic-typography>
            <civic-typography kind="muted"
              >Requirements are sample content for the pattern; adapt them per permit.</civic-typography
            >
          </civic-tabs-content>

          <civic-tabs-content value="fees">${feesTable(demoListing)}</civic-tabs-content>
        </civic-tabs>

        ${applyCard(demoListing)}
      </main>
    `;
  },
};

/**
 * The same detail page for an available permit: the danger notice becomes an
 * informational one with the review time, and the apply button is enabled.
 */
export const ServiceDetailAvailable: Story = {
  name: 'Service detail · available permit',
  render: () => {
    const listing = serviceById('permit-shed');
    if (!listing) throw new Error('permit-journey demo data is missing the available permit');
    return html`
      <main class="permit-journey">
        ${detailBreadcrumb(listing)} ${detailHeader(listing)}
        <civic-alert>
          ${iconClock}
          <civic-alert-title>Typical review time: ${listing.processingTime}</civic-alert-title>
          <civic-alert-description>You can save the application and return to it later.</civic-alert-description>
        </civic-alert>
        ${applyCard(listing)}
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Shared application fragments
// ---------------------------------------------------------------------------

/**
 * The six narrative steps of the application. Each application page shows the
 * Stepper once, with its own step marked `current`; a step index past the end
 * (the confirmation) completes every step. Steps are reachable by narrative
 * order, not by routing. The horizontal Stepper's min-content width exceeds
 * narrow viewports, so the pattern wraps it in a keyboard-scrollable region
 * (see `.permit-journey__steps`).
 */
const journeyStepper = (currentStep: number) => html`
  <div class="permit-journey__steps" role="region" aria-label="Application steps" tabindex="0">
    <civic-stepper label="Application steps">
      ${journeySteps.map(
        (step, i) =>
          html`<civic-stepper-step
            state=${i < currentStep ? 'completed' : i === currentStep ? 'current' : 'upcoming'}
            >${step}</civic-stepper-step
          >`,
      )}
    </civic-stepper>
  </div>
`;

const applicationHeader = (title: string, lead: string) => html`
  <header>
    <civic-typography kind="h1">${title}</civic-typography>
    <civic-typography kind="lead">${lead}</civic-typography>
  </header>
`;

const applicationNotice = (title: string, body: string) => html`
  <civic-alert>
    ${iconInfo}
    <civic-alert-title>${title}</civic-alert-title>
    <civic-alert-description>${body}</civic-alert-description>
  </civic-alert>
`;

// ---------------------------------------------------------------------------
// Page 4 — Eligibility checker
// ---------------------------------------------------------------------------

const eligibilityQuestion = (question: { id: string; title: string; hint: string }) => html`
  <civic-field>
    <civic-field-label>${question.title}</civic-field-label>
    <civic-field-description>${question.hint}</civic-field-description>
    <civic-radio-group aria-label=${question.title} name=${question.id}>
      <civic-radio-group-item value="yes" label="Yes"></civic-radio-group-item>
      <civic-radio-group-item value="no" label="No"></civic-radio-group-item>
    </civic-radio-group>
  </civic-field>
`;

/**
 * Demo-only client-side outcome toggle for the eligibility story. When every
 * question is answered the result Alert appears (eligible unless work has
 * already started). A real journey sends the answers to a service; the markup
 * does not change.
 */
function bindEligibilityCheck(root: HTMLElement) {
  const groups = [...root.querySelectorAll('civic-radio-group')];
  const outcome = root.querySelector('civic-alert.permit-journey__outcome');
  if (!outcome || groups.length === 0) return;
  // Radio groups report their selection as the `value` property and fire a
  // composed `change` custom event (per the Radio Group contract).
  const value = (group: Element) => (group as HTMLElement & { value: string | null }).value;
  const apply = () => {
    outcome.removeAttribute('hidden');
    const answers = groups.map(value);
    if (answers.some((a) => !a)) {
      outcome.setAttribute('feedback', 'info');
      outcome.querySelector('civic-alert-title')!.textContent = journeyCopy.eligibility.unanswered;
      outcome.querySelector('civic-alert-description')!.textContent = '';
      return;
    }
    const eligible = answers[2] === 'no';
    outcome.setAttribute('feedback', eligible ? 'success' : 'danger');
    outcome.querySelector('civic-alert-title')!.textContent = eligible
      ? journeyCopy.eligibility.outcomeEligibleTitle
      : journeyCopy.eligibility.outcomeIneligibleTitle;
    outcome.querySelector('civic-alert-description')!.textContent = eligible
      ? journeyCopy.eligibility.outcomeEligibleBody
      : journeyCopy.eligibility.outcomeIneligibleBody;
  };
  for (const group of groups) group.addEventListener('change', apply);
  apply();
}

/**
 * Eligibility checker: three synthetic questions with radio answers and a
 * live demo outcome. Answer all three to see the result appear.
 */
export const Eligibility: Story = {
  name: 'Eligibility checker',
  render: () => {
    const copy = journeyCopy.eligibility;
    return html`
      <main class="permit-journey">
        ${journeyStepper(0)} ${applicationHeader(copy.title, copy.lead)} ${applicationNotice(copy.noticeTitle, copy.noticeBody)}
        <civic-field-set legend="Eligibility questions">
          <civic-field-description>Answer all three; nothing is stored.</civic-field-description>
          <civic-field-group>${copy.questions.map(eligibilityQuestion)}</civic-field-group>
        </civic-field-set>
        <civic-alert class="permit-journey__outcome" feedback="info" hidden>
          <civic-alert-title></civic-alert-title>
          <civic-alert-description></civic-alert-description>
        </civic-alert>
      </main>
    `;
  },
  play: ({ canvasElement }) => {
    bindEligibilityCheck(canvasElement);
  },
};

// ---------------------------------------------------------------------------
// Page 5 — Authentication handoff
// ---------------------------------------------------------------------------

/**
 * Authentication handoff: a Dialog stands in for the sign-in handoff. The
 * trigger opens the dialog; the Continue action is wrapped in a Dialog Close,
 * so "continuing" simply returns to the page — nothing is sent anywhere.
 */
export const AuthHandoff: Story = {
  name: 'Authentication handoff',
  render: () => {
    const copy = journeyCopy.auth;
    return html`
      <main class="permit-journey">
        ${journeyStepper(1)} ${applicationHeader(copy.title, copy.lead)} ${applicationNotice(copy.noticeTitle, copy.noticeBody)}
        <civic-card>
          <civic-card-header>
            <civic-card-title>${copy.dialogTitle}</civic-card-title>
            <civic-card-description>${copy.dialogBody}</civic-card-description>
          </civic-card-header>
          <civic-card-footer>
            <civic-dialog>
              <civic-dialog-trigger>
                <civic-button variant="primary">${copy.dialogTrigger}</civic-button>
              </civic-dialog-trigger>
              <civic-dialog-content>
                <civic-dialog-header>
                  <civic-dialog-title>${copy.dialogTitle}</civic-dialog-title>
                  <civic-dialog-description>${copy.dialogBody}</civic-dialog-description>
                </civic-dialog-header>
                <civic-dialog-footer>
                  <civic-dialog-close><civic-button variant="tertiary">${copy.dialogCancel}</civic-button></civic-dialog-close>
                  <civic-dialog-close><civic-button variant="primary">${copy.dialogContinue}</civic-button></civic-dialog-close>
                </civic-dialog-footer>
              </civic-dialog-content>
            </civic-dialog>
          </civic-card-footer>
        </civic-card>
        <civic-card size="small">
          <civic-card-header>
            <civic-card-title>${copy.helpTitle}</civic-card-title>
            <civic-card-description>${copy.helpBody}</civic-card-description>
          </civic-card-header>
        </civic-card>
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Page 6 — Application form
// ---------------------------------------------------------------------------

const formUploadStub = () => {
  const copy = journeyCopy.form;
  return html`
    <civic-card size="small">
      <civic-card-header>
        <civic-card-title>${copy.uploadTitle}</civic-card-title>
        <civic-card-description>${copy.uploadDescription}</civic-card-description>
      </civic-card-header>
      <civic-card-content>
        <div class="permit-journey__badges">
          <civic-badge variant="secondary">${copy.uploadStubBadge}</civic-badge>
          <civic-badge variant="ghost">${copy.uploadNotReady}</civic-badge>
        </div>
        <div class="permit-journey__actions">
          <civic-field class="permit-journey__upload">
            <civic-field-label>Site sketch file</civic-field-label>
            <civic-field-description
              >Deferred control: kept as a semantic field, disabled in this pattern because nothing can be uploaded.</civic-field-description
            >
            <input type="file" name="site-sketch" disabled />
          </civic-field>
        </div>
      </civic-card-content>
    </civic-card>
  `;
};

/**
 * Application form: synthetic fields in a field set (name, address, start
 * month, work description), the declarations as checkboxes, and the deferred
 * file-upload stub in its own card. Nothing is validated against a service.
 */
export const ApplicationForm: Story = {
  name: 'Application form',
  render: () => {
    const copy = journeyCopy.form;
    return html`
      <main class="permit-journey">
        ${journeyStepper(2)} ${applicationHeader(copy.title, copy.lead)}
        <civic-field-set legend=${copy.applicantTitle}>
          <civic-field-group>
            <civic-input label="Full name" name="full-name" description=${copy.nameDescription}></civic-input>
            <civic-input label="Address of the work" name="address" description=${copy.addressDescription}></civic-input>
          </civic-field-group>
        </civic-field-set>
        <civic-field-set legend=${copy.applicationTitle}>
          <civic-field-group>
            <civic-native-select label=${copy.startLabel} name="start-month">
              ${['January', 'February', 'March 2027'].map((m) => html`<option value=${m}>${m} 2027</option>`)}
            </civic-native-select>
            <civic-textarea
              label="Describe the work"
              name="work-description"
              description=${copy.workDescription}
            ></civic-textarea>
          </civic-field-group>
        </civic-field-set>
        ${formUploadStub()}
        <civic-field-set legend=${copy.declarationsTitle}>
          <civic-field-group>
            ${copy.declarations.map(
              (declaration) => html`<civic-checkbox name="declaration" label=${declaration}></civic-checkbox>`,
            )}
          </civic-field-group>
        </civic-field-set>
        <div class="permit-journey__actions">
          <civic-button variant="tertiary" href="#auth">${copy.back}</civic-button>
          <civic-button variant="primary" href="#review">${copy.continue}</civic-button>
        </div>
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Page 7 — Review / check answers
// ---------------------------------------------------------------------------

const reviewRow = (item: { question: string; answer?: string }) => html`
  <civic-summary-list-row question=${item.question}>
    ${item.answer ? html`<span slot="answer">${item.answer}</span>` : ''}
    <civic-button
      slot="action"
      variant="link"
      href="#form"
      aria-label="${journeyCopy.review.changeAriaLabel} ${item.question}"
      >${journeyCopy.review.changeLabel}</civic-button
    >
  </civic-summary-list-row>
`;

/**
 * Review / check answers: the synthetic application answers in a grouped
 * Summary List, each row with a Change action (distinct accessible names),
 * and the confirm/back actions. Confirming is narrative only.
 */
export const Review: Story = {
  name: 'Review · check answers',
  render: () => {
    const copy = journeyCopy.review;
    return html`
      <main class="permit-journey">
        ${journeyStepper(3)} ${applicationHeader(copy.title, copy.lead)} ${applicationNotice(copy.noticeTitle, copy.noticeBody)}
        <civic-summary-list label=${copy.summaryLabel}>
          ${demoAnswers.map(
            (section) => html`
              <civic-summary-list-group label=${section.section}>${section.items.map(reviewRow)}</civic-summary-list-group>
            `,
          )}
        </civic-summary-list>
        <div class="permit-journey__actions">
          <civic-button variant="tertiary" href="#form">${copy.back}</civic-button>
          <civic-button variant="primary" href="#pay">${copy.confirm}</civic-button>
        </div>
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Page 8 — Payment handoff
// ---------------------------------------------------------------------------

/**
 * Payment handoff: what the fee would be, and a Dialog standing in for the
 * payment handoff — the same recipe as the sign-in step, nothing is charged.
 */
export const PaymentHandoff: Story = {
  name: 'Payment handoff',
  render: () => {
    const copy = journeyCopy.payment;
    return html`
      <main class="permit-journey">
        ${journeyStepper(4)} ${applicationHeader(copy.title, copy.lead)} ${applicationNotice(copy.noticeTitle, copy.noticeBody)}
        <civic-summary-list label=${copy.summaryLabel}>
          ${copy.rows.map(
            (row) => html`<civic-summary-list-row question=${row.question}><span slot="answer">${row.answer}</span></civic-summary-list-row>`,
          )}
        </civic-summary-list>
        <civic-dialog>
          <civic-dialog-trigger>
            <civic-button variant="primary">${copy.dialogTrigger}</civic-button>
          </civic-dialog-trigger>
          <civic-dialog-content>
            <civic-dialog-header>
              <civic-dialog-title>${copy.dialogTitle}</civic-dialog-title>
              <civic-dialog-description>${copy.dialogBody}</civic-dialog-description>
            </civic-dialog-header>
            <civic-dialog-footer>
              <civic-dialog-close><civic-button variant="tertiary">${copy.dialogCancel}</civic-button></civic-dialog-close>
              <civic-dialog-close><civic-button variant="primary">${copy.dialogContinue}</civic-button></civic-dialog-close>
            </civic-dialog-footer>
          </civic-dialog-content>
        </civic-dialog>
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Page 9 — Confirmation
// ---------------------------------------------------------------------------

/**
 * Confirmation: the Stepper fully completed, a reference number, what happens
 * next, and decorative save/print actions. The final page of the narrative.
 */
export const Confirmation: Story = {
  name: 'Confirmation',
  render: () => {
    const copy = journeyCopy.confirmation;
    return html`
      <main class="permit-journey">
        ${journeyStepper(journeySteps.length)}
        <civic-alert feedback="success">
          ${iconFile}
          <civic-alert-title>${copy.noticeTitle}</civic-alert-title>
          <civic-alert-description>${copy.noticeBody}</civic-alert-description>
        </civic-alert>
        ${applicationHeader(copy.title, copy.lead)}
        <civic-card>
          <civic-card-header>
            <civic-card-title>${copy.nextTitle}</civic-card-title>
            <civic-card-description>${copy.referenceLabel}</civic-card-description>
          </civic-card-header>
          <civic-card-content>
            <civic-typography kind="list">
              ${copy.next.map((item) => html`<li>${item}</li>`)}
            </civic-typography>
          </civic-card-content>
        </civic-card>
        <section aria-label=${copy.actionsTitle}>
          <civic-typography kind="h2">${copy.actionsTitle}</civic-typography>
          <civic-typography kind="muted">${copy.actionsBody}</civic-typography>
          <div class="permit-journey__actions">
            <civic-button variant="secondary">${copy.print}</civic-button>
            <civic-button variant="secondary">${copy.download}</civic-button>
          </div>
        </section>
        <civic-button variant="tertiary" href="#home">${copy.backHome}</civic-button>
      </main>
    `;
  },
};
