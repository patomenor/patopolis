import React from 'react';

/** Conteúdo vindo de configuração pode ter HTML simples (links, ênfase). */
export type RichText = string | React.ReactNode;

/** Renderiza texto que pode conter HTML (strings) ou nós React. */
export const Html = ({
  value,
  as: Tag = 'span',
  className,
}: {
  value: RichText;
  as?: 'span' | 'p' | 'div';
  className?: string;
}) =>
  typeof value === 'string' ? (
    <Tag className={className} dangerouslySetInnerHTML={{ __html: value }} />
  ) : (
    <Tag className={className}>{value}</Tag>
  );
