import React from 'react';

import { cx } from '../types';
import {
  FOOTER_LINE,
  FOOTER_WIDTHS,
  FooterCopyright,
  FooterSocials,
  type FooterLink,
  type FooterSocial,
  type FooterWidth,
} from './shared';

export type { FooterLink, FooterSocial, FooterWidth } from './shared';

export interface FooterProps {
  /** Nome exibido no copyright. */
  brand?: string;
  /** Ano do copyright. Padrão: ano atual. */
  year?: number;
  links?: Array<FooterLink>;
  socials?: Array<FooterSocial>;
  /** Centraliza tudo em uma coluna. */
  center?: boolean;
  /** Largura máxima do conteúdo. Padrão: `xl`. */
  width?: FooterWidth;
  /**
   * Limita o rodapé inteiro (inclusive a borda) à largura do conteúdo.
   * Sem a flag, a borda ocupa a tela toda e só o conteúdo interno é limitado.
   */
  contained?: boolean;
  /** Remove a borda superior. */
  borderless?: boolean;
  /** Texto depois do copyright (ex.: versão do build). */
  note?: React.ReactNode;
  /** Conteúdo extra no fim da linha (ex.: `ThemeSwitcher`). */
  extra?: React.ReactNode;
}

/**
 * Rodapé minimalista baseado no `footer` do daisyUI.
 */
export const Footer = ({
  brand = 'Patopolis',
  year = new Date().getFullYear(),
  links,
  socials,
  center = false,
  width = 'xl',
  contained = false,
  borderless = false,
  note,
  extra,
}: FooterProps) => (
  <footer className={cx('bg-base-100 text-base-content', !contained && !borderless && FOOTER_LINE)}>
    <div className={cx('mx-auto px-4', FOOTER_WIDTHS[width])}>
      <div
        className={cx(
          'flex flex-col items-center gap-4 py-6 text-sm',
          contained && !borderless && FOOTER_LINE,
          !center && 'sm:flex-row sm:justify-between',
        )}
      >
        <div className="flex flex-wrap items-center gap-x-2">
          <FooterCopyright year={year} brand={brand} />
          {note && <span className="opacity-60">{note}</span>}
        </div>

        {links && links.length > 0 && (
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="link link-hover opacity-80">
                {link.label}
              </a>
            ))}
          </nav>
        )}

        {(socials?.length || extra) && (
          <div className="flex items-center gap-2">
            <FooterSocials socials={socials} />
            {extra}
          </div>
        )}
      </div>
    </div>
  </footer>
);
