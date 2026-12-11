import React from 'react';

import { Marker } from '../marker/Marker';
import type { Color } from '../types';

export interface TicketHeaderProps {
  title: string;
  /** Texto do status (ex.: "Em andamento"). */
  status?: string;
  /** Cor do status. */
  statusColor?: Color;
}

/**
 * Título de chamado com status à direita.
 */
export const TicketHeader = ({ title, status, statusColor = 'neutral' }: TicketHeaderProps) => (
  <div className="flex flex-wrap items-center justify-between gap-2">
    <h1 className="text-2xl font-medium tracking-tight">{title}</h1>
    {status && <Marker text={status} color={statusColor} />}
  </div>
);
