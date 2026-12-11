import React from 'react';

import { Icon, type IconName } from '../icon/Icon';

/** Largura máxima do conteúdo do rodapé (acompanha o container da página). */
export const FOOTER_WIDTHS = {
  /** Mesma largura do container do site (`max-w-7xl`). */
  site: 'max-w-2xl sm:px-6 lg:max-w-7xl lg:px-8',
  sm: 'max-w-screen-sm sm:px-6',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
} as const;

export type FooterWidth = keyof typeof FOOTER_WIDTHS;

/** Linha divisória do rodapé. */
export const FOOTER_LINE = 'border-t border-base-300';

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterSocial = {
  /** Nome do ícone (ver componente `Icon`). */
  icon: IconName;
  href: string;
  /** Texto acessível do link. */
  label: string;
};

/** Links de redes sociais como ícones. */
export const FooterSocials = ({ socials }: { socials?: Array<FooterSocial> }) => {
  if (!socials?.length) return null;

  return (
    <nav className="flex gap-1">
      {socials.map((social) => (
        <a
          key={social.href}
          href={social.href}
          aria-label={social.label}
          title={social.label}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost btn-sm btn-square"
        >
          <Icon name={social.icon} size={16} />
        </a>
      ))}
    </nav>
  );
};

/** Linha de copyright. */
export const FooterCopyright = ({ year, brand }: { year: number; brand: string }) => (
  <p className="opacity-60">
    © {year} {brand}
  </p>
);
