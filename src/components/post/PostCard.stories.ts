import type { Meta, StoryObj } from '@storybook/react';

import { PostCard } from './PostCard';

const meta = {
  title: 'Components/Post/PostCard',
  component: PostCard,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: {
    date: '2022-04-04',
    title: '7 rules of effective marketing',
    href: '#',
    tags: ['marketing', 'growth'],
  },
} satisfies Meta<typeof PostCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithExcerpt: Story = {
  args: { excerpt: 'Um resumo curto do post, com uma ou duas frases sobre o assunto.' },
};

export const TitleOnly: Story = {
  args: { date: undefined, tags: undefined },
};
