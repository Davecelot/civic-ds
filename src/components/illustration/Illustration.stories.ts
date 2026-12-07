import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing } from 'lit';

import contract from '../../../spec/components/illustration/contract.json';
import contractDoc from '../../../spec/components/illustration/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { asset: string; size: string; label?: string };

// The component paints no ground (Q4): stories stand in for the container that owns illustration.surface.
const ground = 'display:inline-block;padding:var(--civic-space-4);background:var(--civic-illustration-surface)';

const meta: Meta<Args> = {
  title: 'Components/Illustration',
  component: 'civic-illustration',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: { ...(argsFrom(contract) as Args), asset: 'pictogram/permit' },
  render: ({ asset, size, label }) =>
    html`<div style=${ground}><civic-illustration asset=${asset} size=${size} label=${label || nothing}></civic-illustration></div>`,
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Spot: Story = { args: { asset: 'spot/no-results' } };

export const Labelled: Story = { args: { asset: 'spot/success', label: 'Application sent' } };

export const Sizes: Story = {
  render: () => html`<div style="display:grid;gap:var(--civic-space-4)">
    ${['pictogram/permit', 'spot/first-use'].map(
      (asset) => html`<div style="display:flex;flex-wrap:wrap;align-items:end;gap:var(--civic-space-4)">
        ${['small', 'medium', 'large'].map(
          (size) => html`<div style=${ground}><civic-illustration asset=${asset} size=${size}></civic-illustration></div>`,
        )}
      </div>`,
    )}
  </div>`,
};

export const Fluid: Story = {
  render: () => html`<div style="display:grid;gap:var(--civic-space-4)">
    <div data-testid="narrow" style="width:120px;background:var(--civic-illustration-surface)">
      <civic-illustration asset="spot/no-results" size="fluid"></civic-illustration>
    </div>
    <div data-testid="wide" style="width:480px;background:var(--civic-illustration-surface)">
      <civic-illustration asset="spot/no-results" size="fluid"></civic-illustration>
    </div>
  </div>`,
};

export const RightToLeft: Story = {
  render: () => html`<div dir="rtl" style="display:flex;gap:var(--civic-space-4)">
    <div style=${ground}><civic-illustration asset="pictogram/transport"></civic-illustration></div>
    <div style=${ground}><civic-illustration asset="spot/error-offline"></civic-illustration></div>
  </div>`,
};

export const UnknownAsset: Story = { args: { asset: 'pictogram/does-not-exist' } };
