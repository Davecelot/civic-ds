import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

import contract from '../../../spec/components/summary-list/contract.json';
import contractDoc from '../../../spec/components/summary-list/contract.md?raw';
import { argsFrom, argTypesFrom, docsFrom } from '../../stories/contract';

type Args = { label: string };

const meta: Meta<Args> = {
  title: 'Components/Summary List',
  component: 'civic-summary-list',
  parameters: { docs: { description: { component: docsFrom(contractDoc) } } },
  argTypes: argTypesFrom(contract),
  args: argsFrom(contract),
  render: ({ label }) => html`<civic-summary-list label=${label}>
    <civic-summary-list-row question="Name"><span slot="answer">Alex Doe</span></civic-summary-list-row>
    <civic-summary-list-row question="Address">
      <span slot="answer">12 Example Street<br />Springfield</span>
    </civic-summary-list-row>
    <civic-summary-list-row question="Contact preference">Email</civic-summary-list-row>
    <civic-summary-list-row question="Contact preference"
      ><span slot="answer">Email</span>
      <civic-button slot="action" variant="link" href="#change-contact">Change</civic-button>
    </civic-summary-list-row>
    <civic-summary-list-row question="Date of birth">
      <span slot="answer">1 January 1990</span>
      <civic-button slot="action" variant="link" href="#change-dob" aria-label="Change my date of birth">Change</civic-button>
    </civic-summary-list-row>
    <civic-summary-list-row question="National insurance number">
      <civic-button slot="action" variant="link" href="#change-nino">Change</civic-button>
    </civic-summary-list-row>
  </civic-summary-list>`,
};
export default meta;

type Story = StoryObj<Args>;


export const Default: Story = {};
Default.args = { label: 'Check your answers' };


export const Grouped: Story = {
  render: ({ label }) => html`<civic-summary-list label=${label}>
    <civic-summary-list-group label="Personal details">
      <civic-summary-list-row question="Name"
        ><span slot="answer">Alex Doe</span>
        <civic-button slot="action" variant="link" href="#change-name">Change</civic-button>
      </civic-summary-list-row>
      <civic-summary-list-row question="Date of birth"><span slot="answer">1 January 1990</span></civic-summary-list-row>
    </civic-summary-list-group>
    <civic-summary-list-group label="Application">
      <civic-summary-list-row question="Service requested"
        ><span slot="answer">Waste permit</span>
        <civic-button slot="action" variant="link" href="#change-service">Change</civic-button>
      </civic-summary-list-row>
    </civic-summary-list-group>
  </civic-summary-list>`,
};

Grouped.args = { label: 'Check your answers' };

export const Unanswered: Story = {
  render: ({ label }) => html`<civic-summary-list label=${label}>
    <civic-summary-list-row question="Name"><span slot="answer">Alex Doe</span></civic-summary-list-row>
    <civic-summary-list-row question="Address">
      <civic-button slot="action" variant="link" href="#change-address">Change</civic-button>
    </civic-summary-list-row>
  </civic-summary-list>`,
};

Unanswered.args = { label: 'Check your answers' };

export const NoAction: Story = {
  render: ({ label }) => html`<civic-summary-list label=${label}>
    <civic-summary-list-row question="Reference number"><span slot="answer">SUB-2026-0142</span></civic-summary-list-row>
    <civic-summary-list-row question="Status"><span slot="answer">Received</span></civic-summary-list-row>
  </civic-summary-list>`,
};

NoAction.args = { label: 'Check your answers' };

export const LongString: Story = {
  render: ({ label }) => html`<div style="max-width: 24rem">
    <civic-summary-list label=${label}>
      <civic-summary-list-row question="What is the full registered address of the organisation applying for the permit, including any unit or suite number?"
        ><span slot="answer">The Municipal Council Offices, Room 204B, 1284 Honourable Jubilee Parade, Springfield, Springshire, SP1NG 2AA, United Kingdom of Great Britain</span>
        <civic-button slot="action" variant="link" href="#change-address">Change</civic-button>
      </civic-summary-list-row>
      <civic-summary-list-row question="Evidence document link">
        <span slot="answer">https://example.gov/attachments/very-long-document-identifier/evidence-pack-2026-12-05-final-signed.pdf</span>
      </civic-summary-list-row>
    </civic-summary-list>
  </div>`,
};

LongString.args = { label: 'Check your answers' };
