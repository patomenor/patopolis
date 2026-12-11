import React from 'react';

import { AuthTicket } from '../../auth/AuthTicket';
import { PageShell } from '../../page/PageShell';

export const SupportTicketAuth = () => (
  <PageShell>
    <AuthTicket text="Consultar chamado" />
  </PageShell>
);
