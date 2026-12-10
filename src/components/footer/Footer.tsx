import React from 'react';

import { Icon, type IconName } from '../icon/Icon';
import { cx } from '../types';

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

export interface FooterProps {
  /** Nome exibido no copyright. */
  brand?: string;
  /** Ano do copyright. Padrão: ano atual. */
  year?: number;
  links?: Array<FooterLink>;
  socials?: Array<FooterSocial>;
  /** Centraliza tudo em uma coluna. */
  center?: boolean;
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
}: FooterProps) => (
  <footer className="border-t border-base-300 bg-base-100 text-base-content">
    <div
      className={cx(
        'mx-auto flex max-w-screen-xl flex-col items-center gap-4 px-4 py-6 text-sm',
        !center && 'sm:flex-row sm:justify-between',
      )}
    >
      <p className="opacity-60">
        © {year} {brand}
      </p>

      {links && links.length > 0 && (
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="link link-hover opacity-80">
              {link.label}
            </a>
          ))}
        </nav>
      )}

      {socials && socials.length > 0 && (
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
      )}
    </div>
  </footer>
);
