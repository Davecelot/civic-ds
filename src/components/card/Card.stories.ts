import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contract from '../../../spec/components/card/contract.json';
import contractDoc from '../../../spec/components/card/contract.md?raw';
import { argsFrom, argTypesFrom, matrixOf, docsFrom } from '../../stories/contract';

type Args = { size: string };

const card = (size?: string, withAction = false, withFooter = true) => html`<civic-card size=${size ?? 'medium'} style="width: 360px">
  <civic-card-header>
    <civic-card-title>Weekly summary</civic-card-title>
    <civic-card-description>Activity from the last seven days.</civic-card-description>
    ${withAction ? html`<civic-card-action><civic-button variant="tertiary" size="small">Refresh</civic-button></civic-card-action>` : ''}
  </civic-card-header>
  <civic-card-content>Totals and trends appear here.</civic-card-content>
  ${withFooter ? html`<civic-card-footer><civic-button>View report</civic-button></civic-card-footer>` : ''}
</civic-card>`;

const meta: Meta<Args> = {
  title: 'Components/Card',
  component: 'civic-card',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: argsFrom(contract),
  render: ({ size }) => card(size),
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Small: Story = { args: { size: 'small' } };

export const WithAction: Story = { render: ({ size }) => card(size, true) };

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => matrixOf(contract, (c) => card(c.size, true)),
};

export const ContentOnly: Story = {
  render: () => html`<civic-card style="width: 360px"><civic-card-content>Just content, no header.</civic-card-content></civic-card>`,
};
