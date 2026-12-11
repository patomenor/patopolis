import React from 'react';

import { SURFACE, TEXT } from '../layout-tokens';
import { Html, type RichText } from '../section/Html';
import { Section } from '../section/Section';
import { cx } from '../types';

export type CardGridItem = {
  name: React.ReactNode;
  /** Descrição (aceita HTML). */
  description: RichText;
  /** Link opcional ("ver mais"). */
  url?: string;
};

export interface CardGridProps {
  title: React.ReactNode;
  items: Array<CardGridItem>;
  /** Texto do link dos cartões. */
  linkLabel?: string;
}

/** Grade de cartões em três colunas (serviços, produtos). */
export const CardGrid = ({ title, items, linkLabel = 'ver mais' }: CardGridProps) => (
  <Section>
    <div className="flex flex-col gap-12 sm:gap-16">
      <h2 className={TEXT.heading}>{title}</h2>
      <div className="grid gap-8 lg:grid-cols-3">
        {items.map((item, index) => (
          <div key={index} className={cx(SURFACE, 'flex flex-col gap-12 px-6 py-8')}>
            <div className="flex flex-col gap-4">
              <h3 className={TEXT.title}>{item.name}</h3>
              <Html value={item.description} as="p" className={TEXT.body} />
              {item.url && (
                <p className="flex justify-end">
                  <a href={item.url} className="link link-hover px-5 py-1 text-base font-medium text-base-content/70">
                    {linkLabel}
                  </a>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </Section>
);
