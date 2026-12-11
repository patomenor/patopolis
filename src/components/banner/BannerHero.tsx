import React from 'react';

import { cx } from '../types';
import { BannerActions, BannerEyebrow, TONES, type BannerAction, type BannerTone } from './shared';

export interface BannerHeroProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: Array<BannerAction>;
  /** Etiqueta curta do anúncio (ex.: "Novo"). */
  badge?: string;
  /** Texto do anúncio acima do título. */
  announcement?: string;
  tone?: BannerTone;
  /** Alinhamento do conteúdo. */
  align?: 'center' | 'start';
}

/**
 * Banner principal de página, baseado no `hero` do daisyUI.
 */
export const BannerHero = ({
  title,
  description,
  actions,
  badge,
  announcement,
  tone = 'base',
  align = 'center',
}: BannerHeroProps) => (
  <section className={cx('hero py-16 lg:py-24', TONES[tone])}>
    <div className={cx('hero-content w-full max-w-screen-lg', align === 'center' ? 'text-center' : 'justify-start text-left')}>
      <div className="max-w-3xl">
        <BannerEyebrow badge={badge} text={announcement} />
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">{title}</h1>
        {description && <p className="mt-6 text-lg opacity-80">{description}</p>}
        <BannerActions actions={actions} tone={tone} className={cx('mt-8', align === 'center' && 'justify-center')} />
      </div>
    </div>
  </section>
);
