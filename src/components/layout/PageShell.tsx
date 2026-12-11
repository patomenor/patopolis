import React from 'react';

import { Footer } from '../footer/Footer';
import { Classic, type MenuLink } from '../menu/Classic';

type User = {
  name: string;
};

export interface PageShellProps {
  children: React.ReactNode;
  /** Links do menu. */
  links?: Array<MenuLink>;
  /** Exibe login simulado no menu. */
  auth?: boolean;
  /** Rodapé da página. Padrão: `Footer` minimalista. */
  footer?: React.ReactNode;
}

/**
 * Estrutura comum das páginas: navbar `Classic` + conteúdo + `Footer`.
 */
export const PageShell = ({ children, links, auth = true, footer = <Footer /> }: PageShellProps) => {
  const [user, setUser] = React.useState<User>();

  return (
    <div className="flex min-h-screen flex-col bg-base-100 text-base-content">
      <Classic
        links={links}
        auth={auth}
        user={user}
        onLogin={() => setUser({ name: 'Jane Doe' })}
        onLogout={() => setUser(undefined)}
        onCreateAccount={() => setUser({ name: 'Jane Doe' })}
      />
      <main className="flex-1">{children}</main>
      {footer}
    </div>
  );
};
