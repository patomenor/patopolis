import type { Meta, StoryObj } from '@storybook/react';

import { Footer } from './Footer';

const links = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
  { label: 'Privacidade', href: '#privacidade' },
];

const socials = [
  { icon: 'github' as const, href: 'https://github.com/username', label: 'GitHub' },
  { icon: 'mastodon' as const, href: 'https://mastodon.social/@username', label: 'Mastodon' },
  { icon: 'linkedin' as const, href: 'https://linkedin.com/in/username', label: 'LinkedIn' },
  { icon: 'rss' as const, href: '/feed.xml', label: 'RSS' },
];

const meta = {
  title: 'Components/Footer/Footer',
  component: Footer,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: { year: 2026 },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Minimal: Story = {};

export const WithLinks: Story = {
  args: { links },
};

export const Complete: Story = {
  args: { links, socials },
};

export const Centered: Story = {
  args: { links, socials, center: true },
};

export const Contained: Story = {
  args: { links, socials, width: 'md', contained: true },
};

export const Borderless: Story = {
  args: { links, socials, borderless: true },
};
