import type { Meta, StoryObj } from '@storybook/react';

import { AnnouncementTopFixed } from './AnnouncementTopFixed';

const meta = {
  title: 'Components/Announcement/Top fixed',
  component: AnnouncementTopFixed,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    text: 'deseja me contratar?',
    link: '#',
    linkText: 'Entre em contato',
  },
} satisfies Meta<typeof AnnouncementTopFixed>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Primary: Story = {
  args: { color: 'primary' },
};
