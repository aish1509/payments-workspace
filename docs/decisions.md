# Decisions

Short notes on the choices someone reviewing this code is likely to ask about.

## A mock server instead of a real one

`src/api/mockServer.ts` answers REST-style requests from memory, with a delay and realistic failures.
It keeps the demo free to host, and makes it easy to show what happens when things break. The rest of
the app doesn't know it is a mock: a real backend would mean changing `baseQuery` in `paymentsApi.ts`.

**The catch:** refreshing the page starts the data again.

## RTK Query for server data, a slice for the list view

Payments come from the server, so RTK Query handles loading, errors and refreshing. The slice only
holds the search, filter, sort order and selection. Those are in the store, not in the page, so that
they survive opening a payment and coming back.

After a change, everything is loaded again. That is a little wasteful, but always correct, and this
list is short. A longer one would need pages of results and more precise refreshing.

## Changing a filter clears the selection

Otherwise someone could select payments, filter them out of sight, and then pause them without
noticing.

## Bulk actions can partly succeed

Retrying five payments may work for three. The server returns both lists, and the page names each
payment that failed, with the reason and a link to fix it.

## Money in cents, dates as text

`1.15 * 100` is `114.99999999999999` in JavaScript, so amounts are whole cents. Payment dates have no
time or time zone. Storing them as text stops them moving to the day before for people west of London.

## Addresses with a

GitHub Pages only serves files that exist, so refreshing `/payments/4` would show an error page. With
`#/payments/4` the browser always loads the app first.

## CSS Modules

There are few enough components that plain CSS, scoped to each one, is easier to read than a
component library's overrides. Shared colours are variables in `global.css`.
