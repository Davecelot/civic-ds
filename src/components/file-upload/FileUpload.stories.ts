import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';

import contract from '../../../spec/components/file-upload/contract.json';
import contractDoc from '../../../spec/components/file-upload/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom, matrixOf } from '../../stories/contract';

type Args = {
  label: string;
  hideLabel: boolean;
  description: string;
  errorMessage: string;
  name: string;
  selection: string;
  accept: string;
  required: boolean;
  disabled: boolean;
  browseLabel: string;
};

const upload = (a: Partial<Args>) => html`<civic-file-upload
  label=${a.label ?? nothing}
  ?hide-label=${a.hideLabel}
  description=${a.description || nothing}
  error-message=${a.errorMessage || nothing}
  name=${a.name || nothing}
  selection=${a.selection ?? nothing}
  accept=${a.accept || nothing}
  browse-label=${a.browseLabel ?? nothing}
  ?required=${a.required}
  ?disabled=${a.disabled}
></civic-file-upload>`;

// Storybook args cannot carry File objects: the with-files story seeds the value on the element.
const withFiles = (a: Partial<Args>) => html`<civic-file-upload
  label=${a.label ?? nothing}
  description=${a.description || nothing}
  name="attachments"
  selection="multiple"
  .files=${[new File(['x'.repeat(2048)], 'permit-application.pdf'), new File(['y'.repeat(512)], 'site-photo.png')]}
></civic-file-upload>`;

const trigger = (a: Partial<Args>) => html`<civic-file-upload label=${a.label ?? nothing} name="attachments">
  <civic-button variant="secondary" slot="trigger">Upload from library</civic-button>
</civic-file-upload>`;

const meta: Meta<Args> = {
  title: 'Components/FileUpload',
  component: 'civic-file-upload',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: { ...(argsFrom(contract) as Args), label: 'Supporting documents' },
  render: (a) => html`<div style="max-width:480px">${upload(a)}</div>`,
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Multiple: Story = { args: { selection: 'multiple' } };

export const WithDescription: Story = { args: { description: 'PDF or PNG up to 10 MB.' } };

export const WithFiles: Story = { render: (a) => html`<div style="max-width:480px">${withFiles(a)}</div>` };

export const WithError: Story = { args: { errorMessage: 'Files are too large.' } };

export const Required: Story = { args: { required: true, description: 'Attach the signed form to continue.' } };

export const Disabled: Story = { args: { disabled: true } };

export const Trigger: Story = { render: (a) => html`<div style="max-width:480px">${trigger(a)}</div>` };

export const Matrix: Story = {
  render: () => matrixOf(contract, (combo) => upload({ selection: combo.selection, label: 'Supporting documents' })),
};

export const Rtl: Story = {
  name: 'RTL',
  render: (a) => html`<div dir="rtl" style="max-width:480px">${upload(a)}</div>`,
};
