import type { Meta, StoryObj } from '@storybook/react-vite';
import { LoadingRows } from './LoadingRows';

const meta = {
  component: LoadingRows,
  args: { label: 'Loading payments', count: 4 },
} satisfies Meta<typeof LoadingRows>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
