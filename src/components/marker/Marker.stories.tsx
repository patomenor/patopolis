import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect } from '@storybook/test';
import React from 'react';
import { FaTag } from 'react-icons/fa';

import { Marker } from './Marker';

const meta = {
  title: 'Components/Marker/Marker',
  component: Marker,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {},
} satisfies Meta<typeof Marker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoIcon: Story = {
  args: {
    text: 'awesomeMaker',
    radius: 'rounded-sm',
    colorWeight: '100',
    colorName: 'gray',
    backgroundColorWeight: '800',
    backgroundColorName: 'gray',
  }
};

export const WithIcon: Story = {
  args: {
    text: 'awesomeMaker',
    icon: <FaTag />,
    radius: 'rounded-sm',
    colorWeight: '100',
    colorName: 'gray',
    backgroundColorWeight: '800',
    backgroundColorName: 'gray',
  }
};