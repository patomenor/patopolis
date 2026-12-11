import type { Meta, StoryObj } from '@storybook/react';

import { BannerCta } from './BannerCta';
import { actions } from './fixtures';

const meta = {
  title: 'Components/Banner/CTA',
  component: BannerCta,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    title: 'Pronto para começar?',
    description: 'Crie sua conta em menos de um minuto.',
    actions,
  },
} satisfies Meta<typeof BannerCta>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Neutral: Story = {
  args: { tone: 'neutral' },
};

export const Muted: Story = {
  args: { tone: 'muted' },
};
