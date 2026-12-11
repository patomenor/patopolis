import type { Meta, StoryObj } from '@storybook/react';

import { BlogAbout } from './BlogAbout';

const meta = {
  title: 'Layouts/Blog/About',
  component: BlogAbout,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof BlogAbout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
