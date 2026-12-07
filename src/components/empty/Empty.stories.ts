import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contractDoc from '../../../spec/components/empty/contract.md?raw';
import { docsFrom } from '../../stories/contract';

// Lucide "folder-code" (ISC), decorative.
const folder = html`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10.5 8 13l2 2.5" /><path d="m14 10.5 2 2.5-2 2.5" /><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" /></svg>`;

const meta: Meta = {
  title: 'Components/Empty',
  component: 'civic-empty',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  render: () => html`<civic-empty>
    <civic-empty-header>
      <civic-empty-media variant="icon">${folder}</civic-empty-media>
      <civic-empty-title>No reports yet</civic-empty-title>
      <civic-empty-description>Reports you create will be listed here. Create the first one to begin.</civic-empty-description>
    </civic-empty-header>
    <civic-empty-content>
      <civic-button>Create report</civic-button>
      <civic-button variant="tertiary">Import report</civic-button>
    </civic-empty-content>
  </civic-empty>`,
};
export default meta;

type Story = StoryObj;

export const Default: Story = {};

export const Outline: Story = {
  render: () => html`<civic-empty style="border: 1px dashed var(--civic-color-border)">
    <civic-empty-header>
      <civic-empty-media variant="icon">${folder}</civic-empty-media>
      <civic-empty-title>The archive is empty</civic-empty-title>
      <civic-empty-description>Add files to keep them in one place.</civic-empty-description>
    </civic-empty-header>
    <civic-empty-content><civic-button variant="tertiary" size="small">Add files</civic-button></civic-empty-content>
  </civic-empty>`,
};

export const DefaultMedia: Story = {
  render: () => html`<civic-empty>
    <civic-empty-header>
      <civic-empty-media>${folder}</civic-empty-media>
      <civic-empty-title>Nothing matches</civic-empty-title>
      <civic-empty-description>Change the search terms. <a href="#clear">Clear filters</a></civic-empty-description>
    </civic-empty-header>
  </civic-empty>`,
};

export const TitleOnly: Story = {
  render: () => html`<civic-empty><civic-empty-header><civic-empty-title>Nothing here</civic-empty-title></civic-empty-header></civic-empty>`,
};

// Illustration composition (SB-0137, SB-0138). The art is decorative: no label, so civic-illustration stays aria-hidden and
// the title says the same thing. One level per surface: a 160px spot (L2) for a whole region, a 64px pictogram (L1) in a panel.

export const FirstUse: Story = {
  render: () => html`<civic-empty>
    <civic-empty-header>
      <civic-empty-media><civic-illustration asset="spot/first-use" size="small"></civic-illustration></civic-empty-media>
      <civic-empty-title>You have no requests yet</civic-empty-title>
      <civic-empty-description>Ask the town hall for a document, a permit or an appointment. Most requests take about ten minutes.</civic-empty-description>
    </civic-empty-header>
    <civic-empty-content><civic-button>Start a request</civic-button></civic-empty-content>
  </civic-empty>`,
};

export const NoResults: Story = {
  render: () => html`<civic-empty>
    <civic-empty-header>
      <civic-empty-media><civic-illustration asset="spot/no-results" size="small"></civic-illustration></civic-empty-media>
      <civic-empty-title>No services match "parking"</civic-empty-title>
      <civic-empty-description>Check the spelling or try a shorter word. <a href="#all-services">See all services</a></civic-empty-description>
    </civic-empty-header>
    <civic-empty-content><civic-button variant="secondary">Clear the search</civic-button></civic-empty-content>
  </civic-empty>`,
};

export const Success: Story = {
  render: () => html`<civic-empty>
    <civic-empty-header>
      <civic-empty-media><civic-illustration asset="spot/success" size="small"></civic-illustration></civic-empty-media>
      <civic-empty-title>Your request is sent</civic-empty-title>
      <civic-empty-description>We will reply by email within five working days. You can follow it in your requests.</civic-empty-description>
    </civic-empty-header>
    <civic-empty-content><civic-button variant="secondary">See my requests</civic-button></civic-empty-content>
  </civic-empty>`,
};

// The Alert carries the message people must hear; the spot only shows that this region could not load. Never red.
export const Offline: Story = {
  render: () => html`<div style="display: grid; gap: var(--civic-space-stack-loose); max-width: 480px">
    <civic-alert>
      <civic-alert-title>You are offline</civic-alert-title>
      <civic-alert-description>The opening hours could not load. Check your connection, then try again.</civic-alert-description>
    </civic-alert>
    <civic-empty>
      <civic-empty-header>
        <civic-empty-media><civic-illustration asset="spot/error-offline" size="small"></civic-illustration></civic-empty-media>
        <civic-empty-title>Opening hours are not available</civic-empty-title>
        <civic-empty-description>The town hall is open Monday to Friday. Call the counter if you need today's hours.</civic-empty-description>
      </civic-empty-header>
      <civic-empty-content><civic-button variant="secondary">Try again</civic-button></civic-empty-content>
    </civic-empty>
  </div>`,
};

export const ServicePanel: Story = {
  render: () => html`<civic-empty style="max-width: 360px">
    <civic-empty-header>
      <civic-empty-media><civic-illustration asset="pictogram/permit" size="medium"></civic-illustration></civic-empty-media>
      <civic-empty-title>No permits on file</civic-empty-title>
      <civic-empty-description>Building and roadworks permits you apply for will be listed here.</civic-empty-description>
    </civic-empty-header>
    <civic-empty-content><civic-button size="small" variant="secondary">Apply for a permit</civic-button></civic-empty-content>
  </civic-empty>`,
};
