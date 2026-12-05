import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contract from '../../../spec/components/stepper/contract.json';
import contractDoc from '../../../spec/components/stepper/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom, matrixOf } from '../../stories/contract';

type Args = { label: string; orientation: string; size: string };

const meta: Meta<Args> = {
  title: 'Components/Stepper',
  component: 'civic-stepper',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: argsFrom(contract),
  render: ({ label, orientation, size }) => html`<civic-stepper label=${label} orientation=${orientation} size=${size}>
    <civic-stepper-step state="completed">Register</civic-stepper-step>
    <civic-stepper-step state="current">Identity check</civic-stepper-step>
    <civic-stepper-step state="upcoming">Submit</civic-stepper-step>
  </civic-stepper>`,
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
Default.args = { label: 'Application steps' };

export const Vertical: Story = {
  render: ({ label, orientation, size }) => html`<civic-stepper label=${label} orientation=${orientation} size=${size}>
    <civic-stepper-step state="completed">
      Register
      <span slot="description">Confirmation sent to your inbox</span>
    </civic-stepper-step>
    <civic-stepper-step state="current">
      Identity check
      <span slot="description">Upload one photo identity document</span>
    </civic-stepper-step>
    <civic-stepper-step state="upcoming">Submit</civic-stepper-step>
  </civic-stepper>`,
};
Vertical.args = { label: 'Application steps', orientation: 'vertical' };

export const Compact: Story = {
  render: ({ label, orientation, size }) => html`<civic-stepper label=${label} orientation=${orientation} size=${size}>
    <civic-stepper-step state="completed">Register</civic-stepper-step>
    <civic-stepper-step state="current">Identity check</civic-stepper-step>
    <civic-stepper-step state="upcoming">Submit</civic-stepper-step>
  </civic-stepper>`,
};
Compact.args = { label: 'Application steps', size: 'small' };

export const LongLabel: Story = {
  render: ({ label, orientation, size }) => html`<div style="max-width: 22rem">
    <civic-stepper label=${label} orientation=${orientation} size=${size}>
      <civic-stepper-step state="completed">Application submitted</civic-stepper-step>
      <civic-stepper-step state="current">Supporting documents and identity verification</civic-stepper-step>
      <civic-stepper-step state="upcoming">Payment and final confirmation</civic-stepper-step>
    </civic-stepper>
  </div>`,
};
LongLabel.args = { label: 'Application steps' };

export const WithLink: Story = {
  render: ({ label, orientation, size }) => html`<civic-stepper label=${label} orientation=${orientation} size=${size}>
    <civic-stepper-step state="completed"><a href="#register">Register</a></civic-stepper-step>
    <civic-stepper-step state="current">Identity check</civic-stepper-step>
    <civic-stepper-step state="upcoming">Submit</civic-stepper-step>
  </civic-stepper>`,
};
WithLink.args = { label: 'Application steps' };

export const Variants: Story = {
  render: ({ label }) =>
    matrixOf(contract, (combo) => html`<div style="min-width: 18rem">
      <civic-stepper label=${label} orientation=${combo.orientation ?? 'horizontal'} size=${combo.size ?? 'medium'}>
        <civic-stepper-step state="completed">Register</civic-stepper-step>
        <civic-stepper-step state="current">Identity check</civic-stepper-step>
        <civic-stepper-step state="upcoming">Submit</civic-stepper-step>
      </civic-stepper>
    </div>`),
};
