import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import { BannerNewsletter } from './BannerNewsletter';
import { description } from './fixtures';

const meta = {
  title: 'Components/Banner/Newsletter',
  component: BannerNewsletter,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    title: 'Receba as novidades',
    description,
    note: 'Sem spam. Cancele quando quiser.',
    onSubmit: fn(),
  },
} satisfies Meta<typeof BannerNewsletter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithAnnouncement: Story = {
  args: { badge: 'Novo', announcement: 'Edição semanal' },
};

export const Neutral: Story = {
  args: { tone: 'neutral' },
};
