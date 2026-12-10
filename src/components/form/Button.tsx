import React from 'react';

import { cx, type Color, type Size } from '../types';

const COLORS: Record<Color, string> = {
  neutral: 'btn-neutral',
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  accent: 'btn-accent',
  info: 'btn-info',
  success: 'btn-success',
  warning: 'btn-warning',
  error: 'btn-error',
};

const VARIANTS = {
  solid: '',
  soft: 'btn-soft',
  outline: 'btn-outline',
  dash: 'btn-dash',
  ghost: 'btn-ghost',
  link: 'btn-link',
} as const;

const SIZES: Record<Size, string> = {
  xs: 'btn-xs',
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
  xl: 'btn-xl',
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Texto do botão (ou use `children`). */
  label?: React.ReactNode;
  /** Cor do tema daisyUI. Sem cor, usa o estilo padrão do `btn`. */
  color?: Color;
  /** Estilo visual. */
  variant?: keyof typeof VARIANTS;
  /** Tamanho. */
  size?: Size;
  /** Ocupa toda a largura disponível. */
  block?: boolean;
}

/**
 * Botão baseado no `btn` do daisyUI.
 */
export const Button = ({
  label,
  children,
  color,
  variant = 'solid',
  size = 'md',
  block = false,
  type = 'button',
  className,
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={cx('btn', color && COLORS[color], VARIANTS[variant], SIZES[size], block && 'btn-block', className)}
    {...props}
  >
    {children ?? label}
  </button>
);
