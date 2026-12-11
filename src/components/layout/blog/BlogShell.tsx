import React from 'react';

import { Footer } from '../../footer/Footer';
import { PageShell } from '../PageShell';

const BLOG_LINKS = [
  { label: 'Posts', href: '#' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'RSS', href: '/feed' },
];

const BLOG_SOCIALS = [
  { icon: 'github' as const, href: 'https://github.com/username', label: 'GitHub' },
  { icon: 'mastodon' as const, href: 'https://mastodon.social/@username', label: 'Mastodon' },
];

/** Estrutura das páginas do blog: menu único (opcional), sem login. */
export const BlogShell = ({ children, menu = true }: { children: React.ReactNode; menu?: boolean }) => (
  <PageShell menu={menu} links={BLOG_LINKS} auth={false} footer={<Footer socials={BLOG_SOCIALS} />}>
    {children}
  </PageShell>
);
