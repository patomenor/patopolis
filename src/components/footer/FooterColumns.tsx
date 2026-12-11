import React from 'react';

import { Icon } from '../icon/Icon';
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

export type FooterColumn = {
  title: string;
  links: Array<FooterLink>;
};

export interface FooterColumnsProps {
  /** Logo da empresa (imagem, SVG ou ícone). Padrão: pato. */
  logo?: React.ReactNode;
  /** Nome da empresa. */
  brand?: string;
  /** Slogan abaixo do nome. */
  slogan?: string;
  /** Colunas de links (o layout foi pensado para 3). */
  columns: Array<FooterColumn>;
  /** Redes sociais exibidas como ícones na linha de baixo. */
  socials?: Array<FooterSocial>;
  /** Ano do copyright. Padrão: ano atual. */
  year?: number;
  /** Largura máxima do conteúdo. Padrão: `xl`. */
  width?: FooterWidth;
  /**
   * Limita o rodapé inteiro (inclusive a borda) à largura do conteúdo.
   * Sem a flag, a borda ocupa a tela toda e só o conteúdo interno é limitado.
   */
  contained?: boolean;
  /** Remove a borda superior. */
  borderless?: boolean;
}

/**
 * Rodapé com marca, colunas de links e linha inferior com copyright e redes sociais.
 * Baseado no `footer` do daisyUI.
 */
export const FooterColumns = ({
  logo = <Icon name="duck" size={40} className="text-primary" />,
  brand = 'Patopolis',
  slogan,
  columns,
  socials,
  year = new Date().getFullYear(),
  width = 'xl',
  contained = false,
  borderless = false,
}: FooterColumnsProps) => {
  const padding = contained ? undefined : 'px-4';

  return (
    <footer className={cx('bg-base-200 text-base-content', contained ? 'px-4' : !borderless && FOOTER_LINE)}>
      <div className={cx('mx-auto', FOOTER_WIDTHS[width], contained && !borderless && FOOTER_LINE)}>
        <div className={cx('footer gap-10 py-10 sm:footer-horizontal', padding)}>
          <aside className="max-w-xs">
            <a href="/" className="flex items-center gap-3">
              {logo}
              <span className="text-xl font-bold">{brand}</span>
            </a>
            {slogan && <p className="opacity-70">{slogan}</p>}
          </aside>

          {columns.map((column) => (
            <nav key={column.title}>
              <h6 className="footer-title">{column.title}</h6>
              {column.links.map((link) => (
                <a key={link.href + link.label} href={link.href} className="link link-hover">
                  {link.label}
                </a>
              ))}
            </nav>
          ))}
        </div>
      </div>

      <div className={cx(!contained && FOOTER_LINE)}>
        <div
          className={cx(
            'mx-auto flex flex-col items-center gap-4 py-4 text-sm sm:flex-row sm:justify-between',
            FOOTER_WIDTHS[width],
            padding,
            contained && FOOTER_LINE,
          )}
        >
          <FooterCopyright year={year} brand={brand} />
          <FooterSocials socials={socials} />
        </div>
      </div>
    </footer>
  );
};
