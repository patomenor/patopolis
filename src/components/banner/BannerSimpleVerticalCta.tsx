import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

export interface BannerSimpleVerticalCtaProps {
  title?: string;
  description?: string;
  primaryText?: string;
  primaryLink?: string;
  secondaryText?: string;
  secondaryLink?: string;
}

/**
 * Banner centralizado com duas chamadas, baseado no `hero` do daisyUI.
 */
export const BannerSimpleVerticalCta = ({
  title = 'We invest in the world’s potential',
  description = 'Here at Flowbite we focus on markets where technology, innovation, and capital can unlock long-term value and drive economic growth.',
  primaryText = 'Get started',
  primaryLink = '#',
  secondaryText = 'Learn more',
  secondaryLink = '#',
}: BannerSimpleVerticalCtaProps) => (
  <section className="hero bg-base-100 py-16">
    <div className="hero-content max-w-screen-lg text-center">
      <div>
        <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl">{title}</h1>
        <p className="py-6 text-lg opacity-70">{description}</p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <a href={primaryLink} className="btn btn-primary">
            {primaryText} <FaArrowRight />
          </a>
          <a href={secondaryLink} className="btn btn-outline">
            {secondaryText}
          </a>
        </div>
      </div>
    </div>
  </section>
);
