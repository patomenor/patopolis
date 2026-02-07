import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect } from '@storybook/test';

import { BannerSimpleVerticalCta } from './BannerSimpleVerticalCta';

const meta = {
  title: 'Components/Banner/Simple vertical CTA',
  component: BannerSimpleVerticalCta,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
} satisfies Meta<typeof BannerSimpleVerticalCta>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Example: Story = {};
