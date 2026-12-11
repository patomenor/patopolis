import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { TEXT } from '../layout-tokens';
import { Section } from './Section';
import { SectionHeader } from './SectionHeader';

const meta = {
  title: 'Layout/Section',
  component: Section,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    children: <SectionHeader title="nossos serviços" subtitle="do cabo de rede ao deploy, com cuidado em cada detalhe" />,
  },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PageTitle: Story = {
  args: {
    children: <SectionHeader as="h1" align="center" title="sobre" subtitle="uma empresa pequena que faz muita coisa" />,
  },
};

/** Escala tipográfica do site. */
export const Typography: Story = {
  args: {
    children: (
      <div className="space-y-6">
        <p className={TEXT.display}>display (h1)</p>
        <p className={TEXT.heading}>heading (h2)</p>
        <p className={TEXT.title}>title (h3)</p>
        <p className={TEXT.lead}>lead: texto de apoio abaixo de títulos</p>
        <p className={TEXT.body}>body: corpo de texto secundário, em 70% de opacidade</p>
      </div>
    ),
  },
};
