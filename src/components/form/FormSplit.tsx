import React from 'react';

import { ACTION, TEXT } from '../layout-tokens';
import { Section } from '../section/Section';
import { cx } from '../types';

export type FormField = {
  name: string;
  /** Rótulo acessível (fica oculto, o placeholder é o texto visível). */
  label: string;
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  rows?: number;
  /** Opções do `select`. */
  options?: Array<{ value: string; label: string }>;
};

export interface FormSplitProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Observação em itálico abaixo do subtítulo. */
  note?: React.ReactNode;
  action: string;
  method?: 'POST' | 'GET';
  fields: Array<FormField>;
  submitLabel?: string;
  /** Fundo dos campos: igual à página (`base`) ou suave (`muted`). */
  fieldTone?: 'base' | 'muted';
}

const FIELD = 'w-full px-4 py-4 h-auto text-base placeholder:text-base-content/60';

/** Formulário com texto à esquerda e campos à direita (contato, suporte). */
export const FormSplit = ({
  title,
  subtitle,
  note,
  action,
  method = 'POST',
  fields,
  submitLabel = 'enviar',
  fieldTone = 'base',
}: FormSplitProps) => {
  const tone = fieldTone === 'muted' ? 'bg-base-200' : 'bg-base-100';
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
        <div className="flex flex-col gap-4 sm:gap-6">
          <h2 className={TEXT.heading}>{title}</h2>
          {subtitle && <p className={cx('max-w-lg', TEXT.lead)}>{subtitle}</p>}
          {note && <p className={cx('max-w-lg italic', TEXT.lead)}>{note}</p>}
        </div>
        <form action={action} method={method} className="mt-3 flex flex-col gap-y-6">
          {fields.map((field) => {
            const id = `field-${field.name}`;
            const common = { id, name: field.name, required: field.required, autoComplete: field.autoComplete };
            return (
              <div key={field.name}>
                <label htmlFor={id} className="sr-only">
                  {field.label}
                </label>
                {field.type === 'textarea' ? (
                  <textarea {...common} rows={field.rows ?? 3} placeholder={field.placeholder} className={cx('textarea', FIELD, tone)} />
                ) : field.type === 'select' ? (
                  <select {...common} className={cx('select', FIELD, tone)} defaultValue="">
                    <option value="" disabled>
                      {field.placeholder ?? '--'}
                    </option>
                    {field.options?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input {...common} type={field.type ?? 'text'} placeholder={field.placeholder} className={cx('input', FIELD, tone)} />
                )}
              </div>
            );
          })}
          <button type="submit" className={cx(ACTION, 'w-full')}>
            {submitLabel}
          </button>
        </form>
      </div>
    </Section>
  );
};
