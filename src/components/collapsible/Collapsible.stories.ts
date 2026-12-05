import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contract from '../../../spec/components/collapsible/contract.json';
import contractDoc from '../../../spec/components/collapsible/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { expanded: boolean; disabled: boolean };

// Lucide "chevrons-up-down" (ISC), decorative.
const chevrons = html`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" /></svg>`;

const item = (text: string) => html`<div style="border:1px solid #d4d4d4;border-radius:6px;padding:8px 16px;font:14px/20px system-ui">${text}</div>`;

const collapsible = (a: Partial<Args>) => html`<civic-collapsible ?expanded=${a.expanded} ?disabled=${a.disabled} style="display:block;width:350px">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;font:14px/20px system-ui">
    <strong>Order details</strong>
    <civic-collapsible-trigger aria-label="Toggle details">${chevrons}</civic-collapsible-trigger>
  </div>
  ${item('Shipping address')}
  <civic-collapsible-content style="display:block">
    <div style="display:grid;gap:8px;padding-top:8px">${item('Billing address')}${item('Delivery notes')}<a href="#more" style="font:14px/20px system-ui">More about this order</a></div>
  </civic-collapsible-content>
</civic-collapsible>`;

const meta: Meta<Args> = {
  title: 'Components/Collapsible',
  component: 'civic-collapsible',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: argsFrom(contract),
  render: (a) => collapsible(a),
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Open: Story = { args: { expanded: true } };

export const Disabled: Story = { args: { disabled: true } };

export const TextTrigger: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<civic-collapsible style="display:block;width:350px;font:14px/20px system-ui">
    <civic-collapsible-trigger>Show more options</civic-collapsible-trigger>
    <civic-collapsible-content style="display:block"><p>Extra options appear here.</p></civic-collapsible-content>
  </civic-collapsible>`,
};
