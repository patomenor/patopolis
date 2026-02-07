import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect } from '@storybook/test';

import { SidebarIcon } from './SidebarIcon';

const meta = {
  title: 'Components/Sidebar/SidebarIcon',
  component: SidebarIcon,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SidebarIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Example: Story = {};
