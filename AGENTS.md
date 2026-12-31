# Rules for AI tools working in this repo

These apply to Claude Code, Cursor and any other assistant. People follow them too.

## Before you finish

Run `npm run format`, `npm run lint`, `npm test` and `npm run build`. All of them must pass.

## Code

- Write for the next person reading it. Use full words for names, and keep each file about one thing.
- Comment on why, never on what. If the code needs a "what" comment, rename something instead.
- Money is always a whole number of cents. Use `formatMoney` and `parseMoney`, never your own maths.
- Calendar dates are text such as `2027-01-15`. Use the helpers in `src/utils/dates.ts`.
- Server data belongs to RTK Query. The Redux slice is only for how the list is being viewed.
- Don't add a package if a few lines of code will do. Ask first.

## Interface

- Every request can be slow, empty or broken. Design all three before calling a screen done.
- An error says what happened and what to do next, in plain words.
- A button that sends something stays busy until the result is on screen, not just until the reply arrives.
- If an action removes the thing that had focus, move focus somewhere sensible.
- Never show a status with colour alone.
- Check each screen at 390px wide and with a keyboard only.

## Tests

- Test what a person sees and does. Find things by role or label, not by class or test id.
- When you fix a bug, add the test that would have caught it.
