import type { Meta, StoryObj } from '@storybook/react';

import { TicketHeader } from './TicketHeader';

const meta = {
  title: 'Components/Ticket/TicketHeader',
  component: TicketHeader,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: { title: 'Chamado #1234', status: 'Em andamento', statusColor: 'warning' },
} satisfies Meta<typeof TicketHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InProgress: Story = {};

export const Resolved: Story = {
  args: { status: 'Resolvido', statusColor: 'success' },
};
