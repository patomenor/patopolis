import type { Meta, StoryObj } from '@storybook/react';

import { PostList } from './PostList';

const meta = {
  title: 'Components/Post/PostList',
  component: PostList,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: {
    posts: [
      { date: '2022-04-04', title: '7 rules of effective marketing', href: '#1', tags: ['marketing'] },
      { date: '2022-03-12', title: 'Building a UI kit with daisyUI', href: '#2', tags: ['frontend', 'tailwind'] },
    ],
  },
} satisfies Meta<typeof PostList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = {
  args: { posts: [] },
};
