import React from 'react';

import { cx } from '../types';
import { STATUS_LEVELS, type StatusLevel } from './levels';

export type UptimeDay = {
  level: StatusLevel;
  /** Dica ao passar o mouse (ex.: "3 de dezembro: sem incidentes"). */
  title?: string;
};

export interface UptimeBarProps {
  days: Array<UptimeDay>;
  /** Texto central (ex.: "99,98% de disponibilidade"). */
  summary?: React.ReactNode;
  /** Texto à esquerda. Padrão: "N dias atrás". */
  startLabel?: React.ReactNode;
  /** Texto à direita. Padrão: "Hoje". */
  endLabel?: React.ReactNode;
  /** Descrição acessível do gráfico. */
  ariaLabel?: string;
}

/** Barra de histórico diário de disponibilidade. */
export const UptimeBar = ({ days, summary, startLabel, endLabel = 'Hoje', ariaLabel }: UptimeBarProps) => (
  <div>
    <div className="flex h-8 gap-px" role="img" aria-label={ariaLabel ?? `Histórico de ${days.length} dias`}>
      {days.map((day, index) => (
        <div key={index} className={cx('flex-1 rounded-sm', STATUS_LEVELS[day.level].solid)} title={day.title} />
      ))}
    </div>
    <div className="mt-2 flex justify-between text-xs text-base-content/60">
      <span>{startLabel ?? `${days.length} dias atrás`}</span>
      {summary && <span>{summary}</span>}
      <span>{endLabel}</span>
    </div>
  </div>
);
