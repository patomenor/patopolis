import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { IncidentHistory } from '../../status/IncidentCard';
import { StatusOverall } from '../../status/StatusOverall';
import { StatusServices } from '../../status/StatusServices';
import { StatusShell } from './StatusShell';

const days = Array.from({ length: 90 }, () => ({ level: 'operational' as const }));

const StatusPage = () => (
  <StatusShell brand="pato menor" note="Horários no fuso de Brasília.">
    <StatusOverall level="operational" description="Atualizado em 11 de dezembro de 2026 às 15:00" />
    <StatusServices
      services={[
        { name: 'Site', level: 'operational', uptime: { days, summary: '100,00% de disponibilidade' } },
        { name: 'Painel', level: 'operational', uptime: { days, summary: '100,00% de disponibilidade' } },
      ]}
    />
    <IncidentHistory title="Incidentes recentes" incidents={[]} />
  </StatusShell>
);

const meta = {
  title: 'Layouts/Status',
  component: StatusPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof StatusPage>;

export default meta;
export const Default: StoryObj<typeof meta> = {};
