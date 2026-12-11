import React from 'react';

import { SURFACE, TEXT } from '../layout-tokens';
import { Html, type RichText } from '../section/Html';
import { Section } from '../section/Section';
import { cx } from '../types';

export type CardColumnsItem = {
  name: React.ReactNode;
  /** Descrição (aceita HTML). */
  description: RichText;
};

export interface CardColumnsProps {
  title: React.ReactNode;
  /** Duas colunas de cartões; a segunda fica deslocada para baixo no desktop. */
  columns: Array<Array<CardColumnsItem>>;
}

/** Cartões em duas colunas escalonadas (valores, perguntas). */
export const CardColumns = ({ title, columns }: CardColumnsProps) => (
  <Section>
    <div className="flex flex-col gap-8 lg:gap-12">
      <h2 className={TEXT.heading}>{title}</h2>
      <div className="grid gap-8 lg:grid-cols-2">
        {columns.map((column, index) => (
          <div key={index} className={cx('space-y-8', index === 1 && 'lg:mt-16')}>
            {column.map((item, itemIndex) => (
              <div key={itemIndex} className={cx(SURFACE, 'flex flex-col gap-4 px-6 py-8')}>
                <h3 className={TEXT.title}>{item.name}</h3>
                <Html value={item.description} as="p" className={TEXT.body} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </Section>
);
