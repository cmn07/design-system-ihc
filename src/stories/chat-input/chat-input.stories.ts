import { Meta, StoryObj } from '@storybook/angular';
import { ChatInputComponent } from './chat-input.component';

const meta: Meta<ChatInputComponent> = {
  title: 'Components/ChatInput',
  component: ChatInputComponent,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    messageSend: { action: 'messageSend' },
  },
};

export default meta;
type Story = StoryObj<ChatInputComponent>;

export const Default: Story = {
  args: {},
};

