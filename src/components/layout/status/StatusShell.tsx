import React from 'react';

import { Icon } from '../../icon/Icon';
import { Container } from '../../section/Section';
import { ThemeToggle } from '../../theme/ThemeToggle';

export interface StatusShellProps {
  children: React.ReactNode;
  /** Nome exibido no topo. */
  brand: string;
  brandHref?: string;
  /** Texto à direita do topo. */
  tagline?: React.ReactNode;
  /** Nota no rodapé (fuso horário, origem dos dados). */
  note?: React.ReactNode;
}

/** Estrutura da página de status: topo enxuto, coluna central e nota de rodapé. */
export const StatusShell = ({ children, brand, brandHref = '/', tagline = 'Status do sistema', note }: StatusShellProps) => (
  <div className="flex min-h-screen flex-col bg-base-100 text-base-content">
    <header className="border-b border-base-300">
      <Container size="md" className="flex items-center justify-between gap-4 py-4">
        <a href={brandHref} className="flex items-center gap-3">
          <Icon name="duck" className="h-8 w-auto -scale-x-100" />
          <span className="text-xl font-semibold">{brand}</span>
        </a>
        <div className="flex items-center gap-2">
          {tagline && <span className="hidden text-sm text-base-content/70 sm:inline">{tagline}</span>}
          <ThemeToggle />
        </div>
      </Container>
    </header>
    <main className="flex-1 py-16 sm:py-20">
      <Container size="md" className="space-y-8">
        {children}
      </Container>
    </main>
    {note && (
      <footer className="pb-10">
        <Container size="md" className="text-xs text-base-content/60">
          {note}
        </Container>
      </footer>
    )}
  </div>
);
