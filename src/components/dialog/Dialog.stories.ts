import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { TemplateResult } from 'lit';
import { html } from 'lit';

import contract from '../../../spec/components/dialog/contract.json';
import contractDoc from '../../../spec/components/dialog/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { open: boolean };

const header = (title: string, description?: string) => html`<civic-dialog-header>
  <civic-dialog-title>${title}</civic-dialog-title>
  ${description ? html`<civic-dialog-description>${description}</civic-dialog-description>` : ''}
</civic-dialog-header>`;

const fields = html`<div style="display:grid;gap:16px">
  <civic-input label="Name" name="name" value="Pedro Duarte"></civic-input>
  <civic-input label="Username" name="username" value="@peduarte"></civic-input>
</div>`;

const footer = (primary: TemplateResult = html`<civic-button type="submit">Save changes</civic-button>`, cancel = 'Cancel') => html`<civic-dialog-footer>
  <civic-dialog-close><civic-button variant="tertiary">${cancel}</civic-button></civic-dialog-close>
  ${primary}
</civic-dialog-footer>`;

const dialog = (a: Partial<Args>, trigger: string, content: TemplateResult, hideClose = false) =>
  html`<civic-dialog ?open=${a.open}>
    <civic-dialog-trigger><civic-button variant="tertiary">${trigger}</civic-button></civic-dialog-trigger>
    <civic-dialog-content ?hide-close-button=${hideClose}>${content}</civic-dialog-content>
  </civic-dialog>`;

const meta: Meta<Args> = {
  title: 'Components/Dialog',
  component: 'civic-dialog',
  parameters: { docs: { description: { component: docsFrom(contractDoc) }, story: { inline: false, iframeHeight: 480 } } },
  argTypes: argTypesFrom(contract),
  args: argsFrom(contract),
  render: (a) =>
    dialog(a, 'Edit profile', html`${header('Edit profile', "Make changes to your profile here. Click save when you're done.")}${fields}${footer()}`),
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Open: Story = { args: { open: true } };

export const NoCloseButton: Story = {
  render: (a) =>
    dialog(
      a,
      'Share link',
      html`${header('Share link', 'Anyone who has this link will be able to view this.')}
        <civic-input label="Link" hide-label readonly value="https://example.com/docs/installation"></civic-input>
        <civic-dialog-footer><civic-dialog-close><civic-button variant="secondary">Close</civic-button></civic-dialog-close></civic-dialog-footer>`,
      true,
    ),
};

export const Form: Story = {
  render: (a) => {
    const submit = (e: SubmitEvent) => {
      e.preventDefault();
      ((e.currentTarget as HTMLElement).closest('civic-dialog') as HTMLElement & { open: boolean }).open = false;
    };
    return dialog(
      a,
      'New project',
      html`${header('New project', 'Name the project to create it.')}
        <form id="project-form" @submit=${submit} style="display:grid;gap:16px">
          <civic-input label="Project name" name="project" required></civic-input>
          ${footer(html`<civic-button type="submit">Create</civic-button>`)}
        </form>`,
    );
  },
};

const paragraphs = Array.from(
  { length: 12 },
  (_, i) => html`<p style="margin:0">Section ${i + 1}. These terms apply to every use of the service. Read them before you accept; the
    full text scrolls inside the dialog so the page behind stays where it was.</p>`,
);

export const LongContent: Story = {
  render: (a) =>
    dialog(
      a,
      'Read the terms',
      html`${header('Terms of service', 'Last updated November 2026.')}
        <div style="display:grid;gap:12px;font:14px/20px system-ui">${paragraphs}</div>
        ${footer(html`<civic-dialog-close><civic-button>Accept</civic-button></civic-dialog-close>`)}`,
    ),
};

export const SearchPalette: Story = {
  render: (a) => {
    const choose = (e: Event) => (((e.currentTarget as HTMLElement).closest('civic-dialog') as HTMLElement & { open: boolean }).open = false);
    // Autofocus inside a modal dialog is the APG's initial focus, not focus stolen on page load.
    /* eslint-disable lit-a11y/no-autofocus */
    return html`<civic-dialog ?open=${a.open}>
      <civic-dialog-trigger><civic-button variant="tertiary">Search documentation...</civic-button></civic-dialog-trigger>
      <civic-dialog-content aria-label="Search documentation" hide-close-button>
        <civic-command label="Search documentation" autofocus @civic-select=${choose}>
          <civic-command-input placeholder="Type a command or search..."></civic-command-input>
          <civic-command-list>
            <civic-command-empty>No results found.</civic-command-empty>
            <civic-command-group label="Suggestions">
              <civic-command-item>Calendar</civic-command-item>
              <civic-command-item>Search Emoji</civic-command-item>
              <civic-command-item>Calculator</civic-command-item>
            </civic-command-group>
            <civic-command-separator></civic-command-separator>
            <civic-command-group label="Settings">
              <civic-command-item>Profile</civic-command-item>
              <civic-command-item>Billing</civic-command-item>
              <civic-command-item>Settings</civic-command-item>
            </civic-command-group>
          </civic-command-list>
        </civic-command>
      </civic-dialog-content>
    </civic-dialog>`;
    /* eslint-enable lit-a11y/no-autofocus */
  },
};

export const Nested: Story = {
  render: (a) =>
    dialog(
      a,
      'Open settings',
      html`${header('Settings', 'Change how the workspace behaves.')}
        <civic-dialog>
          <civic-dialog-trigger><civic-button variant="tertiary">Advanced...</civic-button></civic-dialog-trigger>
          <civic-dialog-content>
            ${header('Advanced settings', 'These options affect every member.')}
            ${footer(html`<civic-dialog-close><civic-button>Done</civic-button></civic-dialog-close>`)}
          </civic-dialog-content>
        </civic-dialog>
        ${footer(html`<civic-dialog-close><civic-button>Done</civic-button></civic-dialog-close>`)}`,
    ),
};

export const Rtl: Story = {
  name: 'RTL',
  args: { open: true },
  render: (a) =>
    html`<div dir="rtl">
      ${dialog(a, 'تعديل الملف', html`${header('تعديل الملف الشخصي', 'أجرِ التغييرات هنا ثم احفظها.')}${footer(html`<civic-button>حفظ</civic-button>`, 'إلغاء')}`)}
    </div>`,
};
