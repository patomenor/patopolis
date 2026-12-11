import type { Meta, StoryObj } from '@storybook/react';

import { BannerBackground } from './BannerBackground';
import { actions, description } from './fixtures';

const meta = {
  title: 'Components/Banner/Background',
  component: BannerBackground,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    title: 'Conferência Patopolis 2026',
    description,
    actions,
    img: 'https://placehold.co/1600x900/1e293b/334155',
  },
} satisfies Meta<typeof BannerBackground>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithAnnouncement: Story = {
  args: { badge: 'Inscrições', announcement: 'Abertas até 30/11' },
};
