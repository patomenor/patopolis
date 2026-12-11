import React from 'react';

import { Icon } from '../icon/Icon';
import { CONTAINER } from '../layout-tokens';
import { ThemeToggle } from '../theme/ThemeToggle';
import { cx } from '../types';

export type SiteNavItem = {
  label: string;
  /** Link direto. */
  href?: string;
  /** Submenu (abre em dropdown). */
  children?: Array<{ label: string; href: string }>;
};

export interface SiteHeaderProps {
  /** Nome da marca. */
  brand: string;
  /** Destino da marca. Padrão: "/". */
  brandHref?: string;
  /** Logo. Padrão: pato. */
  logo?: React.ReactNode;
  items?: Array<SiteNavItem>;
  /** Botão de destaque à direita (ex.: "suporte"). */
  action?: { label: string; href: string; target?: string };
  /** Exibe o botão de tema (depende do `THEME_SCRIPT`). */
  themeToggle?: boolean;
  /** Texto do botão do menu no celular. */
  menuLabel?: string;
}

const Chevron = () => (
  <svg className="h-4 w-4" aria-hidden="true" viewBox="0 0 24 24" fill="none">
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" />
  </svg>
);

/**
 * Cabeçalho do site: marca, navegação com submenus, botão de tema e ação.
 * Os submenus usam o `dropdown` do daisyUI por foco: funcionam sem JavaScript.
 */
export const SiteHeader = ({
  brand,
  brandHref = '/',
  logo = <Icon name="duck" className="h-8 w-auto -scale-x-100" />,
  items = [],
  action,
  themeToggle = true,
  menuLabel = 'Abrir menu',
}: SiteHeaderProps) => (
  <nav className={cx('navbar min-h-0 flex-wrap py-4', CONTAINER)}>
    <div className={cx('navbar-start w-auto flex-1', items.length > 0 && 'md:flex-none')}>
      <a href={brandHref} className="flex items-center gap-3">
        {logo}
        <span className="self-center whitespace-nowrap text-xl font-semibold">{brand}</span>
      </a>
    </div>

    {items.length > 0 && (
      <ul className="navbar-center hidden flex-1 items-center justify-center gap-8 font-medium md:flex">
        {items.map((item) =>
          item.children ? (
            <li key={item.label} className="dropdown dropdown-center">
              <div tabIndex={0} role="button" className="flex cursor-pointer items-center gap-1.5">
                {item.label}
                <Chevron />
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu z-10 mt-3 w-max gap-1 rounded-box bg-primary p-4 text-sm text-primary-content shadow"
              >
                {item.children.map((child) => (
                  <li key={child.href}>
                    <a href={child.href} className="px-0 py-1 hover:bg-transparent hover:underline">
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ) : (
            <li key={item.label}>
              <a href={item.href} className="hover:underline">
                {item.label}
              </a>
            </li>
          ),
        )}
      </ul>
    )}

    <div className="navbar-end w-auto gap-1 md:gap-2">
      {themeToggle && <ThemeToggle />}
      {action && (
        <a href={action.href} target={action.target} className="btn btn-primary btn-sm h-auto px-3 py-2 text-sm font-medium">
          {action.label}
        </a>
      )}
      {items.length > 0 && (
        <div className="dropdown dropdown-end md:hidden">
          <div tabIndex={0} role="button" aria-label={menuLabel} className="btn btn-ghost btn-square">
            <svg className="h-6 w-6" aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14" />
            </svg>
          </div>
          <ul tabIndex={0} className="dropdown-content menu z-10 mt-3 w-64 rounded-box border border-base-300 bg-base-100 p-2 shadow">
            {items.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <span className="menu-title">{item.label}</span>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <a href={child.href}>{child.label}</a>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a href={item.href}>{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </nav>
);
