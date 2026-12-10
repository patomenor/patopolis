import React from 'react';

import { Footer, type FooterProps } from '../footer/Footer';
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
  /** Props do rodapé. */
  footer?: FooterProps;
}

/**
 * Estrutura comum das páginas: navbar `Classic` + conteúdo + `Footer`.
 */
export const PageShell = ({ children, links, auth = true, footer }: PageShellProps) => {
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
      <Footer {...footer} />
    </div>
  );
};
