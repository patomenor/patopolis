import React from 'react';

/** Seção de links: título em negrito e lista de links abaixo. */
export type LinkSection = {
  section: string;
  /** Valores exibidos como links. E-mails viram `mailto:` e endereços sem protocolo ganham `https://`. */
  items: Array<string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const toHref = (value: string) => {
  if (EMAIL_RE.test(value)) return `mailto:${value}`;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return value;
  return `https://${value}`;
};

export const toLabel = (value: string, maskEmail: boolean) =>
  maskEmail && EMAIL_RE.test(value) ? value.replace('@', ' [at] ').replace(/\./g, ' [dot] ') : value;

/** Renderiza uma seção (`dt` em negrito + `dd` com a lista de links). Use dentro de um `<dl>`. */
export const LinkSectionItem = ({
  item,
  maskEmail,
  className,
}: {
  item: LinkSection;
  maskEmail: boolean;
  className?: string;
}) => (
  <div className={className}>
    <dt className="text-sm font-medium">{item.section}</dt>
    <dd className="text-sm">
      <ul>
        {item.items.map((value) => (
          <li key={value}>
            <a href={toHref(value)} className="link link-primary link-hover">
              {toLabel(value, maskEmail)}
            </a>
          </li>
        ))}
      </ul>
    </dd>
  </div>
);
