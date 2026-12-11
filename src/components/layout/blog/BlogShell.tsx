import React from 'react';

import { Footer } from '../../footer/Footer';
import { PageShell } from '../../page/PageShell';

const BLOG_SOCIALS = [
  { icon: 'github' as const, href: 'https://github.com/username', label: 'GitHub' },
  { icon: 'mastodon' as const, href: 'https://mastodon.social/@username', label: 'Mastodon' },
  { icon: 'rss' as const, href: '/feed.xml', label: 'RSS' },
];

/** Estrutura das páginas do blog: sem menu, só conteúdo e rodapé. */
export const BlogShell = ({ children }: { children: React.ReactNode }) => (
  <PageShell menu={false} footer={<Footer socials={BLOG_SOCIALS} width="md" contained borderless />}>
    {children}
  </PageShell>
);
