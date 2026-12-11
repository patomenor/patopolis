import React from 'react';

import { CONTAINER, SECTION } from '../layout-tokens';
import { cx } from '../types';

export interface ContainerProps {
  children: React.ReactNode;
  /** Largura máxima: `site` (padrão, até max-w-7xl), `md` ou `sm` (leitura). */
  size?: 'site' | 'md' | 'sm';
  className?: string;
}

const SIZES = {
  site: CONTAINER,
  md: 'mx-auto max-w-screen-md px-4 sm:px-6',
  sm: 'mx-auto max-w-screen-sm px-4 sm:px-6',
} as const;

/** Container de conteúdo com as margens do site. */
export const Container = ({ children, size = 'site', className }: ContainerProps) => (
  <div className={cx(SIZES[size], className)}>{children}</div>
);

export interface SectionProps extends ContainerProps {
  id?: string;
  /** Classes extras no `<section>`. */
  sectionClassName?: string;
}

/** Seção com o espaçamento vertical do site (`py-16 sm:py-20`) e container. */
export const Section = ({ children, id, size, className, sectionClassName }: SectionProps) => (
  <section id={id} className={cx(SECTION, sectionClassName)}>
    <Container size={size} className={className}>
      {children}
    </Container>
  </section>
);
