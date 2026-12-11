import React from 'react';

import { cx } from '../types';
import { LinkSectionItem, type LinkSection } from './linkSections';

const COLUMNS = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
} as const;

export interface CardLinkColumnsProps {
  /** Seções de links; cada uma vira uma coluna (item principal em negrito, links abaixo). */
  sections: Array<LinkSection>;
  /** Quantidade de colunas em telas maiores. Padrão: 3. No celular fica sempre 1 coluna. */
  columns?: keyof typeof COLUMNS;
  /** Título opcional acima das colunas. */
  title?: string;
  /** Ofusca e-mails no texto exibido (igual ao `CardProfile`). */
  maskEmail?: boolean;
  /** Exibe dentro de um `card` com sombra. Sem a flag, só as colunas. */
  card?: boolean;
}

/**
 * Colunas de links com a mesma formatação das seções do `CardProfile`.
 */
export const CardLinkColumns = ({
  sections,
  columns = 3,
  title,
  maskEmail = true,
  card = true,
}: CardLinkColumnsProps) => {
  const content = (
    <>
      {title && <h2 className="mb-4 text-lg font-medium">{title}</h2>}
      <dl className={cx('grid grid-cols-1 gap-6', COLUMNS[columns])}>
        {sections.map((item) => (
          <LinkSectionItem key={item.section} item={item} maskEmail={maskEmail} />
        ))}
      </dl>
    </>
  );

  if (!card) return <div>{content}</div>;

  return (
    <div className="card bg-base-100 shadow">
      <div className="card-body">{content}</div>
    </div>
  );
};
