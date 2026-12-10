import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

import { Button } from '../form/Button';

export interface AuthTicketProps {
  /** Título do formulário. */
  text: string;
}

/**
 * Formulário de consulta de chamado baseado em `card` e `fieldset` do daisyUI.
 */
export const AuthTicket = ({ text }: AuthTicketProps) => (
  <div className="flex min-h-screen items-center justify-center bg-base-200 p-4">
    <div className="card w-full max-w-md bg-base-100 shadow">
      <form className="card-body" onSubmit={(e) => e.preventDefault()}>
        <h1 className="card-title justify-center text-2xl">{text}</h1>
        <fieldset className="fieldset">
          <label htmlFor="ticket-id" className="label">ID</label>
          <input id="ticket-id" type="text" className="input w-full" />
          <label htmlFor="ticket-number" className="label">Ticket number</label>
          <input id="ticket-number" type="text" className="input w-full" />
        </fieldset>
        <Button type="submit" color="primary" block className="mt-2">
          Find <FaArrowRight />
        </Button>
      </form>
    </div>
  </div>
);
