import React from 'react';

import { Button } from '../form/Button';

type User = {
  name: string;
};

export type MenuLink = {
  label: string;
  href: string;
};

export interface ClassicProps {
  /** Nome exibido à esquerda. */
  brand?: string;
  /** Links de navegação. */
  links?: Array<MenuLink>;
  /** Exibe a área de login (Log in / Sign up / Log out). */
  auth?: boolean;
  user?: User;
  onLogin?: () => void;
  onLogout?: () => void;
  onCreateAccount?: () => void;
}

/**
 * Barra de navegação baseada no `navbar` do daisyUI.
 */
export const Classic = ({
  brand = 'Patopolis',
  links,
  auth = true,
  user,
  onLogin,
  onLogout,
  onCreateAccount,
}: ClassicProps) => (
  <header className="navbar bg-base-100 border-b border-base-300 px-4">
    <div className="flex-1">
      <a href="/" className="text-xl font-semibold">
        {brand}
      </a>
    </div>
    {links && links.length > 0 && (
      <ul className="menu menu-horizontal px-1">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    )}
    {auth && (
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
    )}
  </header>
);
