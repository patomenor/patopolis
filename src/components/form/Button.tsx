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

export type ButtonVariant = keyof typeof VARIANTS;

export interface ButtonStyleProps {
  /** Cor do tema daisyUI. Sem cor, usa o estilo padrão do `btn`. */
  color?: Color;
  /** Estilo visual. */
  variant?: ButtonVariant;
  /** Tamanho. */
  size?: Size;
  /** Ocupa toda a largura disponível. */
  block?: boolean;
}

/** Classes do `btn` do daisyUI; útil para estilizar links como botões. */
export const buttonClassName = ({ color, variant = 'solid', size = 'md', block = false }: ButtonStyleProps = {}) =>
  cx('btn', color && COLORS[color], VARIANTS[variant], SIZES[size], block && 'btn-block');

export interface ButtonProps extends ButtonStyleProps, Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  /** Texto do botão (ou use `children`). */
  label?: React.ReactNode;
}

/**
 * Botão baseado no `btn` do daisyUI.
 */
export const Button = ({
  label,
  children,
  color,
  variant,
  size,
  block,
  type = 'button',
  className,
  ...props
}: ButtonProps) => (
  <button type={type} className={cx(buttonClassName({ color, variant, size, block }), className)} {...props}>
    {children ?? label}
  </button>
);
