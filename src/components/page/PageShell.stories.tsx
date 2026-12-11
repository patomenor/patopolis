import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { FooterColumns } from '../footer/FooterColumns';
import { PageShell } from './PageShell';

const meta = {
  title: 'Components/Page/PageShell',
  component: PageShell,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    children: <div className="mx-auto max-w-screen-md px-4 py-16">Conteúdo da página</div>,
  },
} satisfies Meta<typeof PageShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLinks: Story = {
  args: {
    auth: false,
    links: [
      { label: 'Posts', href: '#' },
      { label: 'Sobre', href: '#sobre' },
    ],
  },
};

export const NoMenu: Story = {
  args: { menu: false },
};

export const WithFooterColumns: Story = {
  args: {
    footer: (
      <FooterColumns
        slogan="Componentes simples para interfaces consistentes."
        columns={[
          { title: 'Produto', links: [{ label: 'Componentes', href: '#' }] },
          { title: 'Empresa', links: [{ label: 'Sobre', href: '#' }] },
          { title: 'Legal', links: [{ label: 'Privacidade', href: '#' }] },
        ]}
      />
    ),
  },
};
