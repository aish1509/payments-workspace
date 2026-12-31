import { screen } from '@testing-library/react';
import type { UserEvent } from '@testing-library/user-event';
import { mockServer } from '../../api/mockServer';
import { renderApp } from '../../test/renderApp';
import { addDays, toIsoDate } from '../../utils/dates';

const nextWeek = toIsoDate(addDays(new Date(), 7));
const yesterday = toIsoDate(addDays(new Date(), -1));

async function fillInBothSteps(user: UserEvent) {
  await user.type(screen.getByLabelText('Who are you paying?'), 'Window Washers');
  await user.type(screen.getByLabelText('Amount'), '1,250.50');
  await user.click(screen.getByRole('button', { name: 'Continue' }));

  await user.type(screen.getByLabelText('First payment date'), nextWeek);
  await user.selectOptions(screen.getByLabelText('Pay with'), 'Mastercard ending in 2093');
  await user.click(screen.getByRole('button', { name: 'Continue' }));
}

it('points to the first problem when a step isn’t finished', async () => {
  const user = renderApp('/payments/new');
  await user.click(screen.getByRole('button', { name: 'Continue' }));

  const payee = screen.getByLabelText('Who are you paying?');
  expect(payee).toHaveFocus();
  expect(payee).toHaveAccessibleDescription('Enter who you’re paying.');
  expect(screen.getByText('Step 1 of 3')).toBeInTheDocument();
});

it('doesn’t accept a date in the past', async () => {
  const user = renderApp('/payments/new');
  await user.type(screen.getByLabelText('Who are you paying?'), 'Window Washers');
  await user.type(screen.getByLabelText('Amount'), '50');
  await user.click(screen.getByRole('button', { name: 'Continue' }));

  await user.type(screen.getByLabelText('First payment date'), yesterday);
  await user.click(screen.getByRole('button', { name: 'Continue' }));
  expect(screen.getByText('Choose today or a later date.')).toBeInTheDocument();
});

it('sets up a payment and opens it', async () => {
  const user = renderApp('/payments/new');
  await fillInBothSteps(user);

  expect(screen.getByRole('heading', { name: 'Check and confirm' })).toHaveFocus();
  expect(screen.getByText('$1,250.50')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Set up payment' }));

  expect(await screen.findByText('Payment set up', { selector: 'strong' })).toBeInTheDocument();
  expect(await screen.findByRole('heading', { name: 'Window Washers' })).toBeInTheDocument();
});

it('keeps the answers when the connection drops', async () => {
  const user = renderApp('/payments/new');
  await fillInBothSteps(user);

  mockServer.setOffline(true);
  await user.click(screen.getByRole('button', { name: 'Set up payment' }));

  expect(await screen.findByRole('alert')).toHaveTextContent('Your answers are still here');
  expect(screen.getByText('Window Washers')).toBeInTheDocument();
});
