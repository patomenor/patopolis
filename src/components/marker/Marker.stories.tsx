import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { FaTag } from 'react-icons/fa';

import { Marker } from './Marker';

const meta = {
  title: 'Components/Marker/Marker',
  component: Marker,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { text: 'awesomeMarker' },
} satisfies Meta<typeof Marker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoIcon: Story = {};

export const WithIcon: Story = {
  args: { icon: <FaTag />, color: 'primary' },
};

export const Outline: Story = {
  args: { color: 'accent', variant: 'outline' },
};
