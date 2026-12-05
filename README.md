# Component Testing Lab

A Next.js app with an automated test suite built on **Jest** and **React Testing Library (RTL)**. It covers unit tests, user-interaction tests and network-mocked tests, with a coverage threshold of 70%.

## Tech stack

- Next.js 14 (App Router) and React 18
- Jest 29 with `jest-environment-jsdom`
- React Testing Library, `@testing-library/user-event` and `@testing-library/jest-dom`

## Live Link
https://testing-two-lac-70.vercel.app/

## Project structure

```
app/
  layout.js            Root layout
  page.js              "Component Test Lab" page showing every component live
  globals.css          Styles
components/
  Button.js            Variants (primary, ghost) and disabled state
  Card.js              Title, optional description and footer, tone variants
  Input.js             Labelled input with live character count
  Counter.js           Increment, decrement and reset
  UserList.js          Fetches users, with loading and error states
__tests__/
  Button.test.js
  Card.test.js
  Input.test.js
  Counter.test.js
  UserList.test.js
jest.config.js         next/jest setup, jsdom, coverage threshold
jest.setup.js          Loads jest-dom matchers
jsconfig.json          "@/" import alias
```

## What the tests cover

| Phase | Requirement | Where |
|-------|-------------|-------|
| 1 (P0) | Jest and RTL configured with jsdom | `jest.config.js`, `jest.setup.js` |
| 1 (P0) | Unit tests for 3 or more components: mounts and renders props | `Button`, `Card`, `Input`, `Counter`, `UserList` tests |
| 2 (P1) | Simulated clicks and keystrokes with `userEvent` | `Counter.test.js`, `Input.test.js`, `Button.test.js` |
| 3 (P2) | `fetch` is mocked, so no internet is needed | `UserList.test.js` |
| 3 (P2) | Coverage of 70% or more | enforced by `coverageThreshold` in `jest.config.js` |

### Test highlights

- **Button:** renders children, applies the variant class, fires `onClick`, and ignores clicks when disabled.
- **Card:** renders props, omits optional sections when they are missing, applies the tone class.
- **Input:** the label is linked to the field, the value updates as the user types, the character count updates, and the parent `onChange` receives the value.
- **Counter:** the rendered integer changes on increment and decrement, and Reset is disabled until the value changes.
- **UserList:** covers loading, success, an HTTP error response and a rejected request. `global.fetch` is replaced with `jest.fn()` in each test.

## Latest coverage result

```
File         | % Stmts | % Branch | % Funcs | % Lines
All files    |   97.22 |    92.85 |     100 |     100
Test Suites: 5 passed   Tests: 16 passed
```
## Nayan Gupta
