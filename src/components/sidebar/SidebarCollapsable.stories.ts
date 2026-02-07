import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect } from '@storybook/test';

import { SidebarCollapsable } from './SidebarCollapsable';

const meta = {
  title: 'Components/Sidebar/SidebarCollapsable',
  component: SidebarCollapsable,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SidebarCollapsable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Example: Story = {};
