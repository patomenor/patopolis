import React from 'react';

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
}

/**
 * Estrutura comum das páginas: navbar `Classic` + conteúdo.
 */
export const PageShell = ({ children, links, auth = true }: PageShellProps) => {
  const [user, setUser] = React.useState<User>();

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <Classic
        links={links}
        auth={auth}
        user={user}
        onLogin={() => setUser({ name: 'Jane Doe' })}
        onLogout={() => setUser(undefined)}
        onCreateAccount={() => setUser({ name: 'Jane Doe' })}
      />
      <main>{children}</main>
    </div>
  );
};
