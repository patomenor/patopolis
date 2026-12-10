import React from 'react';

import { BannerSimpleVerticalCta } from '../../banner/BannerSimpleVerticalCta';
import { Tag } from '../../marker/Tag';
import { PageShell } from '../PageShell';

const POSTS = [
  { date: '2022-04-04', title: '7 rules of effective marketing', tags: ['marketing', 'growth'] },
  { date: '2022-03-12', title: 'Building a UI kit with daisyUI', tags: ['frontend', 'tailwind'] },
  { date: '2022-02-01', title: 'Deploying Storybook to Cloudflare Workers', tags: ['cloudflare', 'devops'] },
];

export const BlogHome = () => (
  <PageShell>
    <BannerSimpleVerticalCta title="Blog" description="Notas sobre desenvolvimento, design e infraestrutura." />
    <div className="mx-auto max-w-screen-md space-y-4 px-4 pb-16">
      {POSTS.map((post) => (
        <article key={post.title} className="card bg-base-200">
          <div className="card-body">
            <p className="text-sm opacity-60">{post.date}</p>
            <h2 className="card-title">
              <a href="#" className="link link-hover">{post.title}</a>
            </h2>
            <div className="flex gap-2">
              {post.tags.map((tag) => <Tag key={tag} text={tag} />)}
            </div>
          </div>
        </article>
      ))}
    </div>
  </PageShell>
);
