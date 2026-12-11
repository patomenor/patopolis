import React from 'react';

import { Icon } from '../icon/Icon';
import { cx } from '../types';

export interface ThemeToggleProps {
  /** Texto acessível. */
  label?: string;
  className?: string;
}

/**
 * Botão que alterna entre claro e escuro. Funciona sem hidratação:
 * depende do `THEME_SCRIPT` carregado na página.
 */
export const ThemeToggle = ({ label = 'Alternar tema', className }: ThemeToggleProps) => (
  <button
    type="button"
    data-set-theme="toggle"
    aria-label={label}
    title={label}
    className={cx('btn btn-ghost btn-square h-12 w-12', className)}
  >
    <Icon name="sun" className="hidden h-6 w-6 dark:block" />
    <Icon name="moon" className="h-6 w-6 dark:hidden" />
  </button>
);

export interface ThemeSwitcherProps {
  labels?: { light: string; dark: string; system: string };
  className?: string;
}

/** Três botões: claro, escuro e sistema. Também depende do `THEME_SCRIPT`. */
export const ThemeSwitcher = ({
  labels = { light: 'Tema claro', dark: 'Tema escuro', system: 'Tema do sistema' },
  className,
}: ThemeSwitcherProps) => (
  <div className={cx('flex items-center gap-1', className)}>
    {(['light', 'dark', 'system'] as const).map((theme) => (
      <button
        key={theme}
        type="button"
        data-set-theme={theme}
        aria-label={labels[theme]}
        title={labels[theme]}
        className="btn btn-ghost btn-sm btn-circle"
      >
        <Icon name={theme === 'light' ? 'sun' : theme === 'dark' ? 'moon' : 'monitor'} size={16} />
      </button>
    ))}
  </div>
);
