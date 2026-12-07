import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing, svg } from 'lit';

import './report-issue.css';

import {
  demoAnswers,
  journeyCopy,
  journeySteps,
  relatedServices,
  reportCategories,
  trackingHistory,
  trackingStageLabel,
} from './data';

/**
 * # Report a Problem pattern
 *
 * A fictional municipal **Report a problem** journey composed from existing
 * Civic DS components only: a service overview (the shared service-content
 * anatomy), a category chooser, a location step, a details step with an
 * accessible native photo upload (including an upload-error state), contact
 * details, check answers, a confirmation with a reference, a tracking page
 * and a paused/unavailable state.
 *
 * ## What this pattern is
 * A thin, accessible composition recipe. It introduces **no new components**
 * and **no routing**: page transitions in the stories are visual only (plain
 * `#anchor` hrefs). It is the first archetype from the service-patterns
 * taxonomy; product teams can copy a page layout and swap in their own data.
 *
 * ## How to adapt it
 * - Replace `data.ts` with your own content source; every string in the
 *   stories comes from it.
 * - All styling comes from semantic tokens (`--civic-color-*`,
 *   `--civic-space-*`, ...) declared in `report-issue.css`; no hard-coded
 *   colors, fonts or sizes live here, so the pattern follows the demo brand
 *   (Saint-Oradoux) and the Storybook mode toolbar automatically.
 * - The photo upload is a plain native `input type=file` inside a labelled
 *   Field. It will be replaced by the pending File Upload contract; swap the
 *   control out then, keeping the Field wrapper and its messaging.
 * - Every page ends the same way: contact/help → related services → the
 *   three-level page-feedback question → the demo notice.
 * - Keyboard operation, visible focus, dark mode, RTL and 320px reflow
 *   follow from the components' own contracts; the pattern only composes.
 *
 * ## Component inventory
 * Typography, Alert, Badge, Breadcrumb, Button, Card, Checkbox, Field
 * (set/group/label/description/error), Input, Item, Native Select, Radio
 * Group, Separator, Summary List, Table, Textarea, Stepper.
 */

