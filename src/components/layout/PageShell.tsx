import React from 'react';

import { Classic } from '../menu/Classic';

type User = {
  name: string;
};

export interface PageShellProps {
  children: React.ReactNode;
}

/**
 * Estrutura comum das páginas: navbar `Classic` com login simulado + conteúdo.
 */
export const PageShell = ({ children }: PageShellProps) => {
  const [user, setUser] = React.useState<User>();

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <Classic
        user={user}
        onLogin={() => setUser({ name: 'Jane Doe' })}
        onLogout={() => setUser(undefined)}
        onCreateAccount={() => setUser({ name: 'Jane Doe' })}
      />
      <main>{children}</main>
    </div>
  );
};
