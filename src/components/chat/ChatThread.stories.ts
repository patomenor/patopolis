import type { Meta, StoryObj } from '@storybook/react';

import { ChatThread } from './ChatThread';

const meta = {
  title: 'Components/Chat/ChatThread',
  component: ChatThread,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: {
    messages: [
      { author: 'Você', date: '14:02', text: 'O deploy está retornando 404 na rota /admin.', own: true },
      { author: 'Suporte', date: '15:30', text: 'Obrigado! Já estamos verificando.' },
      { author: 'Você', date: '15:31', text: 'Valeu!', own: true },
    ],
  },
} satisfies Meta<typeof ChatThread>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
