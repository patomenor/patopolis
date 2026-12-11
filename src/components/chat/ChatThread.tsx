import React from 'react';

export type ChatMessage = {
  author: string;
  text: React.ReactNode;
  /** Data/hora exibida ao lado do autor. */
  date?: string;
  /** Mensagem de quem está vendo (alinhada à direita). */
  own?: boolean;
};

export interface ChatThreadProps {
  messages: Array<ChatMessage>;
}

/**
 * Conversa em balões, baseada no `chat` do daisyUI.
 */
export const ChatThread = ({ messages }: ChatThreadProps) => (
  <div>
    {messages.map((message, index) => (
      <div key={index} className={message.own ? 'chat chat-end' : 'chat chat-start'}>
        <div className="chat-header">
          {message.author} {message.date && <time className="text-xs opacity-50">{message.date}</time>}
        </div>
        <div className={message.own ? 'chat-bubble chat-bubble-primary' : 'chat-bubble'}>{message.text}</div>
      </div>
    ))}
  </div>
);
