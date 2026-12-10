import React from 'react';

import { cx } from '../types';

const RADIUS = {
  none: 'rounded-none',
  box: 'rounded-box',
  full: 'rounded-full',
} as const;

type Links = {
  section: string;
  items: Array<string>;
}

type FooterLinks = {
  url: string;
  name: string;
}

export interface CardProfileProps {
  /**
   * Separador entre os links do rodapé
   */
  separator?: string;
  /**
   * Ofusca e-mails (troca "@" por " [at] " e "." por " [dot] ") no texto exibido
   */
  maskEmail?: boolean;
  /**
   * URL da imagem de perfil
   */
  img: string;
  /**
   * Arredondamento da imagem
   */
  imgRadius?: keyof typeof RADIUS;
  /**
   * Texto de apresentação
   */
  bio: string;
  /**
   * Links do rodapé
   */
  footerLinks: Array<FooterLinks>;
  /**
   * Seções de links (e-mail, git, redes sociais...)
   */
  links: Array<Links>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const toHref = (value: string) => {
  if (EMAIL_RE.test(value)) return `mailto:${value}`;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return value;
  return `https://${value}`;
};

const toLabel = (value: string, maskEmail: boolean) =>
  maskEmail && EMAIL_RE.test(value)
    ? value.replace('@', ' [at] ').replace(/\./g, ' [dot] ')
    : value;

/**
 * Cartão de perfil com bio, seções de links e rodapé
 */
export const CardProfile = ({
  separator = ' • ',
  maskEmail = true,
  img = 'https://placehold.co/200x92',
  imgRadius = 'none',
  bio,
  links,
  footerLinks,
}: CardProfileProps) => {

  const imgClassNames = cx('inline-block h-40', RADIUS[imgRadius]);
  const parsedLinks = links.map((item: Links) => {

    const sectionItems = item.items.map((value: string) => (
      <li key={value}>
        <a href={toHref(value)} className="link link-primary link-hover">
          {toLabel(value, maskEmail)}
        </a>
      </li>
    ));

    return (
      <div key={item.section} className="py-2">
        <dt className="text-sm font-bold">{item.section}</dt>
        <dd className="text-sm">
          <ul>{sectionItems}</ul>
        </dd>
      </div>
    );
  });

  const parsedfooterLinks = footerLinks.map((item: FooterLinks, index: number) => (
    <React.Fragment key={item.url}>
      {index > 0 && separator}
      <a href={item.url} className="link">{item.name}</a>
    </React.Fragment>
  ));

  return (
    <div className="card w-72 bg-base-100 shadow">
      <figure className="px-4 pt-4">
        <img className={imgClassNames} src={img} alt="" />
      </figure>
      <div className="card-body p-4">
        <p className="text-sm">{bio}</p>
        <dl className="divide-y divide-base-300 border-t border-base-300">{parsedLinks}</dl>
        <div className="text-center text-sm text-base-content/60">{parsedfooterLinks}</div>
      </div>
    </div>
  );
};
