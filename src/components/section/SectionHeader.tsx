import React from 'react';

import { TEXT } from '../layout-tokens';
import { cx } from '../types';

export interface SectionHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** `h1` para o topo da página, `h2` para seções. */
  as?: 'h1' | 'h2';
  align?: 'start' | 'center';
  className?: string;
}

/** Título e subtítulo de seção na tipografia do site. */
export const SectionHeader = ({ title, subtitle, as = 'h2', align = 'start', className }: SectionHeaderProps) => {
  const Heading = as;
  return (
    <div className={cx('flex flex-col gap-4 sm:gap-6', align === 'center' && 'text-center', className)}>
      <Heading className={as === 'h1' ? TEXT.display : TEXT.heading}>{title}</Heading>
      {subtitle && <p className={cx(TEXT.lead, align === 'center' ? 'mx-auto max-w-xl' : 'max-w-lg')}>{subtitle}</p>}
    </div>
  );
};
