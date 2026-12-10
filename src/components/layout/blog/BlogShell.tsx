import React from 'react';

import { PageShell } from '../PageShell';

const BLOG_LINKS = [
  { label: 'Posts', href: '#' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'RSS', href: '/feed' },
];

/** Estrutura das páginas do blog: menu único, sem login. */
export const BlogShell = ({ children }: { children: React.ReactNode }) => (
  <PageShell links={BLOG_LINKS} auth={false}>
    {children}
  </PageShell>
);
