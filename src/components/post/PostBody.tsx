import React from 'react';

import { cx } from '../types';

export interface PostBodyProps {
  children: React.ReactNode;
  /** Usa fonte serifada (padrão: true). */
  serif?: boolean;
}

/**
 * Corpo de texto do post, com espaçamento entre parágrafos.
 */
export const PostBody = ({ children, serif = true }: PostBodyProps) => (
  <div className={cx('space-y-6 tracking-wide', serif && 'font-serif')}>{children}</div>
);
