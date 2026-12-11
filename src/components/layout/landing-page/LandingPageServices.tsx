import React from 'react';

import { BannerCta } from '../../banner/BannerCta';
import { BannerSplit } from '../../banner/BannerSplit';
import { FeatureGrid } from '../../feature/FeatureGrid';
import { FooterColumns } from '../../footer/FooterColumns';
import { PageShell } from '../../page/PageShell';

const description =
  'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error cumque tempore est ab possimus quisquam reiciendis.';

const footer = (
  <FooterColumns
    slogan="Da ideia ao deploy, com qualidade."
    columns={[
      { title: 'Serviços', links: [{ label: 'Consultoria', href: '#' }, { label: 'Desenvolvimento', href: '#' }, { label: 'Infraestrutura', href: '#' }] },
      { title: 'Empresa', links: [{ label: 'Sobre', href: '#' }, { label: 'Blog', href: '#' }, { label: 'Contato', href: '#contato' }] },
      { title: 'Legal', links: [{ label: 'Termos de uso', href: '#' }, { label: 'Privacidade', href: '#' }] },
    ]}
    socials={[
      { icon: 'github', href: 'https://github.com/username', label: 'GitHub' },
      { icon: 'linkedin', href: 'https://linkedin.com/in/username', label: 'LinkedIn' },
    ]}
  />
);

export const LandingPageServices = () => (
  <PageShell footer={footer}>
    <BannerSplit
      title="Soluções para o seu projeto"
      description="Da ideia ao deploy, com foco em qualidade e prazos."
      img="https://placehold.co/912x540"
      actions={[
        { label: 'Fale conosco', href: '#contato' },
        { label: 'Ver serviços', href: '#servicos' },
      ]}
    />
    <FeatureGrid
      title="Serviços"
      description="O que podemos fazer pelo seu projeto."
      items={[
        { title: 'Consultoria', description },
        { title: 'Desenvolvimento', description },
        { title: 'Infraestrutura', description },
      ]}
    />
    <BannerCta
      title="Vamos conversar?"
      description="Conte sobre seu projeto e receba uma proposta."
      actions={[{ label: 'Entrar em contato', href: '#contato' }]}
    />
  </PageShell>
);
