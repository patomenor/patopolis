import React from 'react';

export interface PostHeaderProps {
  title: string;
  date?: string;
  subtitle?: string;
}

/**
 * Cabeçalho de post centralizado: data, título e subtítulo.
 */
export const PostHeader = ({ title, date, subtitle }: PostHeaderProps) => (
  <header className="text-center">
    {date && <p className="opacity-60">{date}</p>}
    <h1 className="text-3xl font-bold sm:text-5xl">{title}</h1>
    {subtitle && <p className="mt-4 text-lg opacity-80">{subtitle}</p>}
  </header>
);
