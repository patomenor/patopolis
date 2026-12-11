import React from 'react';

import { cx } from '../types';
import { BannerActions, BannerEyebrow, TONES, type BannerAction, type BannerTone } from './shared';

export interface BannerSplitProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: Array<BannerAction>;
  /** URL da imagem. */
  img: string;
  imgAlt?: string;
  /** Lado da imagem em telas grandes. */
  imgPosition?: 'start' | 'end';
  badge?: string;
  announcement?: string;
  tone?: BannerTone;
}

/**
 * Banner com texto e imagem lado a lado, baseado no `hero` do daisyUI.
 */
export const BannerSplit = ({
  title,
  description,
  actions,
  img,
  imgAlt = '',
  imgPosition = 'end',
  badge,
  announcement,
  tone = 'neutral',
}: BannerSplitProps) => (
  <section className={cx('hero py-16 sm:py-20', TONES[tone])}>
    <div
      className={cx(
        'hero-content w-full max-w-screen-xl flex-col gap-12',
        imgPosition === 'end' ? 'lg:flex-row' : 'lg:flex-row-reverse',
      )}
    >
      <div className="max-w-xl text-center lg:text-left">
        <BannerEyebrow badge={badge} text={announcement} />
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
        {description && <p className="mt-6 text-lg opacity-80">{description}</p>}
        <BannerActions actions={actions} tone={tone} className="mt-8 justify-center lg:justify-start" />
      </div>
      <img src={img} alt={imgAlt} className="w-full max-w-xl rounded-box shadow-2xl" />
    </div>
  </section>
);
