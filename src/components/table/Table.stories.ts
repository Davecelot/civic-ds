import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contractDoc from '../../../spec/components/table/contract.md?raw';
import { docsFrom } from '../../stories/contract';

type Args = { selectedRow: string };

const rows = [
  ['ORD-1001', 'Paid', 'Card', '$250.00'],
  ['ORD-1002', 'Pending', 'Transfer', '$150.00'],
  ['ORD-1003', 'Paid', 'Cash', '$350.00'],
  ['ORD-1004', 'Failed', 'Card', '$450.00'],
];

const table = (selectedRow = '') => html`<civic-table style="width:560px">
  <civic-table-caption>Recent orders</civic-table-caption>
  <civic-table-header>
    <civic-table-row>
      <civic-table-head>Order</civic-table-head>
      <civic-table-head>Status</civic-table-head>
      <civic-table-head>Method</civic-table-head>
      <civic-table-head style="text-align:end">Amount</civic-table-head>
    </civic-table-row>
  </civic-table-header>
  <civic-table-body>
    ${rows.map(
      ([order, status, method, amount]) => html`<civic-table-row ?selected=${order === selectedRow}>
        <civic-table-cell>${order}</civic-table-cell><civic-table-cell>${status}</civic-table-cell><civic-table-cell>${method}</civic-table-cell>
        <civic-table-cell style="text-align:end">${amount}</civic-table-cell>
      </civic-table-row>`,
    )}
  </civic-table-body>
  <civic-table-footer>
    <civic-table-row>
      <civic-table-cell>Total</civic-table-cell><civic-table-cell></civic-table-cell><civic-table-cell></civic-table-cell>
      <civic-table-cell style="text-align:end">$1,200.00</civic-table-cell>
    </civic-table-row>
  </civic-table-footer>
</civic-table>`;

const meta: Meta<Args> = {
  title: 'Components/Table',
  component: 'civic-table',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: { selectedRow: { control: 'select', options: ['', ...rows.map((r) => r[0])], description: 'Marks that row as selected (civic-table-row selected).' } },
  args: { selectedRow: '' },
  render: (a) => table(a.selectedRow),
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const SelectedRow: Story = { args: { selectedRow: 'ORD-1002' } };

export const WideInScrollArea: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<civic-scroll-area label="Recent orders" style="max-width:320px">
    ${table()}
    <civic-scroll-bar orientation="horizontal"></civic-scroll-bar>
  </civic-scroll-area>`,
};

export const LabelledByAttribute: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<civic-table aria-label="Stock levels" style="width:360px">
    <civic-table-header><civic-table-row><civic-table-head>Item</civic-table-head><civic-table-head>Units</civic-table-head></civic-table-row></civic-table-header>
    <civic-table-body><civic-table-row><civic-table-cell>Widget</civic-table-cell><civic-table-cell>12</civic-table-cell></civic-table-row></civic-table-body>
  </civic-table>`,
};
