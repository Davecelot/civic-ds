import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';

import contract from '../../../spec/components/field/contract.json';
import contractDoc from '../../../spec/components/field/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { orientation: string; validation: string };

const meta: Meta<Args> = {
  title: 'Components/Field',
  component: 'civic-field',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: { ...(argsFrom(contract) as Args) },
  render: (a) => html`<civic-field orientation=${a.orientation ?? nothing} validation=${a.validation ?? nothing}>
    <civic-field-label>Email</civic-field-label>
    <input type="email" autocomplete="email" />
    <civic-field-description>We only use it to send receipts.</civic-field-description>
    <civic-field-error></civic-field-error>
  </civic-field>`,
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Invalid: Story = {
  render: () => html`<civic-field validation="error">
    <civic-field-label>Email</civic-field-label>
    <input type="email" value="not-an-email" />
    <civic-field-description>We only use it to send receipts.</civic-field-description>
    <civic-field-error>Enter an address like name@example.com.</civic-field-error>
  </civic-field>`,
};

export const Horizontal: Story = {
  render: () => html`<civic-field orientation="horizontal">
    <input type="checkbox" />
    <civic-field-content>
      <civic-field-label>Email me product news</civic-field-label>
      <civic-field-description>At most one message a month.</civic-field-description>
    </civic-field-content>
  </civic-field>`,
};

export const FieldSet: Story = {
  render: () => html`<civic-field-set legend="Notifications">
    <civic-field-description>Choose what we send you.</civic-field-description>
    <civic-field-group>
      <civic-field orientation="horizontal">
        <input type="checkbox" checked />
        <civic-field-label>Order updates</civic-field-label>
      </civic-field>
      <civic-field orientation="horizontal">
        <input type="checkbox" />
        <civic-field-label>Product news</civic-field-label>
      </civic-field>
    </civic-field-group>
  </civic-field-set>`,
};

export const WithSeparator: Story = {
  render: () => html`<civic-field-group>
    <civic-field>
      <civic-field-label>Username</civic-field-label>
      <input type="text" />
    </civic-field>
    <civic-field-separator>or</civic-field-separator>
    <civic-field>
      <civic-field-label>Email</civic-field-label>
      <input type="email" />
    </civic-field>
  </civic-field-group>`,
};

export const Plain: Story = {
  render: () => html`<civic-field-group>
    <civic-field><civic-field-label>First</civic-field-label><input type="text" /></civic-field>
    <civic-field-separator></civic-field-separator>
    <civic-field><civic-field-label>Second</civic-field-label><input type="text" /></civic-field>
  </civic-field-group>`,
};

export const ChoiceTitle: Story = {
  render: () => html`<civic-field orientation="horizontal">
    <input type="radio" name="plan" aria-labelledby="plan-title" />
    <civic-field-content>
      <civic-field-title id="plan-title">Team plan</civic-field-title>
      <civic-field-description>Shared projects and roles.</civic-field-description>
    </civic-field-content>
  </civic-field>`,
};

export const WithDsControls: Story = {
  render: () => html`<civic-field-group>
    <civic-input label="Full name" description="As it appears on your card."></civic-input>
    <civic-input label="Email" error-message="Enter a valid email address." value="nope"></civic-input>
  </civic-field-group>`,
};
