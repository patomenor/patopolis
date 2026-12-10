import type { Meta, StoryObj } from '@storybook/react';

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

export const Default: Story = {
  args: {
    text: 'or',
  },
};

export const NoText: Story = {};

export const WithText: Story = {
  args: {
    text: 'ou continue com',
  },
};
