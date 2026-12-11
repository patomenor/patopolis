import React from 'react';

import { BackLink } from '../../navigation/BackLink';
import { PostBody } from '../../post/PostBody';
import { PostHeader } from '../../post/PostHeader';
import { BlogShell } from './BlogShell';

export interface BlogPostProps {
  /** Texto do link de voltar. */
  backLabel?: string;
  /** Destino do link de voltar. Padrão: página inicial do blog. */
  backHref?: string;
}

export const BlogPost = ({ backLabel = 'Voltar ao blog', backHref = '/' }: BlogPostProps) => (
  <BlogShell>
    <nav className="mx-auto max-w-screen-md px-4 pt-6">
      <BackLink href={backHref} label={backLabel} />
    </nav>
    <article>
      <div className="mx-auto max-w-screen-xl px-4 pt-10">
        <PostHeader
          date="2022-04-04"
          title="7 rules of effective marketing"
          subtitle="You're doing marketing the wrong way."
        />
      </div>
      <div className="mx-auto mt-10 max-w-screen-md px-4 py-10">
        <PostBody>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto enim maxime sit laudantium! Dolore atque,
            maxime iusto ut quas distinctio reiciendis animi voluptatibus soluta molestias, mollitia officiis
            laboriosam illum earum.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus similique reiciendis et recusandae
            provident repellendus rem doloremque eaque error assumenda?
          </p>
        </PostBody>
      </div>
    </article>
  </BlogShell>
);
