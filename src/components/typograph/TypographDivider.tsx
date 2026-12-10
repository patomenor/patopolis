import React from 'react';

import { cx } from '../types';

export interface TypographDividerProps {
  /** Texto exibido no meio da linha. Sem texto, renderiza só a linha. */
  text?: string;
  /** Divide na vertical (para uso em layouts flex lado a lado). */
  vertical?: boolean;
  className?: string;
}

/**
 * Divisor baseado no `divider` do daisyUI.
 */
export const TypographDivider = ({ text, vertical = false, className }: TypographDividerProps) => (
  <div className={cx('divider', vertical && 'divider-horizontal', className)}>{text}</div>
);
