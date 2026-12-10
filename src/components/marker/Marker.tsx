import React from 'react';

import { cx, type Color, type Size } from '../types';

const COLORS: Record<Color, string> = {
  neutral: 'badge-neutral',
  primary: 'badge-primary',
  secondary: 'badge-secondary',
  accent: 'badge-accent',
  info: 'badge-info',
  success: 'badge-success',
  warning: 'badge-warning',
  error: 'badge-error',
};

const VARIANTS = {
  solid: '',
  soft: 'badge-soft',
  outline: 'badge-outline',
  dash: 'badge-dash',
  ghost: 'badge-ghost',
} as const;

const SIZES: Record<Size, string> = {
  xs: 'badge-xs',
  sm: 'badge-sm',
  md: '',
  lg: 'badge-lg',
  xl: 'badge-xl',
};

export interface MarkerProps {
  text: string;
  icon?: React.ReactNode;
  /** Cor do tema daisyUI. */
  color?: Color;
  /** Estilo visual. */
  variant?: keyof typeof VARIANTS;
  /** Tamanho. */
  size?: Size;
  className?: string;
}

/**
 * Marcador baseado no `badge` do daisyUI.
 */
export const Marker = ({
  text,
  icon,
  color = 'neutral',
  variant = 'solid',
  size = 'md',
  className,
}: MarkerProps) => (
  <span className={cx('badge', COLORS[color], VARIANTS[variant], SIZES[size], className)}>
    {icon}
    {text}
  </span>
);
