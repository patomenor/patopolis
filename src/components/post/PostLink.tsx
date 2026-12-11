import React from 'react';

export interface PostLinkProps {
  title: string;
  href: string;
  /** Resumo abaixo do título. */
  summary?: string;
  tags?: Array<string>;
  /** Quantas tags mostrar antes do "…". */
  maxTags?: number;
}

/** Item de lista compacto: título com tags e resumo, todo clicável. */
export const PostLink = ({ title, href, summary, tags = [], maxTags = 3 }: PostLinkProps) => (
  <a href={href} className="group flex flex-nowrap py-2 text-base-content/70 transition-colors hover:text-base-content">
    <div className="flex flex-1 flex-col truncate">
      <div className="font-medium text-base-content">
        {title}
        {tags.slice(0, maxTags).map((tag) => (
          <span key={tag} className="badge badge-sm badge-soft ml-2 align-middle">
            {tag}
          </span>
        ))}
        {tags.length > maxTags && <span className="badge badge-sm badge-soft ml-2 align-middle">…</span>}
      </div>
      {summary && <div className="text-sm">{summary}</div>}
    </div>
  </a>
);
