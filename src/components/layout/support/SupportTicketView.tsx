import React from 'react';

import { Marker } from '../../marker/Marker';
import { PageShell } from '../PageShell';

const MESSAGES = [
  { author: 'Você', date: '2024-10-10 14:02', text: 'O deploy está retornando 404 na rota /admin.' },
  { author: 'Suporte', date: '2024-10-10 15:30', text: 'Obrigado! Já estamos verificando.' },
];

export const SupportTicketView = () => (
  <PageShell>
    <div className="mx-auto max-w-screen-md space-y-6 px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">Chamado #1234</h1>
        <Marker text="Em andamento" color="warning" />
      </div>
      {MESSAGES.map((message) => (
        <div key={message.date} className={message.author === 'Você' ? 'chat chat-end' : 'chat chat-start'}>
          <div className="chat-header">
            {message.author} <time className="text-xs opacity-50">{message.date}</time>
          </div>
          <div className="chat-bubble">{message.text}</div>
        </div>
      ))}
    </div>
  </PageShell>
);
