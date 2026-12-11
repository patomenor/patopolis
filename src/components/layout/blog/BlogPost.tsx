import React from 'react';

import { Icon } from '../../icon/Icon';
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
      <a href={backHref} className="btn btn-ghost btn-sm -ml-3 gap-2">
        <Icon name="arrow-left" size={12} />
        {backLabel}
      </a>
    </nav>
    <article>
      <header className="mx-auto max-w-screen-xl px-4 pt-10 text-center">
        <p className="opacity-60">2022-04-04</p>
        <h1 className="text-3xl font-bold sm:text-5xl">7 rules of effective marketing</h1>
        <p className="mt-4 text-lg opacity-80">You're doing marketing the wrong way.</p>
      </header>
      <div className="mx-auto mt-10 max-w-screen-md space-y-6 px-4 py-10 font-serif tracking-wide">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto enim maxime sit laudantium! Dolore atque,
          maxime iusto ut quas distinctio reiciendis animi voluptatibus soluta molestias, mollitia officiis laboriosam
          illum earum.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus similique reiciendis et recusandae
          provident repellendus rem doloremque eaque error assumenda?
        </p>
      </div>
    </article>
  </BlogShell>
);
