import React from 'react';

import { ACTION, SURFACE, TEXT } from '../layout-tokens';
import { Html, type RichText } from '../section/Html';
import { Section } from '../section/Section';
import { cx } from '../types';

export type LinkAction = {
  label: React.ReactNode;
  href: string;
  target?: string;
};

export interface BannerBoxProps {
  title: React.ReactNode;
  /** Texto de apoio (aceita HTML). */
  subtitle?: RichText;
  action?: LinkAction;
}

/** Chamada para ação centralizada em caixa de fundo suave. */
export const BannerBox = ({ title, subtitle, action }: BannerBoxProps) => (
  <Section className="text-center">
    <div className={cx(SURFACE, 'flex flex-col items-center gap-8 px-5 py-16 sm:gap-10')}>
      <div className="flex flex-col gap-4 sm:gap-6">
        <h2 className={cx('mx-auto', TEXT.heading)}>{title}</h2>
        {subtitle && <Html value={subtitle} as="p" className="mx-auto max-w-2xl text-lg text-base-content/70" />}
      </div>
      {action && (
        <a href={action.href} target={action.target} className={ACTION}>
          {action.label}
        </a>
      )}
    </div>
  </Section>
);
