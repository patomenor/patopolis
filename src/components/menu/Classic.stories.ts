import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import { Classic } from './Classic';

const meta = {
  title: 'Components/Menu/Classic',
  component: Classic,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    onLogin: fn(),
    onLogout: fn(),
    onCreateAccount: fn(),
  },
} satisfies Meta<typeof Classic>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LoggedIn: Story = {
  args: { user: { name: 'Jane Doe' } },
};

export const LoggedOut: Story = {};

export const LinksOnly: Story = {
  args: {
    auth: false,
    links: [
      { label: 'Posts', href: '#' },
      { label: 'Sobre', href: '#sobre' },
      { label: 'RSS', href: '/feed' },
    ],
  },
};
