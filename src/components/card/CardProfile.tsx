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

interface CardProfileProps {
  /**
   * Is this the principal call to action on the page?
   */
  separator?: string;
  /**
   * What background color to use
   */
  maskEmail?: boolean;
  /**
   * Profile contents
   */
  img: string;
  /**
   * Profile contents
   */
  imgRadius: Radius;
  /**
   * Profile contents
   */
  bio: string;
  /**
   * Profile contents
   */
  footerLinks: Array<FooterLinks>;
  /**
   * Profile contents
   */
  links: Array<Links>;
}

/**
 * Primary UI component for user interaction
 */
export const CardProfile = ({
  separator = ' • ',
  maskEmail = true,
  img = 'https://placehold.co/200x92',
  imgRadius = 'rounded-none',
  bio,
  links,
  footerLinks,
  ...props
}: CardProfileProps) => {

  const imgClassNames = ['inline-block', 'h-40', imgRadius].join(' ');
  const parsedLinks = links.map((item: Links) => {

    const sectionItems = item.items.map((url: string) => {
      return (
        <li>
          <a href={url} className="text-sky-600">
            {url}
          </a>
        </li>
      )
    });

    return (
      <div className="px-4 py-2 sm:grid">
        <dt className="text-sm font-bold leading-6 text-gray-900">{item.section}</dt>
        <dd className="text-sm leading-6 text-gray-700 sm:mt-0">
          <ul className="list-none">
            {sectionItems}
          </ul>
        </dd>
      </div >
    )

  });

  const parsedfooterLinks = footerLinks.map((item: FooterLinks) => {
    return <a href={item.url} className="underline text-gray-400">{item.name}</a>
  }).reduce((prev, curr) => [prev, separator, curr]);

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
