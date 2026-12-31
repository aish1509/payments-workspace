import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { Notice } from './Notice';

const meta = { component: Notice } satisfies Meta<typeof Notice>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    tone: 'success',
    title: 'Payment went through',
    children: <p>$2,400.00 was paid with Mastercard ending in 2093.</p>,
  },
};

export const ErrorWithAction: Story = {
  args: {
    tone: 'error',
    title: 'We couldn’t load your payments',
    children: (
      <>
        <p>We can’t reach the server. Check your connection.</p>
        <Button>Try again</Button>
      </>
    ),
  },
};
