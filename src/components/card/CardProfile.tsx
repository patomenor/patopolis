import React from 'react';


type Radius = 'rounded-none' | 'rounded-sm' | 'rounded' | 'rounded-md' | 'rounded-lg' | 'rounded-full';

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
  imgRadius: Radius;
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
  imgRadius = 'rounded-none',
  bio,
  links,
  footerLinks,
}: CardProfileProps) => {

  const imgClassNames = ['inline-block', 'h-40', imgRadius].join(' ');
  const parsedLinks = links.map((item: Links) => {

    const sectionItems = item.items.map((value: string) => {
      return (
        <li key={value}>
          <a href={toHref(value)} className="text-sky-600">
            {toLabel(value, maskEmail)}
          </a>
        </li>
      )
    });

    return (
      <div key={item.section} className="px-4 py-2 sm:grid">
        <dt className="text-sm font-bold leading-6 text-gray-900">{item.section}</dt>
        <dd className="text-sm leading-6 text-gray-700 sm:mt-0">
          <ul className="list-none">
            {sectionItems}
          </ul>
        </dd>
      </div>
    )

  });

  const parsedfooterLinks = footerLinks.map((item: FooterLinks, index: number) => (
    <React.Fragment key={item.url}>
      {index > 0 && separator}
      <a href={item.url} className="underline text-gray-400">{item.name}</a>
    </React.Fragment>
  ));

  return (
    <div className="container mx-auto">
      <div className='columns-1 max-w-64'>
        <div className="px-4 sm:px-0">
          <div className="text-center">
            <img className={imgClassNames} src={img} alt="" />
          </div>
          <p className="mt-4 max-w-200 text-sm leading-6 text-gray-700">{bio}</p>
        </div>
        <div className="mt-2 border-t border-gray-100">
          <dl className="divide-y divide-gray-100">

            {parsedLinks}

            <div className="px-4 py-2 sm:gap-4 text-center text-gray-500">
              {parsedfooterLinks}
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};
