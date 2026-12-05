import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contract from '../../../spec/components/accordion/contract.json';
import contractDoc from '../../../spec/components/accordion/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { selection: string; collapsible: boolean; value: string; disabled: boolean };

const accordion = (a: Partial<Args>, extra = html``) => html`<civic-accordion
  selection=${a.selection ?? 'single'}
  ?collapsible=${a.collapsible}
  value=${a.value ?? ''}
  ?disabled=${a.disabled}
  style="display:block;width:450px"
>
  <civic-accordion-item value="item-1">
    <civic-accordion-trigger>Shipping</civic-accordion-trigger>
    <civic-accordion-content>Orders ship within two days.</civic-accordion-content>
  </civic-accordion-item>
  <civic-accordion-item value="item-2">
    <civic-accordion-trigger>Returns</civic-accordion-trigger>
    <civic-accordion-content>Returns are accepted for a month.</civic-accordion-content>
  </civic-accordion-item>
  <civic-accordion-item value="item-3">
    <civic-accordion-trigger>Warranty</civic-accordion-trigger>
    <civic-accordion-content>Coverage lasts one year.</civic-accordion-content>
  </civic-accordion-item>
  ${extra}
</civic-accordion>`;

const meta: Meta<Args> = {
  title: 'Components/Accordion',
  component: 'civic-accordion',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: argsFrom(contract),
  render: (a) => accordion(a),
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = { args: { collapsible: true } };

export const NotCollapsible: Story = { args: { value: 'item-1' } };

export const Multiple: Story = { args: { selection: 'multiple', value: 'item-1 item-3' } };

export const Disabled: Story = { args: { disabled: true } };

export const DisabledItem: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<civic-accordion selection="single" collapsible style="display:block;width:450px">
    <civic-accordion-item value="a"><civic-accordion-trigger>First</civic-accordion-trigger><civic-accordion-content>First panel.</civic-accordion-content></civic-accordion-item>
    <civic-accordion-item value="b" disabled><civic-accordion-trigger>Second (disabled)</civic-accordion-trigger><civic-accordion-content>Second panel.</civic-accordion-content></civic-accordion-item>
    <civic-accordion-item value="c"><civic-accordion-trigger level="2">Third</civic-accordion-trigger><civic-accordion-content>Third panel.</civic-accordion-content></civic-accordion-item>
  </civic-accordion>`,
};
