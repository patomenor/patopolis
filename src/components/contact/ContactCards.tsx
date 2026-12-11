import React from 'react';

import { Icon, type IconName } from '../icon/Icon';
import { SURFACE } from '../layout-tokens';
import { Section } from '../section/Section';
import { cx } from '../types';

export type ContactItem = {
  icon: IconName;
  /** Rótulo acessível (ex.: "Telefone"). */
  label: string;
  value: React.ReactNode;
  href?: string;
};

export interface ContactCardsProps {
  items: Array<ContactItem>;
}

/** Cartões de contato com ícone e valor (telefone, email, site). */
export const ContactCards = ({ items }: ContactCardsProps) => (
  <Section>
    <dl className="grid gap-6 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className={cx(SURFACE, 'px-6 py-8')}>
          <dt className="sr-only">{item.label}</dt>
          <dd className="flex h-full flex-col justify-between gap-12">
            <Icon name={item.icon} className="h-6 w-6 text-primary" />
            <p className="text-base font-medium">{item.href ? <a href={item.href}>{item.value}</a> : item.value}</p>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

/** Monta os cartões de telefone (WhatsApp), email e site a partir de textos simples. */
export const contactItems = ({ phone, email, address }: { phone?: string; email?: string; address?: string }) => {
  const items: Array<ContactItem> = [];
  if (phone) items.push({ icon: 'whatsapp', label: 'Telefone', value: phone, href: `https://wa.me/${phone.replace(/[ .+\-()]/g, '')}` });
  if (email) items.push({ icon: 'envelope', label: 'Email', value: email, href: `mailto:${email}` });
  if (address) items.push({ icon: 'globe', label: 'Site', value: address, href: `https://${address}` });
  return items;
};
