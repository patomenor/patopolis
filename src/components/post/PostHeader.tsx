import React from 'react';

import { cx } from '../types';

export interface PostHeaderProps {
  title: string;
  date?: string;
  subtitle?: string;
  /** Linha acima do título no lugar da data (ex.: "3 de mar. de 2026 • 4 min"). */
  meta?: React.ReactNode;
  /** Alinhamento. Padrão: centro. */
  align?: 'center' | 'start';
  /** Tamanho do título: `lg` (padrão) ou `md`, para leitura em coluna estreita. */
  size?: 'lg' | 'md';
}

/**
 * Cabeçalho de post: data, título e subtítulo.
 */
export const PostHeader = ({ title, date, subtitle, meta, align = 'center', size = 'lg' }: PostHeaderProps) => (
  <header className={cx('space-y-1', align === 'center' && 'text-center')}>
    {(meta ?? date) && <p className="text-sm text-base-content/70">{meta ?? date}</p>}
    <h1 className={cx('font-medium tracking-tight', size === 'lg' ? 'text-3xl sm:text-5xl' : 'text-2xl')}>{title}</h1>
    {subtitle && <p className="mt-4 text-lg text-base-content/70">{subtitle}</p>}
  </header>
);
