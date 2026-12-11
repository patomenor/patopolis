import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

import { BannerHero } from './BannerHero';
import { actions, description } from './fixtures';

const meta = {
  title: 'Components/Banner/Hero',
  component: BannerHero,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    title: 'Construa interfaces mais rápido',
    description,
    actions: [{ ...actions[0], icon: <FaArrowRight /> }, actions[1]],
  },
} satisfies Meta<typeof BannerHero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithAnnouncement: Story = {
  args: { badge: 'Novo', announcement: 'Agora com daisyUI 5', tone: 'gradient' },
};

export const Neutral: Story = {
  args: { tone: 'neutral' },
};

export const AlignStart: Story = {
  args: { align: 'start', tone: 'muted' },
};
