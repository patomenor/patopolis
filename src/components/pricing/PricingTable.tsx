import React from 'react';
import { RiCheckboxCircleFill } from 'react-icons/ri';

import { ACTION, TEXT } from '../layout-tokens';
import { Section } from '../section/Section';
import { cx } from '../types';

export type PricingPlan = {
  name: string;
  price: string;
  periodicity?: string;
  description?: string;
  features: Array<string>;
  /** Destaca o plano com fundo suave. */
  isFlagged?: boolean;
  action?: { label: string; href: string };
};

export interface PricingTableProps {
  items: Array<PricingPlan>;
}

/** Tabela de planos em três colunas. */
export const PricingTable = ({ items }: PricingTableProps) => (
  <Section>
    <div className="-mt-8 grid gap-8 lg:mt-0 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.name} className={cx('relative flex flex-col gap-8 rounded-box p-8', item.isFlagged && 'bg-base-200')}>
          <div className="flex-1">
            <h2 className={TEXT.title}>{item.name}</h2>
            <p className="mt-4 flex items-baseline">
              <span className="text-4xl font-medium tracking-tight">{item.price}</span>
              {item.periodicity && <span className={cx('ml-1 text-sm font-medium', TEXT.muted)}>{item.periodicity}</span>}
            </p>
            {item.description && <p className={cx('mt-6', TEXT.muted)}>{item.description}</p>}
            <ul role="list" className="mt-6 space-y-6">
              {item.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <RiCheckboxCircleFill className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <a href={item.action?.href ?? '#'} className={cx(ACTION, 'w-full')}>
            {item.action?.label ?? 'Assinar'}
          </a>
        </div>
      ))}
    </div>
  </Section>
);
