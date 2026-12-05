import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contract from '../../../spec/components/direction/contract.json';
import contractDoc from '../../../spec/components/direction/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { dir: 'ltr' | 'rtl' };

const sample = html`<p style="margin:0 0 12px;font:14px/20px system-ui">First words come first: 1, 2, 3.</p>
  <civic-tabs value="one" style="display:block;width:320px">
    <civic-tabs-list aria-label="Sections">
      <civic-tabs-trigger value="one">One</civic-tabs-trigger>
      <civic-tabs-trigger value="two">Two</civic-tabs-trigger>
      <civic-tabs-trigger value="three">Three</civic-tabs-trigger>
    </civic-tabs-list>
    <civic-tabs-content value="one">First panel.</civic-tabs-content>
    <civic-tabs-content value="two">Second panel.</civic-tabs-content>
    <civic-tabs-content value="three">Third panel.</civic-tabs-content>
  </civic-tabs>
  <civic-pagination style="margin-top:12px">
    <civic-pagination-content>
      <civic-pagination-item><civic-pagination-previous href="#a"></civic-pagination-previous></civic-pagination-item>
      <civic-pagination-item><civic-pagination-link href="#a" active>1</civic-pagination-link></civic-pagination-item>
      <civic-pagination-item><civic-pagination-next href="#b"></civic-pagination-next></civic-pagination-item>
    </civic-pagination-content>
  </civic-pagination>`;

const meta: Meta<Args> = {
  title: 'Components/Direction',
  component: 'civic-direction',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: argsFrom(contract),
  render: (a) => html`<civic-direction dir=${a.dir}>${sample}</civic-direction>`,
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const RightToLeft: Story = { args: { dir: 'rtl' } };

export const Nested: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<civic-direction dir="rtl">
    <p id="outer" style="margin:0;font:14px/20px system-ui">Outer region</p>
    <civic-direction dir="ltr"><p id="inner" style="margin:0;font:14px/20px system-ui">Inner region</p></civic-direction>
  </civic-direction>`,
};
