import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';

import contract from '../../../spec/components/item/contract.json';
import contractDoc from '../../../spec/components/item/contract.md?raw';
import { argsFrom, argTypesFrom, matrixOf, docsFrom } from '../../stories/contract';

type Args = { variant: string; size: string; href: string };

// Lucide "file" (ISC), decorative.
const file = html`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /></svg>`;

const portrait = `data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><rect width='80' height='80' fill='#888'/><circle cx='40' cy='40' r='20' fill='#ddd'/></svg>")}`;

const item = (a: Partial<Args>, withActions = false) => html`<civic-item variant=${a.variant ?? nothing} size=${a.size ?? nothing} href=${a.href || nothing} style="width: 420px">
  <civic-item-media variant="icon">${file}</civic-item-media>
  <civic-item-content>
    <civic-item-title>Quarterly plan</civic-item-title>
    <civic-item-description>Edited yesterday by the planning team.</civic-item-description>
  </civic-item-content>
  ${withActions ? html`<civic-item-actions><civic-button size="small" variant="tertiary">Open</civic-button></civic-item-actions>` : nothing}
</civic-item>`;

const meta: Meta<Args> = {
  title: 'Components/Item',
  component: 'civic-item',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: { ...(argsFrom(contract) as Args), href: '' },
  render: (a) => item(a),
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => matrixOf(contract, (c) => item({ variant: c.variant, size: c.size })),
};

export const WithActions: Story = { render: (a) => item(a, true) };

export const AsLink: Story = { args: { href: '#plan', variant: 'tertiary' } };

export const MediaVariants: Story = {
  render: () => html`<div style="display:grid;gap:12px;width:420px">
    <civic-item variant="tertiary"><civic-item-media>${file}</civic-item-media><civic-item-content><civic-item-title>Default media</civic-item-title></civic-item-content></civic-item>
    <civic-item variant="tertiary"><civic-item-media variant="icon">${file}</civic-item-media><civic-item-content><civic-item-title>Icon media</civic-item-title></civic-item-content></civic-item>
    <civic-item variant="tertiary"><civic-item-media variant="image"><img alt="" src=${portrait} /></civic-item-media><civic-item-content><civic-item-title>Image media</civic-item-title></civic-item-content></civic-item>
  </div>`,
};

export const HeaderAndFooter: Story = {
  render: () => html`<civic-item variant="tertiary" style="width: 420px">
    <civic-item-header><span>Draft</span><span>3 min read</span></civic-item-header>
    <civic-item-content>
      <civic-item-title>Release notes</civic-item-title>
      <civic-item-description>Changes shipped this month, grouped by area.</civic-item-description>
    </civic-item-content>
    <civic-item-footer><span>Updated today</span><civic-button size="small" variant="ghost">Edit</civic-button></civic-item-footer>
  </civic-item>`,
};

export const Group: Story = {
  render: () => html`<civic-item-group style="width: 420px">
    <civic-item>
      <civic-item-media variant="icon">${file}</civic-item-media>
      <civic-item-content><civic-item-title>Quarterly plan</civic-item-title><civic-item-description>Edited yesterday.</civic-item-description></civic-item-content>
      <civic-item-actions><civic-button size="small" variant="tertiary">Open</civic-button></civic-item-actions>
    </civic-item>
    <civic-item-separator></civic-item-separator>
    <civic-item>
      <civic-item-media variant="icon">${file}</civic-item-media>
      <civic-item-content><civic-item-title>Budget</civic-item-title><civic-item-description>Edited last week.</civic-item-description></civic-item-content>
      <civic-item-actions><civic-button size="small" variant="tertiary">Open</civic-button></civic-item-actions>
    </civic-item>
    <civic-item-separator></civic-item-separator>
    <civic-item href="#notes"><civic-item-content><civic-item-title>Notes</civic-item-title></civic-item-content></civic-item>
  </civic-item-group>`,
};

export const TwoContentBlocks: Story = {
  render: () => html`<civic-item variant="tertiary" style="width: 420px">
    <civic-item-content><civic-item-title>Storage</civic-item-title><civic-item-description>Used by your workspace.</civic-item-description></civic-item-content>
    <civic-item-content>42 GB</civic-item-content>
  </civic-item>`,
};
