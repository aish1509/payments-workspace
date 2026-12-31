import { screen, waitFor, within } from '@testing-library/react';
import { mockServer } from '../../api/mockServer';
import { renderApp } from '../../test/renderApp';

function getRows() {
  return screen.getAllByRole('row').slice(1);
}

it('shows a loading message, then the payments', async () => {
  renderApp();
  expect(screen.getByText('Loading payments')).toBeInTheDocument();

  expect(await screen.findByRole('link', { name: 'Harbour Street Offices' })).toBeInTheDocument();
  expect(screen.queryByText('Loading payments')).not.toBeInTheDocument();
  expect(getRows()).toHaveLength(16);
});

it('filters by status and by name', async () => {
  const user = renderApp();
  await screen.findByRole('table');

  await user.click(screen.getByRole('button', { name: /^Failed/ }));
  expect(getRows()).toHaveLength(4);

  await user.type(screen.getByRole('searchbox'), 'pixel');
  expect(getRows()).toHaveLength(1);
});

it('offers a way out when nothing matches', async () => {
  const user = renderApp();
  await screen.findByRole('table');

  await user.type(screen.getByRole('searchbox'), 'zzz');
  expect(screen.queryByRole('table')).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Clear filters' }));
  expect(getRows()).toHaveLength(16);
});

it('sorts when a column heading is pressed, and says which way', async () => {
  const user = renderApp();
  await screen.findByRole('table');

  await user.click(screen.getByRole('button', { name: 'Amount' }));
  expect(screen.getByRole('columnheader', { name: 'Amount' })).toHaveAttribute(
    'aria-sort',
    'ascending',
  );
  expect(within(getRows()[0]!).getByRole('link')).toHaveTextContent('Domain Registry');

  await user.click(screen.getByRole('button', { name: 'Amount' }));
  expect(within(getRows()[0]!).getByRole('link')).toHaveTextContent('Harbour Street Offices');
});

it('reports which payments went through and which still have a problem', async () => {
  const user = renderApp();
  await screen.findByRole('table');

  await user.click(screen.getByRole('checkbox', { name: 'Select Bright Desk Cleaning' }));
  await user.click(screen.getByRole('checkbox', { name: 'Select Harbour Street Offices' }));
  expect(screen.getByText('2 selected')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Retry' }));

  const notice = await screen.findByRole('alert');
  expect(notice).toHaveFocus();
  expect(notice).toHaveTextContent('1 payment went through');
  expect(notice).toHaveTextContent('Harbour Street Offices: This card has expired');
});

it('clears the selection when the filter changes, so hidden payments stay untouched', async () => {
  const user = renderApp();
  await screen.findByRole('table');

  await user.click(screen.getByRole('checkbox', { name: 'Select all payments shown' }));
  expect(screen.getByText('16 selected')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /^Paid/ }));
  expect(screen.queryByText(/selected$/)).not.toBeInTheDocument();
});

it('keeps the filter when coming back from a payment', async () => {
  const user = renderApp();
  await screen.findByRole('table');

  await user.click(screen.getByRole('button', { name: /^Paused/ }));
  await user.click(screen.getByRole('link', { name: 'Parkside Storage' }));
  await user.click(await screen.findByRole('link', { name: 'Back to all payments' }));

  expect(screen.getByRole('button', { name: /^Paused/ })).toHaveAttribute('aria-pressed', 'true');
  expect(getRows()).toHaveLength(2);
});

it('explains a lost connection and recovers from it', async () => {
  mockServer.setOffline(true);
  const user = renderApp();
  expect(await screen.findByRole('alert')).toHaveTextContent('We can’t reach the server');

  mockServer.setOffline(false);
  await user.click(screen.getByRole('button', { name: 'Try again' }));
  await waitFor(() => expect(screen.getByRole('table')).toBeInTheDocument());
});
