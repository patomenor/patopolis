import React from 'react';

import { TEXT } from '../layout-tokens';
import { Html, type RichText } from '../section/Html';
import { Section } from '../section/Section';

export type AccordionItem = {
  /** Pergunta ou título (aceita HTML). */
  name: RichText;
  /** Resposta (aceita HTML). */
  description: RichText;
  /** Etiqueta opcional ao lado do título. */
  type?: string;
};

export interface AccordionListProps {
  title: React.ReactNode;
  items: Array<AccordionItem>;
  /** Nome do grupo: só um item aberto por vez. */
  group?: string;
}

/**
 * Lista sanfonada (perguntas frequentes) com título à esquerda.
 * Usa `<details>` + `collapse` do daisyUI: funciona sem JavaScript.
 */
export const AccordionList = ({ title, items, group = 'accordion' }: AccordionListProps) => (
  <Section>
    <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
      <h2 className={TEXT.heading}>{title}</h2>
      <div className="-mt-3 lg:col-span-2">
        {items.map((item, index) => (
          <details
            key={index}
            name={group}
            className="collapse collapse-arrow rounded-box border-b border-base-300 open:border-transparent open:bg-base-200"
          >
            <summary className="collapse-title px-4 py-6 text-lg font-medium">
              <Html value={item.name} />
              {item.type && <span className="badge badge-soft badge-accent ml-2 align-middle">{item.type}</span>}
            </summary>
            <div className="collapse-content px-4 pr-6">
              <Html value={item.description} as="p" className="text-base text-base-content/70" />
            </div>
          </details>
        ))}
      </div>
    </div>
  </Section>
);
