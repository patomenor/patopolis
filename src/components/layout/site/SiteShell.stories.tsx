import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { BannerBox } from '../../banner/BannerBox';
import { BannerPhoto } from '../../banner/BannerPhoto';
import { CardGrid } from '../../card/CardGrid';
import { StatusIndicator } from '../../status/StatusBadge';
import { SiteShell } from './SiteShell';

const description = 'padronização e automação da infraestrutura, reduzindo improviso.';

/** Página inicial do site da pato menor montada com os componentes do Patopolis. */
const SiteHome = () => (
  <SiteShell
    header={{
      brand: 'pato menor',
      items: [
        { label: 'sobre', href: '#' },
        { label: 'serviços', children: [{ label: 'devops', href: '#' }, { label: 'redes', href: '#' }] },
        { label: 'contato', href: '#' },
      ],
      action: { label: 'suporte', href: '#' },
    }}
    footerAside={<StatusIndicator level="operational" label="todos os sistemas operacionais" />}
    footerColumns={[
      { title: 'institucional', links: [{ label: 'sobre', href: '#' }, { label: 'contato', href: '#' }] },
      { title: 'serviços', links: [{ label: 'devops', href: '#' }, { label: 'redes', href: '#' }] },
      { title: 'termos', links: [{ label: 'privacidade', href: '#' }] },
    ]}
    footerSocials={[{ icon: 'github', href: '#', label: 'GitHub' }]}
  >
    <BannerPhoto
      title="tecnologia sem complicação"
      subtitle="infraestrutura, redes e software para pequenas empresas"
      photo={{ url: 'https://placehold.co/1280x640', credit: 'foto: fulano' }}
    />
    <CardGrid
      title="serviços"
      items={[
        { name: 'devops', description, url: '#' },
        { name: 'redes', description, url: '#' },
        { name: 'APIs', description, url: '#' },
      ]}
    />
    <BannerBox title="vamos conversar?" subtitle="conte sobre seu projeto" action={{ label: 'entre em contato', href: '#' }} />
  </SiteShell>
);

const meta = {
  title: 'Layouts/Site',
  component: SiteHome,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SiteHome>;

export default meta;
export const Home: StoryObj<typeof meta> = {};
