import React from 'react';

import { Icon } from '../icon/Icon';
import { TEXT } from '../layout-tokens';
import { Section } from '../section/Section';
import { cx } from '../types';

export type ShowcaseItem = {
  /** Etiqueta acima do título (ex.: "websites"). */
  tag?: string;
  title: React.ReactNode;
  description: React.ReactNode;
  action?: { label: React.ReactNode; href: string };
};

export interface CardShowcaseProps {
  title?: React.ReactNode;
  items: Array<ShowcaseItem>;
}

/** Destaques centralizados em três colunas (cases, parceiros). */
export const CardShowcase = ({ title, items }: CardShowcaseProps) => (
  <Section>
    {title && <h2 className={cx('mb-12 sm:mb-16', TEXT.heading)}>{title}</h2>}
    <div className="grid grid-cols-1 gap-x-20 gap-y-12 text-center sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <div key={index} className="flex flex-col items-center gap-4">
          {item.tag && <span className="badge badge-soft">{item.tag}</span>}
          <h3 className="text-2xl font-medium tracking-tight">{item.title}</h3>
          <p className={TEXT.body}>{item.description}</p>
          {item.action && (
            <a href={item.action.href} className="btn btn-primary font-medium">
              {item.action.label}
              <Icon name="arrow-left" size={12} className="rotate-180" />
            </a>
          )}
        </div>
      ))}
    </div>
  </Section>
);
