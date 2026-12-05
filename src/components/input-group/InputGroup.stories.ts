import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing, svg } from 'lit';

import contract from '../../../spec/components/input-group/contract.json';
import contractDoc from '../../../spec/components/input-group/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { validation: string };

// Lucide "search", "copy" (ISC), decorative.
const icon = (paths: unknown) => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const search = icon(svg`<circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />`);
const copy = icon(svg`<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />`);

const meta: Meta<Args> = {
  title: 'Components/Input Group',
  component: 'civic-input-group',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: { ...(argsFrom(contract) as Args) },
  render: (a) => html`<civic-input-group validation=${a.validation ?? nothing} style="max-width:24rem">
    <civic-input hide-label label="Search" placeholder="Search..."></civic-input>
    <civic-input-group-addon>${search}</civic-input-group-addon>
  </civic-input-group>`,
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Invalid: Story = { args: { validation: 'error' } };

export const WithText: Story = {
  render: () => html`<civic-input-group style="max-width:24rem">
    <civic-input hide-label label="Amount" placeholder="0.00"></civic-input>
    <civic-input-group-addon><civic-input-group-text>$</civic-input-group-text></civic-input-group-addon>
    <civic-input-group-addon align="inline-end"><civic-input-group-text>USD</civic-input-group-text></civic-input-group-addon>
  </civic-input-group>`,
};

export const WithButton: Story = {
  render: () => html`<civic-input-group style="max-width:24rem">
    <input aria-label="Share link" value="https://example.com/share/42" readonly />
    <civic-input-group-addon align="inline-end">
      <civic-input-group-button size="icon-tiny" aria-label="Copy link">${copy}</civic-input-group-button>
    </civic-input-group-addon>
  </civic-input-group>`,
};

export const NativeInput: Story = {
  render: (a) => html`<civic-input-group aria-label="Website" validation=${a.validation ?? nothing} style="max-width:24rem">
    <input aria-label="Website" placeholder="example.com" />
    <civic-input-group-addon><civic-input-group-text>https://</civic-input-group-text></civic-input-group-addon>
  </civic-input-group>`,
};

export const TextareaFooter: Story = {
  render: () => html`<civic-input-group style="max-width:24rem">
    <textarea aria-label="Message" rows="3" placeholder="Write a message"></textarea>
    <civic-input-group-addon align="block-end">
      <civic-input-group-text>0 / 280</civic-input-group-text>
      <civic-input-group-button variant="primary" size="small">Send</civic-input-group-button>
    </civic-input-group-addon>
  </civic-input-group>`,
};

export const CivicTextareaFooter: Story = {
  render: () => html`<civic-input-group style="max-width:24rem">
    <civic-textarea label="Message" hide-label rows="3" placeholder="Write a message"></civic-textarea>
    <civic-input-group-addon align="block-end">
      <civic-input-group-text>0 / 280</civic-input-group-text>
      <civic-input-group-button variant="primary" size="small">Send</civic-input-group-button>
    </civic-input-group-addon>
  </civic-input-group>`,
};

export const InForm: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<form id="demo"><civic-input-group style="max-width:24rem">
    <input name="query" aria-label="Query" value="draft" />
    <civic-input-group-addon align="inline-end"><civic-input-group-button type="submit" variant="secondary">Go</civic-input-group-button></civic-input-group-addon>
  </civic-input-group></form>`,
};

export const ButtonDisabled: Story = {
  render: () => html`<civic-input-group style="max-width:24rem">
    <input aria-label="Code" />
    <civic-input-group-addon align="inline-end"><civic-input-group-button disabled>Apply</civic-input-group-button></civic-input-group-addon>
  </civic-input-group>`,
};

export const BlockStart: Story = {
  render: () => html`<civic-input-group aria-label="Comment" style="max-width:24rem">
    <textarea aria-label="Comment" rows="2"></textarea>
    <civic-input-group-addon align="block-start"><civic-input-group-text>Comment</civic-input-group-text></civic-input-group-addon>
  </civic-input-group>`,
};
