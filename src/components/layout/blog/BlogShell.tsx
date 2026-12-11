import React from 'react';

import { Footer } from '../../footer/Footer';
import type { FooterSocial } from '../../footer/shared';
import type { MenuLink } from '../../menu/Classic';
import { InlineMenu } from '../../menu/InlineMenu';
import { PageShell } from '../../page/PageShell';
import { Container } from '../../section/Section';
import { ThemeSwitcher } from '../../theme/ThemeToggle';

const BLOG_SOCIALS: Array<FooterSocial> = [
  { icon: 'github', href: 'https://github.com/username', label: 'GitHub' },
  { icon: 'mastodon', href: 'https://mastodon.social/@username', label: 'Mastodon' },
  { icon: 'rss', href: '/feed.xml', label: 'RSS' },
];

export interface BlogShellProps {
  children: React.ReactNode;
  /** Nome do blog. Com ele, aparece o menu do topo. */
  brand?: string;
  /** Links do menu do topo. */
  links?: Array<MenuLink>;
  socials?: Array<FooterSocial>;
  /** Texto depois do copyright. */
  footerNote?: React.ReactNode;
  /** Botões de tema no rodapé (dependem do `THEME_SCRIPT`). */
  themeSwitcher?: boolean;
}

/** Estrutura das páginas do blog: menu enxuto opcional, conteúdo em coluna estreita e rodapé. */
export const BlogShell = ({
  children,
  brand,
  links,
  socials = brand ? undefined : BLOG_SOCIALS,
  footerNote,
  themeSwitcher = false,
}: BlogShellProps) => (
  <PageShell
    menu={false}
    footer={
      <Footer
        brand={brand}
        socials={socials}
        note={footerNote}
        extra={themeSwitcher ? <ThemeSwitcher /> : undefined}
        width={brand ? 'sm' : 'md'}
        contained
        borderless
      />
    }
  >
    {brand && (
      <header className="py-5">
        <Container size="sm">
          <InlineMenu brand={brand} links={links} />
        </Container>
      </header>
    )}
    {children}
  </PageShell>
);
