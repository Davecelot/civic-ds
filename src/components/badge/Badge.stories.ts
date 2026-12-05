import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';

import contract from '../../../spec/components/badge/contract.json';
import contractDoc from '../../../spec/components/badge/contract.md?raw';
import { argsFrom, argTypesFrom, matrixOf, docsFrom } from '../../stories/contract';

type Args = { variant: string; href: string; label: string };

// Check mark, decorative.
const check = html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>`;

const meta: Meta<Args> = {
  title: 'Components/Badge',
  component: 'civic-badge',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: { ...(argsFrom(contract) as Args), label: 'Badge' },
  render: ({ variant, href, label }) => html`<civic-badge variant=${variant} href=${href || nothing}>${label}</civic-badge>`,
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => matrixOf(contract, ({ variant }) => html`<civic-badge variant=${variant}>${variant}</civic-badge>`),
};

export const AsLink: Story = {
  parameters: { controls: { disable: true } },
  render: () => matrixOf(contract, ({ variant }) => html`<civic-badge variant=${variant} href="#badges">${variant}</civic-badge>`),
};

export const WithIcon: Story = {
  render: () => html`<civic-badge variant="secondary">${check}Verified</civic-badge>`,
};

export const Count: Story = {
  render: () => html`<civic-badge variant="destructive">8</civic-badge>`,
};
