import type { Meta, StoryObj } from '@storybook/react';

import { BlogPost } from './BlogPost';

const meta = {
  title: 'Layout/Blog/Post',
  component: BlogPost,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof BlogPost>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
