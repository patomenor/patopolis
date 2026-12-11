import React from 'react';

import { ACTION, TEXT } from '../layout-tokens';
import type { LinkAction } from '../banner/BannerBox';
import { Html, type RichText } from '../section/Html';
import { Section } from '../section/Section';

export interface ContentSplitProps {
  title: React.ReactNode;
  /** Texto (aceita HTML). */
  text: RichText;
  action?: LinkAction;
}

/** Título à esquerda e texto com ação ocupando duas colunas à direita. */
export const ContentSplit = ({ title, text, action }: ContentSplitProps) => (
  <Section>
    <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
      <h2 className={TEXT.heading}>{title}</h2>
      <div className="flex flex-col items-start gap-8 sm:gap-10 lg:col-span-2">
        <Html value={text} as="p" className={TEXT.body} />
        {action && (
          <a href={action.href} target={action.target} className={ACTION}>
            {action.label}
          </a>
        )}
      </div>
    </div>
  </Section>
);
