import type { Meta, StoryObj } from '@storybook/react';

import { SiteHeader } from './SiteHeader';

const meta = {
  title: 'Components/Menu/SiteHeader',
  component: SiteHeader,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    brand: 'pato menor',
    items: [
      { label: 'sobre', href: '#' },
      {
        label: 'produtos',
        children: [
          { label: 'vagalume', href: '#' },
          { label: 'crepusculo', href: '#' },
        ],
      },
      { label: 'contato', href: '#' },
    ],
    action: { label: 'suporte', href: '#' },
  },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
