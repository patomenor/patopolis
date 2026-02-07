import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect } from '@storybook/test';

import { BannerImageHorizontalCta } from './BannerImageHorizontalCta';

const meta = {
  title: 'Components/Banner/Image horizontal CTA',
  component: BannerImageHorizontalCta,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
} satisfies Meta<typeof BannerImageHorizontalCta>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Example: Story = {};
