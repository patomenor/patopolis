import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect } from '@storybook/test';

import { FeatureGrid } from './FeatureGrid';

const meta = {
  title: 'Components/Feature/Grid',
  component: FeatureGrid,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {
    items: { control: 'object' },
  }
} satisfies Meta<typeof FeatureGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    img: 'https://placehold.co/200x92',
    imgRadius: 'rounded-none',
    title: 'What makes us special',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat dolores iure fugit totam iste obcaecati. Consequatur ipsa quod ipsum sequi culpa delectus, cumque id tenetur quibusdam, quos fuga minima.',
    items: [
      {
        title: 'Lorem, ipsum dolor.',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error cumque tempore est ab possimus quisquam reiciendis tempora animi! Quaerat, saepe?'
      },
      {
        title: 'Lorem, ipsum dolor.',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error cumque tempore est ab possimus quisquam reiciendis tempora animi! Quaerat, saepe?'
      },
      {
        title: 'Lorem, ipsum dolor.',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error cumque tempore est ab possimus quisquam reiciendis tempora animi! Quaerat, saepe?'
      },
      {
        title: 'Lorem, ipsum dolor.',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error cumque tempore est ab possimus quisquam reiciendis tempora animi! Quaerat, saepe?'
      },
      {
        title: 'Lorem, ipsum dolor.',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error cumque tempore est ab possimus quisquam reiciendis tempora animi! Quaerat, saepe?'
      },
      {
        title: 'Lorem, ipsum dolor.',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error cumque tempore est ab possimus quisquam reiciendis tempora animi! Quaerat, saepe?'
      },
      {
        title: 'Lorem, ipsum dolor.',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error cumque tempore est ab possimus quisquam reiciendis tempora animi! Quaerat, saepe?'
      },
      {
        title: 'Lorem, ipsum dolor.',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error cumque tempore est ab possimus quisquam reiciendis tempora animi! Quaerat, saepe?'
      }
    ],
  },
};
