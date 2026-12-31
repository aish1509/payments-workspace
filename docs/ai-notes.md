# How AI was used on this project

Claude wrote the code, tests and docs in the first version, working from an agreed brief: the three
screens, the tools to use, and the rules in [AGENTS.md](../AGENTS.md). The next step is a
line-by-line review by Aishwarya, and what she changes will be added here.

This page records what went wrong as well as what went right, because that is the useful part.

## Mistakes caught in the first version

### You could pay twice

After a failed payment was retried, the Pay button went back to normal as soon as the server replied.
The page still needed about half a second to load the updated payment, and in that gap a second click
would have sent a second request.

- **How it was found:** by reading the component again while looking into a different test failure.
  Every check was passing on this behaviour at the time.
- **Fix:** the button now stays busy until the panel closes. See `RetryPayment.tsx`.
- **Kept from coming back:** a test checks the button on every tick until the payment is finished,
  and there is now a rule about it in `AGENTS.md`.

### A test that looked in the wrong place

The test for a successful retry searched the page for "Payment went through". That sentence is also in
the payment's history, so the test found two matches and failed. A looser query would have
passed because of the old history entry, even with the success message missing. It now looks for the
message itself.

### The table didn't fit on a phone

An early sketch of this table hid the Retry button off the side of a phone screen. Checking at 390px
wide showed the problem. In this version the status and date move under the name and amount.

## What this shows

Passing checks were not enough. The bug that mattered most was found by reading the code.
