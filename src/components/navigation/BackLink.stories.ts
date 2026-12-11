import type { Meta, StoryObj } from '@storybook/react';

import { BackLink } from './BackLink';

const meta = {
  title: 'Components/Navigation/BackLink',
  component: BackLink,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: { href: '/' },
} satisfies Meta<typeof BackLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomLabel: Story = {
  args: { label: 'Voltar ao blog' },
};
