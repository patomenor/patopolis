import React from 'react';

import { cx } from '../types';
import { BannerActions, TONES, type BannerAction, type BannerTone } from './shared';

export interface BannerCtaProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: Array<BannerAction>;
  tone?: BannerTone;
}

/**
 * Chamada compacta em caixa (para fim de página ou entre seções).
 */
export const BannerCta = ({ title, description, actions, tone = 'primary' }: BannerCtaProps) => (
  <section className="px-4 py-12">
    <div
      className={cx(
        'mx-auto flex max-w-screen-lg flex-col items-center gap-6 rounded-box p-8 text-center md:flex-row md:p-12 md:text-left',
        TONES[tone],
      )}
    >
      <div className="flex-1">
        <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 opacity-80">{description}</p>}
      </div>
      <BannerActions actions={actions} tone={tone} className="justify-center" />
    </div>
  </section>
);