const meta: Meta = {
  title: 'Patterns/Report a Problem',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A fictional municipal “Report a problem” journey built from existing Civic DS components: service overview with the shared service-content anatomy, category, location, details with an accessible native photo upload (and an upload-error state), contact details, check answers, confirmation with a reference, tracking status and a paused state with a disabled submit and a readable reason. All content is synthetic demo data; styling comes from semantic tokens only.',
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

const iconFlag = icon(svg`<path d="M4 22V4c4-2 8 2 12 0v10c-4 2-8-2-12 0" /><path d="M4 2v2" />`);
const iconFile = icon(
  svg`<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" /><path d="M15 2v5h5" />`,
);
const iconInfo = icon(svg`<circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />`);
const iconCamera = icon(
  svg`<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z" /><circle cx="12" cy="13" r="3" />`,
);

// ---------------------------------------------------------------------------
// Shared fragments
// ---------------------------------------------------------------------------

const pageHeader = (title: string, lead: string) => html`
  <header>
    <civic-typography kind="h1">${title}</civic-typography>
    <civic-typography kind="lead">${lead}</civic-typography>
  </header>
`;

const journeyStepper = (currentStep: number) => html`
  <div class="report-issue__steps" role="region" aria-label="Report steps" tabindex="0">
    <civic-stepper label="Report steps">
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

const demoNotice = () => html`
  <civic-typography kind="muted" class="report-issue__demo">${journeyCopy.shared.demoNotice}</civic-typography>
`;

/**
 * The shared page ending, in a fixed order: contact/help → related services
 * → the three-level page-feedback question → the demonstration notice.
 */
const pageEnding = () => {
  const shared = journeyCopy.shared;
  const overview = journeyCopy.overview;
  return html`
    <civic-separator></civic-separator>
    <civic-card size="small">
      <civic-card-header>
        <civic-card-title>${overview.contactTitle}</civic-card-title>
        <civic-card-description>${overview.contactBody}</civic-card-description>
      </civic-card-header>
    </civic-card>

    <section aria-label=${shared.relatedTitle}>
      <civic-typography kind="h2">${shared.relatedTitle}</civic-typography>
      <civic-item-group>
        ${relatedServices.map(
          (service) => html`
            <civic-item href="#report-home">
              <civic-item-media variant="icon">${iconFile}</civic-item-media>
              <civic-item-content>
                <civic-item-title>${service.title}</civic-item-title>
                <civic-item-description>${service.description}</civic-item-description>
              </civic-item-content>
            </civic-item>
            <civic-item-separator></civic-item-separator>
          `,
        )}
      </civic-item-group>
    </section>

    <civic-field-set legend=${shared.feedbackTitle}>
      <civic-field-description>${shared.feedbackHint}</civic-field-description>
      <civic-field>
        <civic-radio-group aria-label=${shared.feedbackTitle} name="page-feedback">
          ${shared.feedbackOptions.map((option) => html`<civic-radio-group-item value=${option} label=${option}></civic-radio-group-item>`)}
        </civic-radio-group>
      </civic-field>
    </civic-field-set>

    <civic-typography kind="muted">${overview.lastUpdated}</civic-typography>
    ${demoNotice()}
  `;
};

// ---------------------------------------------------------------------------
// Page 1 — Service overview (shared service-content anatomy)
// ---------------------------------------------------------------------------

/**
 * The service's front door: the shared service-content anatomy — purpose,
 * what happens next, requirements, processing time, responsible team — plus
 * the start action and the standard page ending.
 */
export const ServiceOverview: Story = {
  render: () => {
    const copy = journeyCopy.overview;
    return html`
      <main class="report-issue">
        ${pageHeader(journeyCopy.landing.title, copy.lead)}

        <section aria-label=${copy.purposeTitle}>
          <civic-typography kind="h2">${copy.purposeTitle}</civic-typography>
          <civic-typography kind="p">${copy.purposeBody}</civic-typography>
        </section>

        <civic-alert feedback="danger">
          ${iconFlag}
          <civic-alert-title>${journeyCopy.landing.urgentTitle}</civic-alert-title>
          <civic-alert-description>${journeyCopy.landing.urgentBody}</civic-alert-description>
        </civic-alert>

        <section aria-label=${copy.nextTitle}>
          <civic-typography kind="h2">${copy.nextTitle}</civic-typography>
          <civic-typography kind="list">
            ${copy.next.map((item) => html`<li>${item}</li>`)}
          </civic-typography>
        </section>

        <section aria-label=${copy.requirementsTitle}>
          <civic-typography kind="h2">${copy.requirementsTitle}</civic-typography>
          <civic-typography kind="list">
            ${copy.requirements.map((item) => html`<li>${item}</li>`)}
          </civic-typography>
        </section>

        <section aria-label=${copy.processingTitle}>
          <civic-typography kind="h2">${copy.processingTitle}</civic-typography>
          <civic-typography kind="p">${copy.processingBody}</civic-typography>
          <civic-typography kind="p"><civic-badge variant="secondary">${copy.teamTitle}</civic-badge> ${copy.teamBody}</civic-typography>
        </section>

        <div class="report-issue__actions">
          <civic-button variant="primary" href="#category">${copy.start}</civic-button>
          <civic-button variant="tertiary" href="#tracking">Track an existing report</civic-button>
        </div>

        ${pageEnding()}
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Page 2 — Category (landing / category step)
// ---------------------------------------------------------------------------

/**
 * The first report step: a category chooser as linked rows, with the urgent
 * warning and the demo notice. Choosing a category is narrative only.
 */
export const Category: Story = {
  render: () => {
    const copy = journeyCopy.category;
    const landing = journeyCopy.landing;
    return html`
      <main class="report-issue">
        ${journeyStepper(0)} ${pageHeader(copy.title, copy.lead)}
        <civic-alert>
          ${iconInfo}
          <civic-alert-title>${landing.noticeTitle}</civic-alert-title>
          <civic-alert-description>${landing.noticeBody}</civic-alert-description>
        </civic-alert>

        <section aria-label=${landing.categoriesTitle}>
          <civic-typography kind="h2">${landing.categoriesTitle}</civic-typography>
          <civic-typography kind="muted">${landing.categoriesDescription}</civic-typography>
          <ul class="report-issue__categories">
            ${reportCategories.map(
              (category) => html`
                <li>
                  <a href="#location" data-category=${category.id}>
                    <span class="report-issue__category-title">${category.label}</span>
                    <span class="report-issue__category-description">${category.description}</span>
                  </a>
                </li>
              `,
            )}
          </ul>
          <div class="report-issue__actions">
            <civic-button variant="tertiary" href="#details">${copy.otherLabel}</civic-button>
            <civic-button variant="tertiary" href="#overview">${copy.back}</civic-button>
          </div>
        </section>

        ${demoNotice()}
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Page 3 — Location
// ---------------------------------------------------------------------------

/**
 * The location step: address, optional extra detail and a demo ward select,
 * all inside a labelled field set. Nothing is geocoded; the ward list is a
 * static demo list.
 */
export const Location: Story = {
  name: 'Location',
  render: () => {
    const copy = journeyCopy.location;
    return html`
      <main class="report-issue">
        ${journeyStepper(1)} ${pageHeader(copy.title, copy.lead)}
        <civic-field-set legend=${copy.title}>
          <civic-field-group>
            <civic-input
              label=${copy.addressLabel}
              name="address"
              description=${copy.addressDescription}
              autocomplete="street-address"
            ></civic-input>
            <civic-input
              label=${copy.detailLabel}
              name="location-detail"
              description=${copy.detailDescription}
            ></civic-input>
            <civic-native-select label=${copy.wardLabel} name="ward" description=${copy.wardDescription}>
              ${copy.wards.map((ward) => html`<option value=${ward}>${ward}</option>`)}
            </civic-native-select>
          </civic-field-group>
        </civic-field-set>
        <div class="report-issue__actions">
          <civic-button variant="tertiary" href="#category">${copy.back}</civic-button>
          <civic-button variant="primary" href="#details">${copy.continue}</civic-button>
        </div>
        ${demoNotice()}
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Pages 4–5 — Details + photo upload (normal and error states)
// ---------------------------------------------------------------------------

const photoUpload = (errored: boolean) => {
  const copy = journeyCopy.details;
  return html`
    <civic-field class="report-issue__upload" validation=${errored ? 'error' : nothing}>
      <civic-field-label>${copy.uploadLabel}</civic-field-label>
      <civic-field-description>${copy.uploadDescription}</civic-field-description>
      <input type="file" name="photo" accept="image/jpeg,image/png" />
      ${errored
        ? html`<civic-field-error>${journeyCopy.uploadError.errorTitle}: no file could be received. Try again or continue without a photo.</civic-field-error>`
        : ''}
      ${errored
        ? html`<civic-badge variant="tertiary">${copy.uploadNone}</civic-badge>`
        : html`<civic-badge variant="secondary">${copy.uploadSelected}</civic-badge>`}
    </civic-field>
  `;
};

const detailsPage = (errored: boolean) => {
  const copy = errored ? journeyCopy.uploadError : journeyCopy.details;
  return html`
    <main class="report-issue">
      ${journeyStepper(2)} ${pageHeader(copy.title, copy.lead)}
      ${errored
        ? html`<civic-alert feedback="danger">
            ${iconCamera}
            <civic-alert-title>${journeyCopy.uploadError.errorTitle}</civic-alert-title>
            <civic-alert-description>${journeyCopy.uploadError.errorBody}</civic-alert-description>
          </civic-alert>`
        : ''}
      <civic-field-set legend=${copy.title}>
        <civic-field-group>
          <civic-textarea
            label=${journeyCopy.details.descriptionLabel}
            name="description"
            description=${journeyCopy.details.descriptionDescription}
          ></civic-textarea>
          <civic-native-select
            label=${journeyCopy.details.ageLabel}
            name="age"
          >
            ${journeyCopy.details.ageOptions.map((option) => html`<option value=${option}>${option}</option>`)}
          </civic-native-select>
        </civic-field-group>
      </civic-field-set>
      ${photoUpload(errored)}
      <div class="report-issue__actions">
        <civic-button variant="tertiary" href="#location">${journeyCopy.details.back}</civic-button>
        <civic-button variant="primary" href="#contact">${journeyCopy.details.continue}</civic-button>
        ${errored ? html`<civic-button variant="secondary">${journeyCopy.uploadError.retry}</civic-button>` : ''}
      </div>
      ${demoNotice()}
    </main>
  `;
};

/**
 * The details step: description, how long the problem has been there, and
 * the photo upload as an accessible native `input type=file` in a labelled
 * Field with clear selected/none messaging.
 */
export const Details: Story = {
  render: () => detailsPage(false),
};

/**
 * The upload-error state: the same details page after a failed photo
 * upload — a danger Alert, the Field in its error validation state with a
 * readable message, and a “no photo selected” badge.
 */
export const DetailsUploadError: Story = {
  render: () => detailsPage(true),
};

// ---------------------------------------------------------------------------
// Page 6 — Contact details
// ---------------------------------------------------------------------------

/**
 * The contact step: name, email, an optional text-updates choice and the
 * anonymous-reporting checkbox, whose consequence is spelled out.
 */
export const Contact: Story = {
  render: () => {
    const copy = journeyCopy.contact;
    return html`
      <main class="report-issue">
        ${journeyStepper(3)} ${pageHeader(copy.title, copy.lead)}
        <civic-field-set legend=${copy.title}>
          <civic-field-group>
            <civic-input
              label=${copy.nameLabel}
              name="name"
              description=${copy.nameDescription}
              autocomplete="name"
            ></civic-input>
            <civic-input
              type="email"
              label=${copy.emailLabel}
              name="email"
              description=${copy.emailDescription}
              autocomplete="email"
            ></civic-input>
            <civic-checkbox name="updates" label=${copy.updatesLabel} description=${copy.updatesHint}></civic-checkbox>
            <civic-checkbox name="anonymous" label=${copy.anonymousLabel} description=${copy.anonymousHint}></civic-checkbox>
          </civic-field-group>
        </civic-field-set>
        <div class="report-issue__actions">
          <civic-button variant="tertiary" href="#details">${copy.back}</civic-button>
          <civic-button variant="primary" href="#review">${copy.continue}</civic-button>
        </div>
        ${demoNotice()}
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
      href="#details"
      aria-label="${journeyCopy.review.changeAriaLabel} ${item.question}"
      >${journeyCopy.review.changeLabel}</civic-button
    >
  </civic-summary-list-row>
`;

/**
 * Review / check answers: the synthetic report answers in a grouped Summary
 * List, each row with a Change action (distinct accessible names), and the
 * send/back actions. Sending is narrative only.
 */
export const Review: Story = {
  render: () => {
    const copy = journeyCopy.review;
    return html`
      <main class="report-issue">
        ${journeyStepper(4)} ${pageHeader(copy.title, copy.lead)}
        <civic-alert>
          ${iconInfo}
          <civic-alert-title>${copy.noticeTitle}</civic-alert-title>
          <civic-alert-description>${copy.noticeBody}</civic-alert-description>
        </civic-alert>
        <civic-summary-list label=${copy.summaryLabel}>
          ${demoAnswers.map(
            (section) => html`
              <civic-summary-list-group label=${section.section}>${section.items.map(reviewRow)}</civic-summary-list-group>
            `,
          )}
        </civic-summary-list>
        <div class="report-issue__actions">
          <civic-button variant="tertiary" href="#contact">${copy.back}</civic-button>
          <civic-button variant="primary" href="#confirmation">${copy.send}</civic-button>
        </div>
        ${demoNotice()}
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Page 8 — Confirmation
// ---------------------------------------------------------------------------

/**
 * Confirmation: the Stepper completed, the reference number, what happens
 * next and the tracking link. The final page of the narrative.
 */
export const Confirmation: Story = {
  name: 'Confirmation',
  render: () => {
    const copy = journeyCopy.confirmation;
    return html`
      <main class="report-issue">
        ${journeyStepper(journeySteps.length)}
        <civic-alert feedback="success">
          ${iconFile}
          <civic-alert-title>${copy.noticeTitle}</civic-alert-title>
          <civic-alert-description>${copy.noticeBody}</civic-alert-description>
        </civic-alert>
        ${pageHeader(copy.title, copy.lead)}
        <section aria-label=${copy.nextTitle}>
          <civic-typography kind="h2">${copy.nextTitle}</civic-typography>
          <civic-typography kind="list">
            ${copy.next.map((item) => html`<li>${item}</li>`)}
          </civic-typography>
        </section>
        <div class="report-issue__actions">
          <civic-button variant="primary" href="#tracking">${copy.track}</civic-button>
          <civic-button variant="secondary">${copy.print}</civic-button>
          <civic-button variant="tertiary" href="#category">${copy.backHome}</civic-button>
        </div>
        ${pageEnding()}
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Page 9 — Tracking status
// ---------------------------------------------------------------------------

/**
 * Tracking status: a reference lookup, the current status as a Badge, the
 * history in a Table named by its caption, and the standard page ending.
 */
export const Tracking: Story = {
  render: () => {
    const copy = journeyCopy.tracking;
    const current = trackingHistory[trackingHistory.length - 1];
    return html`
      <main class="report-issue">
        ${pageHeader(copy.title, copy.lead)}
        <civic-alert>
          ${iconInfo}
          <civic-alert-title>${copy.noticeTitle}</civic-alert-title>
          <civic-alert-description>${copy.noticeBody}</civic-alert-description>
        </civic-alert>
        <civic-card size="small">
          <civic-card-header>
            <civic-card-title>${copy.lookupLabel}</civic-card-title>
            <civic-card-description>${copy.lookupDescription}</civic-card-description>
          </civic-card-header>
          <civic-card-content>
            <civic-input label=${copy.lookupLabel} name="reference" description=${copy.lookupDescription} value="RP-2026-0387"></civic-input>
          </civic-card-content>
          <civic-card-footer>
            <civic-button variant="secondary">${copy.lookup}</civic-button>
          </civic-card-footer>
        </civic-card>

        <section aria-label=${copy.statusLabel}>
          <civic-typography kind="h2">${copy.statusLabel}</civic-typography>
          <div class="report-issue__badges">
            <civic-badge variant="secondary">${current ? trackingStageLabel[current.stage] : ''}</civic-badge>
            <civic-badge variant="ghost">${current?.date ?? ''}</civic-badge>
          </div>
          <civic-typography kind="p">${copy.outcomeBody}</civic-typography>
        </section>

        <section aria-label=${copy.historyLabel}>
          <civic-typography kind="h2">${copy.historyLabel}</civic-typography>
          <div class="report-issue__table">
            <civic-table>
              <civic-table-caption>${copy.historyCaption}</civic-table-caption>
              <civic-table-header>
                <civic-table-row>
                  <civic-table-head scope="col">${copy.dateHeader}</civic-table-head>
                  <civic-table-head scope="col">${copy.stageHeader}</civic-table-head>
                  <civic-table-head scope="col">${copy.noteHeader}</civic-table-head>
                </civic-table-row>
              </civic-table-header>
              <civic-table-body>
                ${trackingHistory.map(
                  (entry) => html`
                    <civic-table-row>
                      <civic-table-cell>${entry.date}</civic-table-cell>
                      <civic-table-cell>${trackingStageLabel[entry.stage]}</civic-table-cell>
                      <civic-table-cell>${entry.note}</civic-table-cell>
                    </civic-table-row>
                  `,
                )}
              </civic-table-body>
            </civic-table>
          </div>
        </section>

        ${pageEnding()}
      </main>
    `;
  },
};

// ---------------------------------------------------------------------------
// Page 10 — Paused / unavailable state
// ---------------------------------------------------------------------------

/**
 * The paused state: a danger Alert names the outage, the submit button is
 * disabled with the reason readable in the alert and the “why” section, and
 * tracking stays reachable. Nothing can be sent while paused.
 */
export const Paused: Story = {
  render: () => {
    const copy = journeyCopy.paused;
    return html`
      <main class="report-issue">
        ${journeyStepper(0)} ${pageHeader(copy.title, copy.lead)}
        <civic-alert feedback="danger">
          ${iconFlag}
          <civic-alert-title>${copy.noticeTitle}</civic-alert-title>
          <civic-alert-description>${copy.noticeBody}</civic-alert-description>
        </civic-alert>
        <section aria-label=${copy.reasonHeading}>
          <civic-typography kind="h2">${copy.reasonHeading}</civic-typography>
          <civic-typography kind="p">${copy.reasonBody}</civic-typography>
        </section>
        <div class="report-issue__actions">
          <civic-button variant="primary" disabled>${copy.submit}</civic-button>
          <civic-button variant="tertiary" href="#tracking">${copy.trackLink}</civic-button>
        </div>
        ${demoNotice()}
      </main>
    `;
  },
};
