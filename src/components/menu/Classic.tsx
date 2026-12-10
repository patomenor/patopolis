import React from 'react';

import { Button } from '../form/Button';

type User = {
  name: string;
};

export interface ClassicProps {
  /** Nome exibido à esquerda. */
  brand?: string;
  user?: User;
  onLogin?: () => void;
  onLogout?: () => void;
  onCreateAccount?: () => void;
}

/**
 * Barra de navegação baseada no `navbar` do daisyUI.
 */
export const Classic = ({ brand = 'Patopolis', user, onLogin, onLogout, onCreateAccount }: ClassicProps) => (
  <header className="navbar bg-base-100 border-b border-base-300 px-4">
    <div className="flex-1">
      <a href="/" className="text-xl font-bold">
        {brand}
      </a>
    </div>
    <div className="flex items-center gap-2">
      {user ? (
        <>
          <span className="text-sm">
            Welcome, <b>{user.name}</b>!
          </span>
          <Button size="sm" variant="ghost" onClick={onLogout} label="Log out" />
        </>
      ) : (
        <>
          <Button size="sm" variant="ghost" onClick={onLogin} label="Log in" />
          <Button size="sm" color="primary" onClick={onCreateAccount} label="Sign up" />
        </>
      )}
    </div>
  </header>
);
