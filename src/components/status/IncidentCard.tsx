import React from 'react';

import { cx } from '../types';
import { STATUS_LEVELS, type StatusLevel } from './levels';

export type IncidentUpdate = {
  /** Data/hora ISO, para o `<time>`. */
  datetime: string;
  /** Hora formatada (ex.: "14:05"). */
  time: string;
  /** Estágio (ex.: "Investigando"). */
  stage: string;
  message: React.ReactNode;
};

export type Incident = {
  id: string;
  title: string;
  /** Data formatada do início. */
  date: string;
  /** Estágio atual (ex.: "Resolvido"). */
  stage: string;
  resolved: boolean;
  /** Serviços afetados. */
  services?: Array<string>;
  /** Impacto informado. */
  impact?: StatusLevel | null;
  /** Atualizações, da mais recente para a mais antiga. */
  updates: Array<IncidentUpdate>;
  /** Link para a análise pós-incidente. */
  postmortem?: string | null;
};

export interface IncidentCardProps {
  incident: Incident;
  defaultOpen?: boolean;
  postmortemLabel?: string;
}

/** Incidente sanfonado com linha do tempo de atualizações. Funciona sem JavaScript. */
export const IncidentCard = ({ incident, defaultOpen = false, postmortemLabel = 'Ler o postmortem' }: IncidentCardProps) => {
  const services = incident.services ?? [];
  return (
    <details open={defaultOpen} className="collapse collapse-arrow rounded-box border border-base-300 bg-base-100">
      <summary className="collapse-title p-5 pr-12">
        <h3 className="font-medium">{incident.title}</h3>
        <p className="mt-1 text-sm text-base-content/70">
          {incident.date} · <span className={incident.resolved ? 'text-success' : 'text-warning'}>{incident.stage}</span>
        </p>
        {(services.length > 0 || incident.impact) && (
          <p className="mt-1 text-sm text-base-content/70">
            {services.length > 0 && <>Afeta: {services.join(', ')}</>}
            {services.length > 0 && incident.impact && ' · '}
            {incident.impact && (
              <>
                Impacto: <span className={STATUS_LEVELS[incident.impact].text}>{STATUS_LEVELS[incident.impact].label}</span>
              </>
            )}
          </p>
        )}
      </summary>

      <div className="collapse-content p-0">
        <ol className="space-y-4 border-t border-base-300 px-5 py-4">
          {incident.updates.map((update, index) => (
            <li key={index} className="flex gap-4">
              <time dateTime={update.datetime} className="w-12 shrink-0 pt-0.5 text-sm tabular-nums text-base-content/70">
                {update.time}
              </time>
              <p className="text-sm text-base-content/80">
                <strong className="font-medium text-base-content">{update.stage}.</strong> {update.message}
              </p>
            </li>
          ))}
        </ol>
        {incident.postmortem && (
          <div className="border-t border-base-300 px-5 py-3">
            <a href={incident.postmortem} target="_blank" rel="noopener noreferrer" className="link text-sm font-medium">
              {postmortemLabel}
            </a>
          </div>
        )}
      </div>
    </details>
  );
};

export interface IncidentHistoryProps {
  title: React.ReactNode;
  incidents: Array<Incident>;
  /** Link "ver todos". */
  moreHref?: string;
  moreLabel?: string;
  /** Texto quando não há incidentes. */
  empty?: React.ReactNode;
  /** Abre o primeiro incidente. */
  openFirst?: boolean;
}

/** Lista de incidentes com título e link opcional para o histórico completo. */
export const IncidentHistory = ({
  title,
  incidents,
  moreHref,
  moreLabel = 'Ver todos os incidentes',
  empty = 'Nenhum incidente registrado.',
  openFirst = true,
}: IncidentHistoryProps) => (
  <section>
    <div className="mb-3 flex items-baseline justify-between gap-4">
      <h2 className="text-lg font-medium">{title}</h2>
      {moreHref && (
        <a href={moreHref} className="link text-sm font-medium text-base-content/80">
          {moreLabel}
        </a>
      )}
    </div>
    {incidents.length === 0 ? (
      <p className={cx('rounded-box border border-base-300 bg-base-100 p-5 text-sm text-base-content/70')}>{empty}</p>
    ) : (
      <div className="space-y-3">
        {incidents.map((incident, index) => (
          <IncidentCard key={incident.id} incident={incident} defaultOpen={openFirst && index === 0} />
        ))}
      </div>
    )}
  </section>
);
