import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';

import contract from '../../../spec/components/error-summary/contract.json';
import contractDoc from '../../../spec/components/error-summary/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { heading: string; description: string };

const items = (links: [string, string][]) =>
  links.map(([name, href]) => html`<li><a href=${href}>${name}</a></li>`);

const summary = (a: Partial<Args>, content: unknown) => html`<civic-error-summary
  heading=${a.heading ?? nothing}
  description=${a.description || nothing}
  >${content}</civic-error-summary
>`;

const defaultItems = items([
  ['Enter your name', '#name'],
  ['Enter an email address', '#email'],
]);

const meta: Meta<Args> = {
  title: 'Components/Error Summary',
  component: 'civic-error-summary',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: { ...(argsFrom(contract) as Args), description: '' },
  render: (a) => summary(a, defaultItems),
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const WithDescription: Story = { args: { description: 'You need to fix 2 fields.' } };

// Empty on purpose: the role and the dev warning cover the not-yet-filled state.
// Duplicated links are a usage concern, so they appear here only.
export const Empty: Story = {
  render: (a) => summary(a, nothing),
};

export const LongItemText: Story = {
  render: (a) =>
    html`<div style="max-width: 22rem">
      ${summary(
        a,
        items([
          [
            'Enter your full name exactly as it is written on the identity document you uploaded during the identity check step',
            '#name',
          ],
          ['Enter an email address', '#email'],
        ]),
      )}
    </div>`,
};

export const Rtl: Story = {
  render: (a) => html`<div dir="rtl">${summary(a, defaultItems)}</div>`,
};

// The recipe the app owns: after a failed submit the app calls focus() on the host.
export const ProgrammaticFocus: Story = {
  render: (a) => html`<div>
    <button type="button" @click=${(e: Event) => (e.target as HTMLElement).parentElement!.querySelector('civic-error-summary')!.focus()}>
      Focus the summary
    </button>
    ${summary(a, defaultItems)}
  </div>`,
};
