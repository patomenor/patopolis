import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect } from '@storybook/test';

import { CardProfile } from './CardProfile';
import { faNpm } from '@fortawesome/free-brands-svg-icons';

const meta = {
  title: 'Components/Card/CardProfile',
  component: CardProfile,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {
    footerLinks: { control: 'object' },
  },
} satisfies Meta<typeof CardProfile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    img: 'https://placehold.co/200x92',
    imgRadius: 'none',
    bio: 'Fugiat ipsum ipsum deserunt culpa aute sint do nostrud anim incididunt cillum culpa consequat. Excepteur qui ipsum aliquip consequat sint. Sit id mollit nulla mollit nostrud in ea officia proident. Irure nostrud pariatur mollit ad adipisicing reprehenderit deserunt qui eu',
    footerLinks: [
      {
        'url': 'https://example.com/feed',
        'name': 'rss',
      },
      {
        'url': 'https://example.com/linktree',
        'name': 'linktree',
      },
      {
        'url': 'https://example.com/sitemap.xml',
        'name': 'sitemap',
      },
    ],
    links: [
      {
        'section': 'email',
        'items': ['awesome@example.com']
      },
      {
        'section': 'git',
        'items': [
          'github.com/username',
          'gitlab.bolha.io/username',
          'codeberg.org/username',
          'sr.ht/username'
        ],
      },
      {
        'section': 'linkedin',
        'items': ['linkedin.com/in/awesome']
      },
      {
        'section': 'mastodon',
        'items': [
          'mastodon.social/@username',
          'bolha.us/@username'
        ],
      },
    ],
  },
};


// npm
// pypi
// terraform registry
// quay
// dockerhub