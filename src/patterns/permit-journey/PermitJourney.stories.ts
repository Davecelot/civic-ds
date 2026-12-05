import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, svg } from 'lit';

import './permit-journey.css';

import type { ServiceListing } from './data';

import { categories, categoryLabel, eligibilityOptions, journeyCopy, serviceById, services, statusLabel } from './data';

/**
 * # Permit Journey pattern
 *
 * Three pages of a fictional municipal permit journey — home with top tasks,
 * service discovery with search/filter and an empty state, and a service
 * detail page — composed from existing Civic DS components only.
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
 * - The discovery story's search/filter is a small client-side demo over the
 *   rendered rows (see `bindDiscoveryFilter`). A real journey replaces it
 *   with routing or a service call; the markup does not change.
 * - Keyboard operation, visible focus, dark mode, RTL (components mirror
 *   internally), very long strings and 320px reflow follow from the
 *   components' own contracts; the pattern only composes them.
 *
 * ## Component inventory
 * Typography, Card, Item (group/media/content/title/description), Input,
 * Native Select, Empty, Pagination, Breadcrumb, Tabs, Table, Badge, Button,
 * Alert.
 */

const meta: Meta = {
  title: 'Patterns/Permit Journey',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A fictional municipal permit journey built from existing Civic DS components: home with top tasks, service discovery (search, filter, no-results state) and service detail (breadcrumbs, tabs, fees, actions). All content is synthetic demo data; styling comes from semantic tokens only.',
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
          <civic-tabs-list variant="line" aria-label="Permit information">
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
