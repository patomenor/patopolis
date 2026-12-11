import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { AccordionList } from '../accordion/AccordionList';
import { ContactCards, contactItems } from '../contact/ContactCards';
import { FormSplit } from '../form/FormSplit';
import { MediaSplit } from '../media/MediaSplit';
import { PricingTable } from '../pricing/PricingTable';
import { Testimonials } from '../testimonial/Testimonials';
import { ContentSplit } from './ContentSplit';

const text =
  'O nome vem da astronomia: constelações menores são discretas, pouco visíveis, mas cumprem seu papel no sistema.';

const meta = {
  title: 'Components/Content/Site',
  component: ContentSplit,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: { title: 'sobre nós', text, action: { label: 'leia mais', href: '#' } },
} satisfies Meta<typeof ContentSplit>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Split: Story = {};

export const Accordion: StoryObj<typeof AccordionList> = {
  render: (args) => <AccordionList {...args} />,
  args: {
    title: 'perguntas frequentes',
    items: [
      { name: 'vocês atendem fora de São José dos Campos?', description: text, type: 'remoto' },
      { name: 'como funciona o suporte?', description: text },
      { name: 'quanto custa?', description: text },
    ],
  },
};

export const Media: StoryObj<typeof MediaSplit> = {
  render: (args) => <MediaSplit {...args} />,
  args: {
    title: 'nossa missão',
    text: `<p>${text}</p><p>${text}</p>`,
    photo: { url: 'https://placehold.co/576x864', alt: '', credit: 'foto: fulano' },
  },
};

export const Contact: StoryObj<typeof ContactCards> = {
  render: (args) => <ContactCards {...args} />,
  args: { items: contactItems({ phone: '+55 (12) 90000-0000', email: 'oi@example.com', address: 'example.com' }) },
};

export const Form: StoryObj<typeof FormSplit> = {
  render: (args) => <FormSplit {...args} />,
  args: {
    title: 'vamos conversar?',
    subtitle: 'estamos abertos a falar sobre serviços, projetos ou ideias.',
    action: '#',
    fields: [
      { name: 'full-name', label: 'Nome', placeholder: 'nome', autoComplete: 'name' },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'email', autoComplete: 'email' },
      { name: 'message', label: 'Mensagem', type: 'textarea', placeholder: 'mensagem' },
    ],
  },
};

export const Pricing: StoryObj<typeof PricingTable> = {
  render: (args) => <PricingTable {...args} />,
  args: {
    items: [
      { name: 'básico', price: 'R$ 99', periodicity: '/mês', description: text, features: ['suporte por email', '1 servidor'] },
      { name: 'pro', price: 'R$ 199', periodicity: '/mês', description: text, features: ['suporte prioritário', '5 servidores'], isFlagged: true },
      { name: 'empresa', price: 'sob consulta', description: text, features: ['tudo do pro', 'SLA'] },
    ],
  },
};

export const Quotes: StoryObj<typeof Testimonials> = {
  render: (args) => <Testimonials {...args} />,
  args: {
    title: 'o que dizem',
    items: [
      { name: 'Fulano', description: 'cliente', message: text },
      { name: 'Ciclana', description: 'cliente', message: text },
      { name: 'Beltrano', description: 'cliente', message: text },
    ],
  },
};
