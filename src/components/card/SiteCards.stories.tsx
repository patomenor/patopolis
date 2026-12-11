import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { CardColumns } from './CardColumns';
import { CardGrid } from './CardGrid';
import { TeamGrid } from './TeamGrid';

const description = 'automação de processos de entrega e integração contínua, sem depender de intervenção manual.';

const meta = {
  title: 'Components/Card/Site',
  component: CardGrid,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    title: 'serviços',
    items: [
      { name: 'computadores e notebooks', description, url: '#' },
      { name: 'redes de computadores', description, url: '#' },
      { name: 'devops', description },
    ],
  },
} satisfies Meta<typeof CardGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Grid: Story = {};

export const Columns: StoryObj<typeof CardColumns> = {
  render: (args) => <CardColumns {...args} />,
  args: {
    title: 'nossos valores',
    columns: [
      [
        { name: 'transparência', description },
        { name: 'cuidado', description },
      ],
      [
        { name: 'simplicidade', description },
        { name: 'autonomia', description },
      ],
    ],
  },
};

export const Team: StoryObj<typeof TeamGrid> = {
  render: (args) => <TeamGrid {...args} />,
  args: {
    items: [
      { name: 'Fulano', role: 'infraestrutura', image: 'https://placehold.co/256x256' },
      { name: 'Ciclana', role: 'desenvolvimento', image: 'https://placehold.co/256x256' },
      { name: 'Beltrano', role: 'redes', image: 'https://placehold.co/256x256' },
    ],
  },
};
