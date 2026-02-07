import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect } from '@storybook/test';

import { Icon } from './Icon';

const meta = {
  title: 'Components/Icon/Base',
  component: Icon,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Regular: Story = {
  args: {
    prefix: 'fas',
    name: 'arrow-up'
  }
};

export const RegularOther: Story = {
  args: {
    prefix: 'fas',
    name: 'circle-arrow-up'
  }
};

export const Solid: Story = {
  args: {
    prefix: 'far',
    name: 'circle-up'
  }
};

export const Google: Story = {
  args: {
    prefix: 'fab',
    name: 'google'
  }
};

export const Github: Story = {
  args: {
    prefix: 'fab',
    name: 'github'
  }
};

export const GithubAlt: Story = {
  args: {
    prefix: 'fab',
    name: 'github-alt'
  }
};
