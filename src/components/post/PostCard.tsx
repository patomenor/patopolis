import React from 'react';

import { Tag } from '../marker/Tag';

export type Post = {
  title: string;
  href: string;
  /** Data exibida acima do título (texto livre, ex.: "2022-04-04"). */
  date?: string;
  /** Resumo opcional abaixo do título. */
  excerpt?: string;
  tags?: Array<string>;
};

export type PostCardProps = Post;

/**
 * Card de post para listagens: data, título com link, resumo e tags.
 */
export const PostCard = ({ title, href, date, excerpt, tags }: PostCardProps) => (
  <article className="card bg-base-200">
    <div className="card-body">
      {date && <p className="text-sm opacity-60">{date}</p>}
      <h2 className="card-title">
        <a href={href} className="link link-hover">
          {title}
        </a>
      </h2>
      {excerpt && <p className="opacity-80">{excerpt}</p>}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag} text={tag} />
          ))}
        </div>
      )}
    </div>
  </article>
);
