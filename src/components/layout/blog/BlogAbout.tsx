import React from 'react';

import { CardProfile } from '../../card/CardProfile';
import { BlogShell } from './BlogShell';

export const BlogAbout = () => (
  <BlogShell>
    <div className="flex justify-center px-4 py-16">
      <CardProfile
        img="https://placehold.co/200x200"
        imgRadius="full"
        bio="Desenvolvedor, escrevo sobre frontend, infraestrutura e o que mais aparecer."
        links={[
          { section: 'email', items: ['awesome@example.com'] },
          { section: 'git', items: ['github.com/username', 'codeberg.org/username'] },
        ]}
        footerLinks={[
          { url: '/feed', name: 'rss' },
          { url: '/sitemap.xml', name: 'sitemap' },
        ]}
      />
    </div>
  </BlogShell>
);
