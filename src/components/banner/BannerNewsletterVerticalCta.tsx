import React from 'react';
import { FaEnvelope } from 'react-icons/fa';

export interface BannerNewsletterVerticalCtaProps {
  badge?: string;
  announcement?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  onSubmit?: (email: string) => void;
}

/**
 * Banner com inscrição de newsletter, baseado em `hero`, `badge` e `join` do daisyUI.
 */
export const BannerNewsletterVerticalCta = ({
  badge = 'New',
  announcement = "Jumbotron component was launched! See what's new",
  title = 'We invest in the world’s potential',
  description = 'Here at Flowbite we focus on markets where technology, innovation, and capital can unlock long-term value and drive economic growth.',
  buttonText = 'Sign up',
  onSubmit,
}: BannerNewsletterVerticalCtaProps) => (
  <section className="hero bg-gradient-to-b from-primary/10 to-base-100 py-16">
    <div className="hero-content max-w-screen-lg text-center">
      <div>
        <p className="mb-6 text-sm">
          <span className="badge badge-primary mr-2">{badge}</span>
          {announcement}
        </p>
        <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl">{title}</h1>
        <p className="py-6 text-lg opacity-70">{description}</p>
        <form
          className="join mx-auto w-full max-w-md"
          onSubmit={(e) => {
            e.preventDefault();
            const email = new FormData(e.currentTarget).get('email');
            onSubmit?.(String(email ?? ''));
          }}
        >
          <label className="input join-item w-full">
            <FaEnvelope className="opacity-50" />
            <span className="sr-only">Email sign-up</span>
            <input name="email" type="email" placeholder="Enter your email here..." required />
          </label>
          <button type="submit" className="btn btn-primary join-item">
            {buttonText}
          </button>
        </form>
      </div>
    </div>
  </section>
);
