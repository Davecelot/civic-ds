import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contract from '../../../spec/components/breadcrumb/contract.json';
import contractDoc from '../../../spec/components/breadcrumb/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { label: string };

const meta: Meta<Args> = {
  title: 'Components/Breadcrumb',
  component: 'civic-breadcrumb',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: argsFrom(contract),
  render: ({ label }) => html`<civic-breadcrumb label=${label}>
    <civic-breadcrumb-list>
      <civic-breadcrumb-item><civic-breadcrumb-link href="#home">Home</civic-breadcrumb-link></civic-breadcrumb-item>
      <civic-breadcrumb-separator></civic-breadcrumb-separator>
      <civic-breadcrumb-item><civic-breadcrumb-link href="#library">Library</civic-breadcrumb-link></civic-breadcrumb-item>
      <civic-breadcrumb-separator></civic-breadcrumb-separator>
      <civic-breadcrumb-item><civic-breadcrumb-page>Reports</civic-breadcrumb-page></civic-breadcrumb-item>
    </civic-breadcrumb-list>
  </civic-breadcrumb>`,
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const WithEllipsis: Story = {
  render: ({ label }) => html`<civic-breadcrumb label=${label}>
    <civic-breadcrumb-list>
      <civic-breadcrumb-item><civic-breadcrumb-link href="#home">Home</civic-breadcrumb-link></civic-breadcrumb-item>
      <civic-breadcrumb-separator></civic-breadcrumb-separator>
      <civic-breadcrumb-item><civic-breadcrumb-ellipsis></civic-breadcrumb-ellipsis></civic-breadcrumb-item>
      <civic-breadcrumb-separator></civic-breadcrumb-separator>
      <civic-breadcrumb-item><civic-breadcrumb-link href="#archive">Archive</civic-breadcrumb-link></civic-breadcrumb-item>
      <civic-breadcrumb-separator></civic-breadcrumb-separator>
      <civic-breadcrumb-item><civic-breadcrumb-page>Annual report</civic-breadcrumb-page></civic-breadcrumb-item>
    </civic-breadcrumb-list>
  </civic-breadcrumb>`,
};

export const CustomSeparator: Story = {
  render: ({ label }) => html`<civic-breadcrumb label=${label}>
    <civic-breadcrumb-list>
      <civic-breadcrumb-item><civic-breadcrumb-link href="#home">Home</civic-breadcrumb-link></civic-breadcrumb-item>
      <civic-breadcrumb-separator>/</civic-breadcrumb-separator>
      <civic-breadcrumb-item><civic-breadcrumb-page>Reports</civic-breadcrumb-page></civic-breadcrumb-item>
    </civic-breadcrumb-list>
  </civic-breadcrumb>`,
};

export const Wrapping: Story = {
  render: ({ label }) => html`<div style="width: 220px"><civic-breadcrumb label=${label}>
    <civic-breadcrumb-list>
      <civic-breadcrumb-item><civic-breadcrumb-link href="#a">Organization settings</civic-breadcrumb-link></civic-breadcrumb-item>
      <civic-breadcrumb-separator></civic-breadcrumb-separator>
      <civic-breadcrumb-item><civic-breadcrumb-link href="#b">Billing and invoices</civic-breadcrumb-link></civic-breadcrumb-item>
      <civic-breadcrumb-separator></civic-breadcrumb-separator>
      <civic-breadcrumb-item><civic-breadcrumb-page>Invoice history</civic-breadcrumb-page></civic-breadcrumb-item>
    </civic-breadcrumb-list>
  </civic-breadcrumb></div>`,
};
