import React from 'react';

import { Icon } from '../icon/Icon';
import { cx } from '../types';
import { STATUS_LEVELS, type StatusLevel } from './levels';

const HEADLINES: Record<StatusLevel, string> = {
  operational: 'Todos os sistemas operacionais',
  maintenance: 'Manutenção em andamento',
  degraded: 'Instabilidade breve em alguns sistemas',
  partial: 'Indisponibilidade parcial em alguns sistemas',
  major: 'Há sistemas fora do ar',
  unknown: 'Status indisponível',
};

export interface StatusOverallProps {
  level: StatusLevel;
  /** Título. Padrão: frase do nível. */
  title?: React.ReactNode;
  /** Linha de apoio (ex.: "Atualizado em 11 de dezembro de 2026 às 15:00"). */
  description?: React.ReactNode;
}

/** Caixa de destaque com o status geral do sistema. */
export const StatusOverall = ({ level, title, description }: StatusOverallProps) => {
  const style = STATUS_LEVELS[level];
  return (
    <div role="status" className={cx('flex items-center gap-4 rounded-box border p-5', style.soft)}>
      <span className={cx('flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg', style.text)} aria-hidden="true">
        <Icon name={style.icon} size={28} />
      </span>
      <div>
        <h2 className="text-lg font-medium">{title ?? HEADLINES[level]}</h2>
        {description && <p className="text-sm text-base-content/70">{description}</p>}
      </div>
    </div>
  );
};
