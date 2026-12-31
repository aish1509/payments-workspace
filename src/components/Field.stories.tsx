import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from './Field';

const meta = {
  component: Field,
  args: {
    label: 'Amount',
    children: (inputProps) => <input {...inputProps} type="text" inputMode="decimal" />,
  },
} satisfies Meta<typeof Field>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const WithHint: Story = { args: { hint: 'In Canadian dollars' } };
export const WithError: Story = {
  args: { hint: 'In Canadian dollars', error: 'Enter an amount above $0.' },
};
