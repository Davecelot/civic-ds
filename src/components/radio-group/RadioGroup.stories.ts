import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';

import contract from '../../../spec/components/radio-group/contract.json';
import contractDoc from '../../../spec/components/radio-group/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { name: string; value: string; required: boolean; disabled: boolean; orientation: string };

const items = html`
  <civic-radio-group-item value="default" label="Default"></civic-radio-group-item>
  <civic-radio-group-item value="comfortable" label="Comfortable"></civic-radio-group-item>
  <civic-radio-group-item value="compact" label="Compact"></civic-radio-group-item>
`;

const group = (a: Partial<Args>, content: unknown = items) => html`<civic-radio-group
  aria-label="Spacing"
  name=${a.name || nothing}
  value=${a.value || nothing}
  orientation=${a.orientation ?? nothing}
  ?required=${a.required}
  ?disabled=${a.disabled}
  >${content}</civic-radio-group
>`;

const meta: Meta<Args> = {
  title: 'Components/Radio Group',
  component: 'civic-radio-group',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: { ...(argsFrom(contract) as Args) },
  render: (a) => group(a),
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Preselected: Story = { args: { value: 'comfortable' } };

export const Horizontal: Story = { args: { orientation: 'horizontal', value: 'default' } };

export const Disabled: Story = { args: { disabled: true, value: 'default' } };

export const DisabledItem: Story = {
  render: () => group({}, html`
    <civic-radio-group-item value="a" label="Available"></civic-radio-group-item>
    <civic-radio-group-item value="b" label="Sold out" disabled></civic-radio-group-item>
    <civic-radio-group-item value="c" label="Also available"></civic-radio-group-item>
  `),
};

export const InForm: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<form id="demo" style="display:grid;gap:12px">
    <label id="plan-label" for="plan">Plan</label>
    ${html`<civic-radio-group id="plan" aria-label="Plan" name="plan" value="pro" required>
      <civic-radio-group-item value="free" label="Free"></civic-radio-group-item>
      <civic-radio-group-item value="pro" label="Pro"></civic-radio-group-item>
      <civic-radio-group-item value="team" label="Team"></civic-radio-group-item>
    </civic-radio-group>`}
    <div style="display:flex;gap:8px">
      <button type="submit">Submit</button>
      <button type="reset">Reset</button>
    </div>
  </form>`,
};

export const Required: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<form id="demo" style="display:grid;gap:12px">
    ${group({ name: 'spacing', required: true })}
    <button type="submit" style="width:fit-content">Submit</button>
  </form>`,
};

export const InFieldset: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<fieldset disabled style="border:0;padding:0">${group({ name: 'spacing', value: 'compact' })}</fieldset>`,
};

export const Rtl: Story = {
  render: () => html`<div dir="rtl">${group({ value: 'default' })}</div>`,
};
