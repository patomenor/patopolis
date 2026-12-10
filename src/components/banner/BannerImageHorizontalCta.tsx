import React from 'react';

export interface BannerImageHorizontalCtaProps {
  title?: React.ReactNode;
  description?: string;
  img?: string;
  primaryText?: string;
  primaryLink?: string;
  secondaryText?: string;
  secondaryLink?: string;
}

/**
 * Banner horizontal com imagem, baseado no `hero` do daisyUI.
 */
export const BannerImageHorizontalCta = ({
  title = 'Boost your productivity. Start using our app today.',
  description = 'Ac euismod vel sit maecenas id pellentesque eu sed consectetur. Malesuada adipiscing sagittis vel nulla.',
  img = 'https://placehold.co/912x540',
  primaryText = 'Get started',
  primaryLink = '#',
  secondaryText = 'Learn more',
  secondaryLink = '#',
}: BannerImageHorizontalCtaProps) => (
  <section className="hero bg-neutral text-neutral-content py-16">
    <div className="hero-content max-w-screen-xl flex-col gap-12 lg:flex-row">
      <div className="max-w-md text-center lg:text-left">
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
        <p className="py-6 text-lg opacity-80">{description}</p>
        <div className="flex items-center justify-center gap-4 lg:justify-start">
          <a href={primaryLink} className="btn">
            {primaryText}
          </a>
          <a href={secondaryLink} className="btn btn-ghost">
            {secondaryText} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <img alt="" src={img} className="w-full max-w-xl rounded-box shadow-2xl" />
    </div>
  </section>
);
