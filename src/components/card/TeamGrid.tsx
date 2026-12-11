import React from 'react';

import { OUTLINE, TEXT } from '../layout-tokens';
import { Section } from '../section/Section';
import { cx } from '../types';

export type TeamMember = {
  name: string;
  role: string;
  image: string;
};

export interface TeamGridProps {
  title?: React.ReactNode;
  items: Array<TeamMember>;
}

/** Grade de pessoas com foto, nome e função. */
export const TeamGrid = ({ title = 'nosso time', items }: TeamGridProps) => (
  <Section>
    <div className="space-y-12">
      <h2 className={TEXT.heading}>{title}</h2>
      <ul role="list" className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.name} className={cx(OUTLINE, 'px-6 py-8')}>
            <div className="space-y-6">
              <img className="mx-auto h-auto w-3xs rounded-box" src={item.image} alt={item.name} />
              <div className="text-center">
                <h3 className="text-lg font-medium">{item.name}</h3>
                <p className={cx('text-base', TEXT.muted)}>{item.role}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);
