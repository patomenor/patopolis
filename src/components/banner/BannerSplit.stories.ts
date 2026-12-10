import type { Meta, StoryObj } from '@storybook/react';

import { actions, description } from './fixtures';
import { BannerSplit } from './BannerSplit';

const meta = {
  title: 'Components/Banner/Split',
  component: BannerSplit,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    title: 'Aumente sua produtividade',
    description,
    actions,
    img: 'https://placehold.co/912x540',
  },
} satisfies Meta<typeof BannerSplit>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ImageStart: Story = {
  args: { imgPosition: 'start', tone: 'base' },
};

export const WithAnnouncement: Story = {
  args: { badge: 'Beta', announcement: 'Teste grátis por 30 dias', tone: 'muted' },
};
