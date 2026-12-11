import React from 'react';

import { BannerHero } from '../../banner/BannerHero';
import { CardLinkColumns } from '../../card/CardLinkColumns';
import { PostList } from '../../post/PostList';
import { BlogShell } from './BlogShell';

const POSTS = [
  { date: '2022-04-04', title: '7 rules of effective marketing', href: '#', tags: ['marketing', 'growth'] },
  { date: '2022-03-12', title: 'Building a UI kit with daisyUI', href: '#', tags: ['frontend', 'tailwind'] },
  { date: '2022-02-01', title: 'Deploying Storybook to Cloudflare Workers', href: '#', tags: ['cloudflare', 'devops'] },
];

const LINKS = [
  { section: 'email', items: ['awesome@example.com'] },
  { section: 'git', items: ['github.com/username', 'codeberg.org/username'] },
  { section: 'mastodon', items: ['mastodon.social/@username'] },
];

export const BlogHome = () => (
  <BlogShell>
    <BannerHero title="Blog" description="Notas sobre desenvolvimento, design e infraestrutura." />
    <div className="mx-auto max-w-screen-md space-y-8 px-4 pb-16">
      <CardLinkColumns sections={LINKS} card={false} />
      <PostList posts={POSTS} />
    </div>
  </BlogShell>
);
