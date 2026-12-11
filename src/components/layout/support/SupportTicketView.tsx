import React from 'react';

import { ChatThread } from '../../chat/ChatThread';
import { PageShell } from '../../page/PageShell';
import { TicketHeader } from '../../ticket/TicketHeader';

const MESSAGES = [
  { author: 'Você', date: '2024-10-10 14:02', text: 'O deploy está retornando 404 na rota /admin.', own: true },
  { author: 'Suporte', date: '2024-10-10 15:30', text: 'Obrigado! Já estamos verificando.' },
];

export const SupportTicketView = () => (
  <PageShell>
    <div className="mx-auto max-w-screen-md space-y-6 px-4 py-12">
      <TicketHeader title="Chamado #1234" status="Em andamento" statusColor="warning" />
      <ChatThread messages={MESSAGES} />
    </div>
  </PageShell>
);
