import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { TextInputComponent } from './text-input.component';
import { FormsModule } from '@angular/forms';

const meta: Meta<TextInputComponent> = {
  title: 'Components/TextInput',
  component: TextInputComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [TextInputComponent, FormsModule],
    }),
  ],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    type: {
      control: 'select',
      options: ['text', 'password', 'date'],
    },
  },
};

export default meta;
type Story = StoryObj<TextInputComponent>;

export const Default: Story = {
  args: {
    label: 'Senha:',
    placeholder: 'Digite sua senha',
    type: 'password',
  },
};
