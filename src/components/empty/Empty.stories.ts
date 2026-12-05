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
