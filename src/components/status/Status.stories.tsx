import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { IncidentHistory } from './IncidentCard';
import { StatusIndicator } from './StatusBadge';
import { StatusOverall } from './StatusOverall';
import { StatusServices } from './StatusServices';
import type { StatusLevel } from './levels';

const days = (bad: Record<number, StatusLevel> = {}) =>
  Array.from({ length: 90 }, (_, index) => ({ level: bad[index] ?? ('operational' as StatusLevel), title: `dia ${index + 1}` }));

const meta = {
  title: 'Components/Status',
  component: StatusServices,
  tags: ['autodocs'],
  args: {
    services: [
      { name: 'Site', level: 'operational', uptime: { days: days(), summary: '100,00% de disponibilidade' } },
      { name: 'Painel', level: 'degraded', uptime: { days: days({ 70: 'partial', 88: 'degraded' }), summary: '99,91% de disponibilidade' } },
      { name: 'Webhooks', level: 'major', uptime: { days: days({ 60: 'major', 89: 'major' }), summary: '98,70% de disponibilidade' } },
    ],
  },
} satisfies Meta<typeof StatusServices>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Services: Story = {};

export const Overall: StoryObj<typeof StatusOverall> = {
  render: (args) => (
    <div className="space-y-4">
      {(['operational', 'maintenance', 'degraded', 'partial', 'major'] as const).map((level) => (
        <StatusOverall key={level} {...args} level={level} />
      ))}
    </div>
  ),
  args: { level: 'operational', description: 'Atualizado em 11 de dezembro de 2026 às 15:00' },
};

export const Indicators: StoryObj<typeof StatusIndicator> = {
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <StatusIndicator level="operational" label="todos os sistemas operacionais" href="#" />
      <StatusIndicator level="maintenance" />
      <StatusIndicator level="partial" />
      <StatusIndicator level="major" />
      <StatusIndicator level="unknown" />
    </div>
  ),
  args: { level: 'operational' },
};

export const Incidents: StoryObj<typeof IncidentHistory> = {
  render: (args) => <IncidentHistory {...args} />,
  args: {
    title: 'Incidentes recentes',
    moreHref: '#',
    incidents: [
      {
        id: 'webhooks',
        title: 'Atraso na entrega de webhooks',
        date: '28 de novembro de 2026',
        stage: 'Resolvido',
        resolved: true,
        services: ['Webhooks'],
        impact: 'partial',
        postmortem: '#',
        updates: [
          { datetime: '2026-11-28T15:10:00Z', time: '12:10', stage: 'Resolvido', message: 'Fila normalizada.' },
          { datetime: '2026-11-28T14:05:00Z', time: '11:05', stage: 'Investigando', message: 'Investigando atrasos.' },
        ],
      },
    ],
  },
};
