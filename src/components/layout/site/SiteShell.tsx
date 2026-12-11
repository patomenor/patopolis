import React from 'react';

import { FooterColumns, type FooterColumn } from '../../footer/FooterColumns';
import type { FooterSocial } from '../../footer/shared';
import { SiteHeader, type SiteHeaderProps } from '../../menu/SiteHeader';

export interface SiteShellProps {
  children: React.ReactNode;
  /** Props do cabeçalho. */
  header: SiteHeaderProps;
  /** Colunas do rodapé. */
  footerColumns?: Array<FooterColumn>;
  footerSocials?: Array<FooterSocial>;
  /** Conteúdo extra no rodapé, abaixo da marca (ex.: `StatusIndicator`). */
  footerAside?: React.ReactNode;
  /** Troca o rodapé inteiro. */
  footer?: React.ReactNode;
}

/**
 * Estrutura das páginas do site: `SiteHeader` + conteúdo + `FooterColumns`.
 * Em Astro, o `<html>`/`<head>` ficam no layout e este componente vai no `<body>`.
 */
export const SiteShell = ({ children, header, footerColumns = [], footerSocials, footerAside, footer }: SiteShellProps) => (
  <div className="flex min-h-screen flex-col bg-base-100 text-base-content">
    <SiteHeader {...header} />
    <main className="flex-1">{children}</main>
    {footer ?? (
      <FooterColumns
        brand={header.brand}
        logo={header.logo ?? undefined}
        columns={footerColumns}
        socials={footerSocials}
        aside={footerAside}
        width="site"
        background="base"
        borderless
      />
    )}
  </div>
);
