import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';

import contract from '../../../spec/components/date-input/contract.json';
import contractDoc from '../../../spec/components/date-input/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = {
  label: string;
  hideLabel: boolean;
  description: string;
  errorMessage: string;
  name: string;
  value: string;
  locale: string;
  autocomplete: string;
  required: boolean;
  disabled: boolean;
  readOnly: boolean;
  min: string;
  max: string;
};

const dateInput = (a: Partial<Args>) => html`<civic-date-input
  label=${a.label ?? nothing}
  ?hide-label=${a.hideLabel}
  description=${a.description || nothing}
  error-message=${a.errorMessage || nothing}
  name=${a.name || nothing}
  value=${a.value || nothing}
  locale=${a.locale || nothing}
  autocomplete=${a.autocomplete || nothing}
  min=${a.min || nothing}
  max=${a.max || nothing}
  ?required=${a.required}
  ?disabled=${a.disabled}
  ?readonly=${a.readOnly}
></civic-date-input>`;

const meta: Meta<Args> = {
  title: 'Components/Date Input',
  component: 'civic-date-input',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: { ...(argsFrom(contract) as Args), label: 'Date of birth' },
  render: (a) => html`<div style="max-width:320px">${dateInput(a)}</div>`,
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const GBLocale: Story = { args: { locale: 'en-GB' } };

export const USLocale: Story = { args: { locale: 'en-US' } };

export const WithDescription: Story = { args: { description: 'As on your passport.' } };

export const WithError: Story = { args: { value: '2019-12-31', min: '2020-01-01' } };

export const Required: Story = { args: { required: true } };

export const Disabled: Story = { args: { disabled: true, value: '1990-01-31' } };

export const Readonly: Story = { args: { readOnly: true, value: '1990-01-31' } };

export const RTL: Story = {
  args: { locale: 'en-GB' },
  render: (a) => html`<div dir="rtl" style="max-width:320px">${dateInput(a)}</div>`,
};
