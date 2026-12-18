---
name: deploy
description: Deploy the expense tracker to staging. Runs the tests, builds the production bundle, then pushes the current commit to the `staging` branch on new-origin. Use when the user asks to deploy or push to staging.
disable-model-invocation: true
---

# Deploy to staging

Run the steps in order from the repo root. **Stop at the first failure**, show the error output, and don't continue to later steps. Never skip a step or use `--force`.

## 1. Pre-flight

- Run `git status --porcelain`. If there are uncommitted changes, stop and tell the user: only committed code gets deployed, so they should commit or stash first. Don't commit on their behalf.
- Note the current branch and short commit hash (`git rev-parse --short HEAD`) for the final report.
- If `node_modules` is missing, run `npm install`.

## 2. Run all tests

- If `package.json` has a `test` script, run `npm test`. Vitest/Jest may wait for input in watch mode, so pass `-- --run` for Vitest.
- If there's no `test` script, run `npm run lint` instead and mention that the project has no tests yet.
- Any failure stops the deploy.

## 3. Build the production bundle

- Run `npm run build`. It writes to `dist/`, which is gitignored and not committed.
- A failed build stops the deploy. The ">500 kB chunk" warning (from Recharts) is only a warning; mention it but carry on.

## 4. Push to staging

- Run `git push new-origin HEAD:staging`. new-origin is the private repo `kpraveencloud/expense-tracker`, and the `staging` branch is created on the first push.
- If the push is rejected as non-fast-forward, `staging` holds commits the current branch doesn't have. Stop and explain; don't force-push or rebase without the user's say-so.
- If authentication fails, tell the user to run `! gh auth login` or check their Git credentials.

## 5. Report

Summarise briefly: the commit and branch that were deployed, whether tests or lint passed, the build result (bundle size from the Vite output), and the push result with a link: https://github.com/kpraveencloud/expense-tracker/tree/staging
