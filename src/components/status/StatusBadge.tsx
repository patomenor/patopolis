import React from 'react';

import { Icon } from '../icon/Icon';
import { cx } from '../types';
import { STATUS_LEVELS, type StatusLevel } from './levels';

export interface StatusBadgeProps {
  level: StatusLevel;
  /** Texto. Padrão: rótulo do nível. */
  label?: React.ReactNode;
  className?: string;
}

/** Ponto colorido com o nome do status. */
export const StatusBadge = ({ level, label, className }: StatusBadgeProps) => {
  const style = STATUS_LEVELS[level];
  return (
    <span className={cx('inline-flex items-center gap-2 text-sm font-medium', style.text, className)}>
      <span className={cx('h-2 w-2 rounded-full', style.solid)} aria-hidden="true" />
      {label ?? style.label}
    </span>
  );
};

export interface StatusIndicatorProps {
  level: StatusLevel;
  /** Texto. Padrão: rótulo do nível. */
  label?: React.ReactNode;
  /** Link para a página de status. */
  href?: string;
  className?: string;
}

/** Selo com contorno e ícone, para rodapés ("todos os sistemas operacionais"). */
export const StatusIndicator = ({ level, label, href, className }: StatusIndicatorProps) => {
  const style = STATUS_LEVELS[level];
  const classes = cx(
    'inline-flex items-center gap-2 rounded-box border border-current px-3 py-2 text-lg font-medium',
    level === 'operational' ? 'text-base-content/70' : style.text,
    href && 'transition hover:opacity-80',
    className,
  );
  const content = (
    <>
      <Icon name={style.icon} aria-hidden="true" />
      {label ?? style.label}
    </>
  );
  return href ? (
    <a href={href} className={classes}>
      {content}
    </a>
  ) : (
    <span className={classes}>{content}</span>
  );
};
