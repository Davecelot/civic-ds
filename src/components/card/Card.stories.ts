import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contract from '../../../spec/components/card/contract.json';
import contractDoc from '../../../spec/components/card/contract.md?raw';
import { argsFrom, argTypesFrom, matrixOf, docsFrom } from '../../stories/contract';

type Args = { size: string };

const card = (size?: string, withAction = false, withFooter = true) => html`<civic-card size=${size ?? 'medium'} style="width: 360px">
  <civic-card-header>
    <civic-card-title>Weekly summary</civic-card-title>
    <civic-card-description>Activity from the last seven days.</civic-card-description>
    ${withAction ? html`<civic-card-action><civic-button variant="tertiary" size="small">Refresh</civic-button></civic-card-action>` : ''}
  </civic-card-header>
  <civic-card-content>Totals and trends appear here.</civic-card-content>
  ${withFooter ? html`<civic-card-footer><civic-button>View report</civic-button></civic-card-footer>` : ''}
</civic-card>`;

const meta: Meta<Args> = {
  title: 'Components/Card',
  component: 'civic-card',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: argsFrom(contract),
  render: ({ size }) => card(size),
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const Small: Story = { args: { size: 'small' } };

export const WithAction: Story = { render: ({ size }) => card(size, true) };

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => matrixOf(contract, (c) => card(c.size, true)),
};

export const ContentOnly: Story = {
  render: () => html`<civic-card style="width: 360px"><civic-card-content>Just content, no header.</civic-card-content></civic-card>`,
};

// Media (SB-0139). The photos are CC0 from Wikimedia Commons, served from brand/imagery (Storybook's static folder);
// source, licence and alt text are recorded in evidence/brand/imagery/SOURCES.md. A <picture> is slotted whole, so the
// shadow root can filter it but not reach the inner img: the img sizes itself to the frame.
const FILL = 'display:block;width:100%;height:100%;object-fit:cover';

const photo = (name: string, width: number, height: number, alt: string) => html`<picture>
  <source type="image/avif" srcset="./imagery/${name}.avif" />
  <img src="./imagery/${name}.webp" width=${width} height=${height} loading="lazy" alt=${alt} style=${FILL} />
</picture>`;

// A link nested in the credit is out of reach of the shadow root: it inherits the credit color and keeps its underline,
// so it meets the card.media.credit.fg contrast pair instead of the browser's default link blue.
const credit = (author: string, source: string) =>
  html`<span slot="credit">Photo: <a href=${source} style="color: inherit">${author}</a>, CC0, via Wikimedia Commons</span>`;

export const WithPhoto: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<civic-card style="width: 360px">
    <civic-card-media>
      ${photo('dry-stone-wall-4x3-800', 800, 600, 'A low dry-stone wall of rough grey granite blocks along a grassy path, half covered by shrubs.')}
      ${credit('Alan Mattingly', 'https://commons.wikimedia.org/wiki/File:Railleu_-_mur_en_granite.jpg')}
    </civic-card-media>
    <civic-card-header>
      <civic-card-title>Wall repairs on the Railleu path</civic-card-title>
      <civic-card-description>Volunteers meet at the town hall on Saturday at 9:00.</civic-card-description>
    </civic-card-header>
    <civic-card-content>Bring gloves and sturdy shoes. Tools are provided.</civic-card-content>
    <civic-card-footer><civic-button variant="secondary">Join the work day</civic-button></civic-card-footer>
  </civic-card>`,
};

export const WidePhoto: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<civic-card style="width: 480px">
    <civic-card-media ratio="16/9">
      ${photo('village-street-16x9-800', 800, 450, 'A narrow lane between old rubble-stone houses with slate roofs and red shutters, seen through an open iron gate in a low stone wall.')}
      ${credit('Renhour48', 'https://commons.wikimedia.org/wiki/File:Saint-Suliac_-_Ruelle_A.jpg')}
    </civic-card-media>
    <civic-card-header>
      <civic-card-title>The old lanes reopen to walkers</civic-card-title>
      <civic-card-description>News, 12 January 2027</civic-card-description>
    </civic-card-header>
    <civic-card-content>The paving work is finished. Cars stay out of the lanes from 10:00 to 18:00.</civic-card-content>
  </civic-card>`,
};

// No photo for this item: leave the media empty and the card draws the stone-courses motif tile.
export const MotifFallback: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<civic-card style="width: 360px">
    <civic-card-media></civic-card-media>
    <civic-card-header>
      <civic-card-title>Council meeting on 20 January</civic-card-title>
      <civic-card-description>News, 8 January 2027</civic-card-description>
    </civic-card-header>
    <civic-card-content>The agenda is on the notice board and at the town hall counter.</civic-card-content>
  </civic-card>`,
};
