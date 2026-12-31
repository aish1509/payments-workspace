import { screen } from '@testing-library/react';
import { renderApp } from '../../test/renderApp';

it('asks for another way to pay when the card has expired', async () => {
  const user = renderApp('/payments/1');
  expect(await screen.findByRole('heading', { name: 'The card has expired' })).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Pay $2,400.00' }));
  expect(screen.getByLabelText('Pay with')).toHaveAccessibleDescription(
    'Choose how you want to pay.',
  );

  await user.selectOptions(screen.getByLabelText('Pay with'), 'Mastercard ending in 2093');
  await user.click(screen.getByRole('button', { name: 'Pay $2,400.00' }));

  expect(await screen.findByText('Payment went through')).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'The card has expired' })).not.toBeInTheDocument();
});

it('says so when the bank declines a payment again, and adds it to the history', async () => {
  const user = renderApp('/payments/4');
  await user.click(await screen.findByRole('button', { name: 'Pay $89.00' }));

  expect(await screen.findByText(/The bank declined it again/)).toBeInTheDocument();
  expect(
    await screen.findByText('Retry failed: the bank declined the payment'),
  ).toBeInTheDocument();
});

it('pauses and resumes a payment', async () => {
  const user = renderApp('/payments/5');
  await user.click(await screen.findByRole('button', { name: 'Pause payments' }));
  await user.click(await screen.findByRole('button', { name: 'Resume payments' }));
  expect(await screen.findByRole('button', { name: 'Pause payments' })).toBeInTheDocument();
});

it('explains when a payment doesn’t exist', async () => {
  renderApp('/payments/999');
  expect(await screen.findByRole('alert')).toHaveTextContent('We couldn’t find that payment');
});
