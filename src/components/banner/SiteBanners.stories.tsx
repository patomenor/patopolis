import type { Meta, StoryObj } from '@storybook/react';

import { BannerBox } from './BannerBox';
import { BannerHeading } from './BannerHeading';
import { BannerPhoto } from './BannerPhoto';

const meta = {
  title: 'Components/Banner/Site',
  component: BannerPhoto,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    title: 'tecnologia sem complicação',
    subtitle: 'infraestrutura, redes e software para pequenas empresas',
    photo: {
      url: 'https://placehold.co/1280x640',
      alt: 'Foto de exemplo',
      credit: 'foto: <a href="#">fulano</a>',
    },
  },
} satisfies Meta<typeof BannerPhoto>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Photo: Story = {};

export const Heading: StoryObj<typeof BannerHeading> = {
  render: (args) => <BannerHeading {...args} />,
  args: { title: 'devops', subtitle: 'automação da infraestrutura como código' },
};

export const Box: StoryObj<typeof BannerBox> = {
  render: (args) => <BannerBox {...args} />,
  args: {
    title: 'nós nadamos, voamos e andamos',
    subtitle: 'a gente também faz muita coisa.<br />se fizer sentido, vamos conversar.',
    action: { label: 'entre em contato', href: '#' },
  },
};
