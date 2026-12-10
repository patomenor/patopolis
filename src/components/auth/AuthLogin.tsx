import React from 'react';
import { FaArrowRight, FaGithub, FaGoogle } from 'react-icons/fa';

import { Button } from '../form/Button';
import { TypographDivider } from '../typograph/TypographDivider';

export interface AuthLoginProps {
  /** Título do formulário. */
  text: string;
  /** Exibe os botões de login social. */
  social?: boolean;
}

/**
 * Tela de login baseada em `card`, `fieldset` e `input` do daisyUI.
 */
export const AuthLogin = ({ text, social = true }: AuthLoginProps) => (
  <div className="flex min-h-screen items-center justify-center bg-base-200 p-4">
    <div className="card w-full max-w-md bg-base-100 shadow">
      <form className="card-body" onSubmit={(e) => e.preventDefault()}>
        <h1 className="card-title justify-center text-2xl">{text}</h1>
        <fieldset className="fieldset">
          <label htmlFor="email" className="label">E-mail</label>
          <input id="email" type="email" autoComplete="email" className="input w-full" />
          <label htmlFor="password" className="label">Password</label>
          <input id="password" type="password" autoComplete="current-password" className="input w-full" />
        </fieldset>
        <Button type="submit" color="primary" block className="mt-2">
          Login <FaArrowRight />
        </Button>

        {social && (
          <>
            <TypographDivider text="or" />
            <Button block variant="outline">
              <FaGoogle /> Google
            </Button>
            <Button block variant="outline">
              <FaGithub /> Github
            </Button>
          </>
        )}
      </form>
    </div>
  </div>
);
