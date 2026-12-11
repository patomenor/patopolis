import type { Meta, StoryObj } from '@storybook/react';

import { PostHeader } from './PostHeader';

const meta = {
  title: 'Components/Post/PostHeader',
  component: PostHeader,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: {
    date: '2022-04-04',
    title: '7 rules of effective marketing',
    subtitle: "You're doing marketing the wrong way.",
  },
} satisfies Meta<typeof PostHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TitleOnly: Story = {
  args: { date: undefined, subtitle: undefined },
};
