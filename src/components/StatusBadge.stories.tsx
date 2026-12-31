import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusBadge } from './StatusBadge';

const meta = { component: StatusBadge } satisfies Meta<typeof StatusBadge>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Scheduled: Story = { args: { status: 'scheduled' } };
export const Paid: Story = { args: { status: 'paid' } };
export const Failed: Story = { args: { status: 'failed' } };
export const Paused: Story = { args: { status: 'paused' } };
