import React from 'react';
import { RiStarFill } from 'react-icons/ri';

import { TEXT } from '../layout-tokens';
import { Section } from '../section/Section';
import { cx } from '../types';

export type Testimonial = {
  name: string;
  description?: string;
  image?: string;
  message: string;
};

export interface TestimonialsProps {
  title: React.ReactNode;
  items: Array<Testimonial>;
  /** Estrelas acima de cada depoimento. */
  stars?: number;
}

/** Depoimentos em três colunas separadas por linhas. */
export const Testimonials = ({ title, items, stars = 3 }: TestimonialsProps) => (
  <Section>
    <div className="flex flex-col items-center gap-12 lg:gap-20">
      <h2 className={cx('mx-auto max-w-xl text-center', TEXT.heading)}>{title}</h2>
      <div className="grid divide-y divide-base-300 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {items.map((item) => (
          <figure key={item.name} className="mx-auto flex max-w-lg flex-col items-center gap-6 py-8 lg:px-8 lg:py-0">
            <div className="flex flex-row gap-2">
              {Array.from({ length: stars }).map((_, index) => (
                <RiStarFill key={index} className="h-6 w-6 text-primary" aria-hidden="true" />
              ))}
            </div>
            <blockquote className={cx('text-center text-lg italic leading-loose', TEXT.muted)}>
              <p>{item.message}</p>
            </blockquote>
            <figcaption className="flex flex-col gap-4">
              {item.image && <img className="mx-auto h-8 w-8 rounded-sm" src={item.image} alt="" />}
              <div className="text-center">
                <div className="text-base font-medium">{item.name}</div>
                {item.description && <div className={cx('text-sm', TEXT.muted)}>{item.description}</div>}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </Section>
);
