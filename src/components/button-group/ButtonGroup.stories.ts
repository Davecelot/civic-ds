import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing, svg } from 'lit';

import contract from '../../../spec/components/button-group/contract.json';
import contractDoc from '../../../spec/components/button-group/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { orientation: string };

const chevron = html`<svg slot="leading-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${svg`<path d="m6 9 6 6 6-6" />`}</svg>`;

const group = (a: Partial<Args>, content: unknown) =>
  html`<civic-button-group aria-label="Message actions" orientation=${a.orientation ?? nothing}>${content}</civic-button-group>`;

const outlineButtons = html`
  <civic-button variant="tertiary">Archive</civic-button>
  <civic-button variant="tertiary">Report</civic-button>
  <civic-button variant="tertiary">Snooze</civic-button>
`;

const meta: Meta<Args> = {
  title: 'Components/Button Group',
  component: 'civic-button-group',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: { ...(argsFrom(contract) as Args) },
  render: (a) => group(a, outlineButtons),
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Vertical: Story = { args: { orientation: 'vertical' } };

export const WithSeparator: Story = {
  render: (a) => group(a, html`
    <civic-button variant="secondary">Save</civic-button>
    <civic-button-group-separator></civic-button-group-separator>
    <civic-button variant="secondary" size="icon" aria-label="More save options">${chevron}</civic-button>
  `),
};

export const WithText: Story = {
  render: (a) => group(a, html`
    <civic-button-group-text>Amount</civic-button-group-text>
    <civic-button variant="tertiary">10</civic-button>
    <civic-button variant="tertiary">20</civic-button>
  `),
};

export const Rtl: Story = {
  render: (a) => html`<div dir="rtl">${group(a, outlineButtons)}</div>`,
};

export const Single: Story = {
  render: (a) => group(a, html`<civic-button variant="tertiary">Only</civic-button>`),
};
