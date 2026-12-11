import type { Meta, StoryObj } from '@storybook/react';

import { CardLinkColumns } from './CardLinkColumns';

const sections = [
  {
    section: 'email',
    items: ['awesome@example.com'],
  },
  {
    section: 'git',
    items: ['github.com/username', 'codeberg.org/username', 'sr.ht/~username'],
  },
  {
    section: 'mastodon',
    items: ['mastodon.social/@username', 'bolha.us/@username'],
  },
];

const meta = {
  title: 'Components/Card/CardLinkColumns',
  component: CardLinkColumns,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: { sections },
} satisfies Meta<typeof CardLinkColumns>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTitle: Story = {
  args: { title: 'Onde me encontrar' },
};

export const WithoutCard: Story = {
  args: { card: false },
};

export const FourColumns: Story = {
  args: {
    columns: 4,
    sections: [...sections, { section: 'linkedin', items: ['linkedin.com/in/username'] }],
  },
};
