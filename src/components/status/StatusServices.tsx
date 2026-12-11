import React from 'react';

import { cx } from '../types';
import type { StatusLevel } from './levels';
import { StatusBadge } from './StatusBadge';
import { UptimeBar, type UptimeBarProps } from './UptimeBar';

export type StatusService = {
  name: string;
  level: StatusLevel;
  /** Histórico; sem ele, só o nome e o status. */
  uptime?: UptimeBarProps;
};

/** Linha de um serviço: nome, status e histórico. */
export const StatusServiceRow = ({ name, level, uptime }: StatusService) => (
  <div className="px-5 py-4">
    <div className={cx('flex items-center justify-between gap-4', uptime && 'mb-3')}>
      <h3 className="font-medium">{name}</h3>
      <StatusBadge level={level} />
    </div>
    {uptime && <UptimeBar {...uptime} />}
  </div>
);

export interface StatusServicesProps {
  title?: React.ReactNode;
  services: Array<StatusService>;
}

/** Lista de serviços em uma caixa com divisórias. */
export const StatusServices = ({ title = 'Serviços', services }: StatusServicesProps) => (
  <section aria-label={typeof title === 'string' ? title : undefined}>
    {title && <h2 className="mb-3 text-lg font-medium">{title}</h2>}
    <div className="divide-y divide-base-300 rounded-box border border-base-300 bg-base-100">
      {services.map((service) => (
        <StatusServiceRow key={service.name} {...service} />
      ))}
    </div>
  </section>
);
