import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect } from '@storybook/test';

import { AuthLogin } from './AuthLogin';

const meta = {
  title: 'Components/Auth/AuthLogin',
  component: AuthLogin,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {},
} satisfies Meta<typeof AuthLogin>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: 'ex',
  }
};

export const NoSocial: Story = {
  args: {
    text: 'ex',
  }
};

export const WithSocial: Story = {
  args: {
    text: 'ex',
  }
};