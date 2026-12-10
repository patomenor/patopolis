import React from 'react';

import { BannerCta } from '../../banner/BannerCta';
import { BannerSplit } from '../../banner/BannerSplit';
import { FeatureGrid } from '../../feature/FeatureGrid';
import { PageShell } from '../PageShell';

const description =
  'Lorem ipsum dolor sit amet consectetur adipisicing elit. Error cumque tempore est ab possimus quisquam reiciendis.';

export const LandingPageServices = () => (
  <PageShell>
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
