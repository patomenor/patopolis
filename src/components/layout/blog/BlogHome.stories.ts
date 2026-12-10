import type { Meta, StoryObj } from '@storybook/react';

import { BlogHome } from './BlogHome';

const meta = {
  title: 'Layout/Blog/Home',
  component: BlogHome,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof BlogHome>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
