import type { Meta, StoryObj } from '@storybook/react';

import { BlogPost } from './BlogPost';

const meta = {
  title: 'Layouts/Blog/Post',
  component: BlogPost,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof BlogPost>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomBackLink: Story = {
  args: { backLabel: 'Todos os posts', backHref: '/posts' },
};
