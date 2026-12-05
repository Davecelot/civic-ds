import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contract from '../../../spec/components/pagination/contract.json';
import contractDoc from '../../../spec/components/pagination/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { label: string };

const pagination = (label?: string) => html`<civic-pagination label=${label || 'pagination'}>
  <civic-pagination-content>
    <civic-pagination-item><civic-pagination-previous href="#page-1"></civic-pagination-previous></civic-pagination-item>
    <civic-pagination-item><civic-pagination-link href="#page-1">1</civic-pagination-link></civic-pagination-item>
    <civic-pagination-item><civic-pagination-link href="#page-2" active>2</civic-pagination-link></civic-pagination-item>
    <civic-pagination-item><civic-pagination-link href="#page-3">3</civic-pagination-link></civic-pagination-item>
    <civic-pagination-item><civic-pagination-ellipsis></civic-pagination-ellipsis></civic-pagination-item>
    <civic-pagination-item><civic-pagination-next href="#page-3"></civic-pagination-next></civic-pagination-item>
  </civic-pagination-content>
</civic-pagination>`;

const meta: Meta<Args> = {
  title: 'Components/Pagination',
  component: 'civic-pagination',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: argsFrom(contract),
  render: (a) => pagination(a.label),
};
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};

export const TranslatedLabels: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<civic-pagination label="paginación">
    <civic-pagination-content>
      <civic-pagination-item><civic-pagination-previous href="#p1" label="Ir a la página anterior">Anterior</civic-pagination-previous></civic-pagination-item>
      <civic-pagination-item><civic-pagination-link href="#p1" active>1</civic-pagination-link></civic-pagination-item>
      <civic-pagination-item><civic-pagination-link href="#p2" aria-label="Página 2">2</civic-pagination-link></civic-pagination-item>
      <civic-pagination-item><civic-pagination-link href="#all" size="medium">All</civic-pagination-link></civic-pagination-item>
      <civic-pagination-item><civic-pagination-next href="#p2" label="Ir a la página siguiente">Siguiente</civic-pagination-next></civic-pagination-item>
    </civic-pagination-content>
  </civic-pagination>`,
};
