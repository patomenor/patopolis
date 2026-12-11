import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { PostBody } from './PostBody';

const meta = {
  title: 'Components/Post/PostBody',
  component: PostBody,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: {
    children: (
      <>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto enim maxime sit laudantium!</p>
        <p>Accusamus similique reiciendis et recusandae provident repellendus rem doloremque eaque error assumenda?</p>
      </>
    ),
  },
} satisfies Meta<typeof PostBody>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Serif: Story = {};

export const SansSerif: Story = {
  args: { serif: false },
};
