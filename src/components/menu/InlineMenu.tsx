import React from 'react';

import { cx } from '../types';
import type { MenuLink } from './Classic';

export interface InlineMenuProps {
  brand: string;
  brandHref?: string;
  links?: Array<MenuLink>;
  /** Separador entre os links. */
  separator?: string;
  className?: string;
}

/** Topo minimalista: marca à esquerda e links separados por "/" à direita. */
export const InlineMenu = ({ brand, brandHref = '/', links = [], separator = '/', className }: InlineMenuProps) => (
  <div className={cx('flex flex-wrap items-center justify-between gap-y-2', className)}>
    <a href={brandHref} className="font-semibold text-base-content">
      {brand}
    </a>
    {links.length > 0 && (
      <nav className="flex gap-1 text-base-content/70">
        {links.map((link, index) => (
          <React.Fragment key={link.href}>
            {index > 0 && <span aria-hidden="true">{separator}</span>}
            <a href={link.href} className="link link-hover hover:text-base-content">
              {link.label}
            </a>
          </React.Fragment>
        ))}
      </nav>
    )}
  </div>
);
