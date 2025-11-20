import { Meta, StoryObj } from '@storybook/angular';
import { ChatMessageComponent } from './chat-message.component';

const meta: Meta<ChatMessageComponent> = {
  title: 'Components/ChatMessage',
  component: ChatMessageComponent,
  tags: ['autodocs'], // 🔹 Isso faz o Storybook gerar a aba Docs automaticamente
  parameters: {
    docs: {
      description: {
        component: 'Componente responsável por exibir uma mensagem no chat, podendo ser enviada ou recebida.',
      },
    },
  },
  argTypes: {
    text: { control: 'text', description: 'Conteúdo da mensagem' },
    sent: { control: 'boolean', description: 'Define se a mensagem foi enviada (true) ou recebida (false)' },
  },
};

export default meta;
type Story = StoryObj<ChatMessageComponent>;

export const Default: Story = {
  args: {
    text: 'Olá! Tudo bem?',
    sent: true,
  },
};
