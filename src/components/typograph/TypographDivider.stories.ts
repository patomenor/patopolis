import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect } from '@storybook/test';

import { TypographDivider } from './TypographDivider';

const meta = {
  title: 'Components/Typograph/Divider',
  component: TypographDivider,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
} satisfies Meta<typeof TypographDivider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoText: Story = {};

export const WithText: Story = {};
