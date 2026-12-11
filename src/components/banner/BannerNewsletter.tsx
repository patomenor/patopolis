import React from 'react';
import { FaEnvelope } from 'react-icons/fa';

import { cx } from '../types';
import { BannerEyebrow, TONES, type BannerTone } from './shared';

export interface BannerNewsletterProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  placeholder?: string;
  buttonText?: string;
  /** Texto pequeno abaixo do formulário (ex.: aviso de privacidade). */
  note?: React.ReactNode;
  badge?: string;
  announcement?: string;
  tone?: BannerTone;
  onSubmit?: (email: string) => void;
}

/**
 * Banner de inscrição em newsletter, baseado em `hero`, `input` e `join` do daisyUI.
 */
export const BannerNewsletter = ({
  title,
  description,
  placeholder = 'seu@email.com',
  buttonText = 'Inscrever',
  note,
  badge,
  announcement,
  tone = 'gradient',
  onSubmit,
}: BannerNewsletterProps) => (
  <section className={cx('hero py-16 sm:py-20', TONES[tone])}>
    <div className="hero-content w-full max-w-screen-lg text-center">
      <div className="w-full max-w-3xl">
        <BannerEyebrow badge={badge} text={announcement} />
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
        {description && <p className="mt-6 text-lg opacity-80">{description}</p>}
        <form
          className="join mx-auto mt-8 flex w-full max-w-md"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit?.(String(new FormData(e.currentTarget).get('email') ?? ''));
          }}
        >
          <label className="input join-item w-full text-base-content">
            <FaEnvelope className="opacity-50" />
            <span className="sr-only">E-mail</span>
            <input name="email" type="email" placeholder={placeholder} required />
          </label>
          <button type="submit" className="btn btn-primary join-item">
            {buttonText}
          </button>
        </form>
        {note && <p className="mt-3 text-xs opacity-60">{note}</p>}
      </div>
    </div>
  </section>
);
