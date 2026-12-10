import React from 'react';

import { BannerActions, BannerEyebrow, type BannerAction } from './shared';

export interface BannerBackgroundProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: Array<BannerAction>;
  /** URL da imagem de fundo. */
  img: string;
  badge?: string;
  announcement?: string;
}

/**
 * Banner com imagem de fundo e sobreposição escura, baseado em `hero` e `hero-overlay` do daisyUI.
 */
export const BannerBackground = ({ title, description, actions, img, badge, announcement }: BannerBackgroundProps) => (
  <section className="hero min-h-[28rem]" style={{ backgroundImage: `url(${img})` }}>
    <div className="hero-overlay bg-neutral/70" />
    <div className="hero-content max-w-screen-lg py-16 text-center text-neutral-content">
      <div className="max-w-3xl">
        <BannerEyebrow badge={badge} text={announcement} />
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">{title}</h1>
        {description && <p className="mt-6 text-lg opacity-80">{description}</p>}
        <BannerActions actions={actions} tone="neutral" className="mt-8 justify-center" />
      </div>
    </div>
  </section>
);
