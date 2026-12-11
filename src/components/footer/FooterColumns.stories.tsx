import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { FooterColumns } from './FooterColumns';

const columns = [
  {
    title: 'Produto',
    links: [
      { label: 'Componentes', href: '#componentes' },
      { label: 'Temas', href: '#temas' },
      { label: 'Changelog', href: '#changelog' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre', href: '#sobre' },
      { label: 'Blog', href: '#blog' },
      { label: 'Contato', href: '#contato' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Termos de uso', href: '#termos' },
      { label: 'Privacidade', href: '#privacidade' },
      { label: 'Cookies', href: '#cookies' },
    ],
  },
];

const socials = [
  { icon: 'github' as const, href: 'https://github.com/username', label: 'GitHub' },
  { icon: 'mastodon' as const, href: 'https://mastodon.social/@username', label: 'Mastodon' },
  { icon: 'linkedin' as const, href: 'https://linkedin.com/in/username', label: 'LinkedIn' },
  { icon: 'rss' as const, href: '/feed.xml', label: 'RSS' },
  { icon: 'instagram' as const, href: 'https://instagram.com/username', label: 'Instagram' },
];

const meta = {
  title: 'Components/Footer/Columns',
  component: FooterColumns,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    brand: 'Patopolis',
    slogan: 'Componentes simples para interfaces consistentes.',
    columns,
    socials,
    year: 2026,
  },
} satisfies Meta<typeof FooterColumns>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomLogo: Story = {
  args: {
    brand: 'Acme',
    logo: <img src="https://placehold.co/40x40" alt="" className="size-10 rounded-box" />,
  },
};

export const WithoutSocials: Story = {
  args: { socials: undefined },
};

export const Contained: Story = {
  args: { width: 'lg', contained: true },
};

export const Borderless: Story = {
  args: { borderless: true },
};
