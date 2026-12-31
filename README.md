# Payments workspace

A workspace where a small finance team can manage recurring payments and fix the ones that fail.

**[Open the app](https://aish1509.github.io/payments-workspace/)** ·
**[Browse the components](https://aish1509.github.io/payments-workspace/storybook/)** ·
**[Read about the project](https://aish1509.github.io/project/)**

## What it does

- **Find payments:** search, filter by status and sort.
- **Act on several at once:** retry, pause or resume, with a clear report when only some of them work.
- **Fix a failed payment:** see why it failed, choose another way to pay and try again.
- **Set up a payment:** a three-step form that keeps your answers if the connection drops.

All the data is made up. To see how the app handles trouble, tick **Pretend the connection is down**
at the bottom of any page.

## Built with

React, TypeScript, Redux Toolkit with RTK Query, React Router, Vite, Storybook, Jest and React Testing
Library.

## Run it locally

You need Node 22.12 or newer.

```bash
npm install
npm run dev         # the app
npm test            # the tests
npm run storybook   # the components
```

## Where things are

| Folder                  | What's in it                                   |
| ----------------------- | ---------------------------------------------- |
| `src/features/payments` | The three screens, their logic and tests       |
| `src/components`        | Shared components, each with a Storybook story |
| `src/api`               | The payments API and the mock server behind it |
| `src/app`               | The page frame, routes and store               |
| `src/utils`             | Helpers for money and dates                    |

## How it was made

The first version was written with Claude, from an agreed brief and a set of written rules.

- [AGENTS.md](AGENTS.md): the rules AI tools follow here
- [docs/ai-notes.md](docs/ai-notes.md): how AI was used, and the mistakes caught along the way
- [docs/decisions.md](docs/decisions.md): why things are built the way they are
