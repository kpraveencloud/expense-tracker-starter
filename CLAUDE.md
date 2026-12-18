# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project context

Starter project for a Claude Code course: a React expense tracker that **intentionally** ships with a bug, poor UI, and messy code, to be fixed incrementally. Don't assume existing patterns are the desired style.

## Commands

```bash
npm install       # required first; node_modules is not committed
npm run dev       # Vite dev server at http://localhost:5173 (HMR)
npm run build     # production build to dist/
npm run preview   # serve the built dist/
npm run lint      # ESLint (flat config in eslint.config.js)
```

There is no test framework or test script configured.

Deploying: the `/deploy` skill (`.claude/skills/deploy/SKILL.md`) runs tests (or lint while there are no tests), then `npm run build`, then `git push new-origin HEAD:staging`.

## Architecture

- Stack: React 19 + Vite 7, plain JavaScript (JSX), ES modules. Recharts is installed but currently unused (the category chart is plain CSS). No router, no state library, no backend, no persistence.
- `src/main.jsx` mounts `<App />` in `StrictMode`. `src/index.css` holds the design tokens (CSS custom properties for colors and fonts) and global styles; `src/App.css` holds component styles. Fonts (Bricolage Grotesque for display, Public Sans for UI) load from Google Fonts in `index.html`.
- `src/format.js`: shared helpers `formatMoney`, `formatDate`, `formatCategory`. Use them rather than formatting amounts, dates, or category names inline.
- Components live flat in `src/` (one default-exported component per file):
  - `App.jsx`: owns the `transactions` state (the single source of truth, seeded with hardcoded sample data and lost on reload) and the `categories` constant. Renders `Summary` in the teal masthead and the other components in `<main>`, passing data down as props.
  - `Summary.jsx`: receives `transactions`; derives income, expense, and balance totals on each render and shows them as the masthead sentence.
  - `ExpenseChart.jsx`: receives `transactions` and `categories`; renders one "envelope" per spending category, sorted highest first. Each envelope fills with that category's share of total income (or of total spending when there's no income). Category colors come from `[data-category="…"]` rules in `App.css` (`--paper`, `--cash`), shared with the category tags in the table.
  - `AddTransaction.jsx`: owns the form field state; builds a new transaction and passes it to `App` via the `onAdd` callback, which appends it with a functional `setTransactions` update.
  - `TransactionList.jsx`: receives `transactions`, `categories`, and `onDelete`; owns the type/category filter state and renders the filtered table, newest first. Each row's Delete button opens a `ConfirmDialog`; on confirm it calls `onDelete(id)`, and `App` removes the transaction.
  - `ConfirmDialog.jsx` (+ `ConfirmDialog.css`): reusable modal built on the native `<dialog>` with `showModal()`. Controlled by props: `open`, `title`, `message`, `confirmLabel` (default `"OK"`), `cancelLabel` (default `"Cancel"`; pass `null` for a single-button alert), `variant` (`"danger"` = red confirm button), `onConfirm`, `onCancel` (also fired on Esc). **Use it instead of `window.confirm` / `window.alert`.**
- Data flows one way: state lives in `App`, children get it as props, and changes go back up through callbacks (`onAdd`, `onDelete`). State that only one component uses (form fields, filters, the transaction pending deletion) stays local to that component.
- Transaction shape: `{ id, description, amount, type: "income" | "expense", category, date: "YYYY-MM-DD" }`. New IDs come from `Date.now()`.
- `amount` is always a **number**. The number input returns a string, so `AddTransaction` converts it with `Number()` before calling `onAdd`. Keep new code consistent with this.
- Components share the class names styled in `src/App.css`; `ConfirmDialog` ships its own stylesheet so it stays self-contained.

## Lint notes

`no-unused-vars` ignores names matching `^[A-Z_]`. `eslint-plugin-react-refresh` expects component files to export only components.
