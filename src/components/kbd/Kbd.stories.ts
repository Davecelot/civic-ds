import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contractDoc from '../../../spec/components/kbd/contract.md?raw';
import { docsFrom } from '../../stories/contract';

type Args = { label: string };

const meta: Meta<Args> = {
  title: 'Components/Kbd',
  component: 'civic-kbd',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: { label: { control: 'text' } },
  args: { label: 'Esc' },
  render: ({ label }) => html`<civic-kbd>${label}</civic-kbd>`,
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Group: Story = {
  render: () => html`<civic-kbd-group><civic-kbd>Ctrl</civic-kbd><civic-kbd>Shift</civic-kbd><civic-kbd>P</civic-kbd></civic-kbd-group>`,
};

export const WithSeparator: Story = {
  render: () => html`<civic-kbd-group><civic-kbd>Ctrl</civic-kbd><span>+</span><civic-kbd>B</civic-kbd></civic-kbd-group>`,
};

// Lucide "arrow-big-up" (ISC); the svg carries the accessible name.
export const WithIcon: Story = {
  render: () => html`<civic-kbd
    ><svg role="img" aria-label="Shift" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18v-6H5l7-7 7 7h-4v6H9z" /></svg
  ></civic-kbd>`,
};

export const InText: Story = {
  render: () => html`<p style="margin:0">Press <civic-kbd>Esc</civic-kbd> to close, or <civic-kbd-group><civic-kbd>Ctrl</civic-kbd><civic-kbd>K</civic-kbd></civic-kbd-group> to search.</p>`,
};
