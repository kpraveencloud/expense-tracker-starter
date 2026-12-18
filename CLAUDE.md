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

## Architecture

- Stack: React 19 + Vite 7, plain JavaScript (JSX), ES modules. No router, no state library, no backend, no persistence.
- `src/main.jsx` mounts `<App />` in `StrictMode`. `src/index.css` holds global styles; `src/App.css` holds component styles.
- **All app logic lives in one component, `src/App.jsx`:**
  - `transactions` state is seeded with hardcoded sample data and lost on reload.
  - Transaction shape: `{ id, description, amount, type: "income" | "expense", category, date: "YYYY-MM-DD" }`. New IDs come from `Date.now()`.
  - Form fields, type/category filters, and the `categories` list are local state/constants in the same component.
  - Income, expense, and balance totals and the filtered list are derived on each render (not stored in state).
- `amount` is stored as a **string** (from seed data and from the number input), and totals use `reduce((sum, t) => sum + t.amount, 0)`. Keep this in mind for any arithmetic or sorting on amounts.

## Lint notes

`no-unused-vars` ignores names matching `^[A-Z_]`. `eslint-plugin-react-refresh` expects component files to export only components.
