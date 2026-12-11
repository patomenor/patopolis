import React from 'react';

import { cx } from '../types';
import { LinkSectionItem, type LinkSection } from './linkSections';

const RADIUS = {
  none: 'rounded-none',
  box: 'rounded-box',
  full: 'rounded-full',
} as const;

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
  links: Array<LinkSection>;
}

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
  const parsedLinks = links.map((item) => (
    <LinkSectionItem key={item.section} item={item} maskEmail={maskEmail} className="py-2" />
  ));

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
