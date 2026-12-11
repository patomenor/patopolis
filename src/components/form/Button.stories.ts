import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import { Button } from './Button';

const meta = {
  title: 'Components/Form/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onClick: fn(), label: 'Button' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Primary: Story = {
  args: { color: 'primary' },
};

export const Outline: Story = {
  args: { color: 'secondary', variant: 'outline' },
};

export const Ghost: Story = {
  args: { variant: 'ghost' },
};

export const Large: Story = {
  args: { color: 'accent', size: 'lg' },
};

export const Small: Story = {
  args: { color: 'neutral', size: 'sm' },
};
