import React from 'react';

import { cx, type Color } from '../types';

const COLORS: Record<Color, string> = {
  neutral: 'bg-neutral text-neutral-content',
  primary: 'bg-primary text-primary-content',
  secondary: 'bg-secondary text-secondary-content',
  accent: 'bg-accent text-accent-content',
  info: 'bg-info text-info-content',
  success: 'bg-success text-success-content',
  warning: 'bg-warning text-warning-content',
  error: 'bg-error text-error-content',
};

export interface AnnouncementTopFixedProps {
  text: string;
  link: string;
  linkText: string;
  /** Cor do tema daisyUI. */
  color?: Color;
}

/**
 * Faixa de aviso no topo da página.
 */
export const AnnouncementTopFixed = ({ text, link, linkText, color = 'neutral' }: AnnouncementTopFixedProps) => (
  <div className={cx('px-4 py-3 text-center text-sm font-medium', COLORS[color])}>
    {text}{' '}
    <a href={link} className="link">
      {linkText}
    </a>
  </div>
);
