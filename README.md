# Mirza Real Estate v2

The rebuild of mirzarealestate.com: a Next.js 16 site modelled on shannonmccarthyteam.com with Mirza's content and a gold/green accent, to be backed by a Payload CMS dashboard. Client: the Mirza team (Nassau County, Suffolk County, Queens).

- Everything is on the `design/frontend` branch. `main` holds only the research and plans.
- Read `docs/DEVELOPMENT.md` first: setup, scripts, where the work stopped, what comes next.
- The spec (`docs/superpowers/specs/2026-12-03-mirza-site-design.md`) is the authority; the plan (`docs/superpowers/plans/2026-12-03-frontend-design.md`) and ledger (`docs/superpowers/ledger-2026-12-03-frontend-design.md`) say what was built and why.

## Quick start

```bash
git clone https://github.com/faysalcoder/Mirza-real-estate-new.git
cd Mirza-real-estate-new
git checkout design/frontend
npm install
npx playwright install chromium
npm run dev
```

## Resume with Claude Code

Set up as in `docs/DEVELOPMENT.md` section 2 (XAMPP MySQL running, `npm install`, `npm run db:setup`, `npm run db:seed`),
open Claude Code in the repo root on `feature/admin-mysql` and paste:

```
Read docs/DEVELOPMENT.md, docs/superpowers/specs/2026-12-03-mirza-admin-design.md, docs/superpowers/plans/2026-12-03-admin-mysql.md and docs/superpowers/ledger-2026-12-03-admin-mysql.md. We are continuing Plan 2 (admin dashboard on MySQL) of the Mirza Real Estate rebuild on another machine, on branch feature/admin-mysql. Tasks 1 to 11 are complete; Task 12 is committed but its full gate was being re-run. Recreate the execution ledger at .superpowers/sdd/2026-12-03-admin-mysql/progress.md from the docs copy, make sure MySQL (XAMPP) is running, verify the environment (npm install, npx playwright install chromium, npm run db:setup, npm run db:seed, npm test, npm run e2e), close Task 12 with the executing-plans task-done script (re-run, and fix the admin-listings/admin-posts create redirects if they still time out), then continue with Task 13 using superpowers:executing-plans with native execution through Task 18, the final whole-branch review and finishing the branch. Keep TDD, the ledger and the commit attribution line as in the git history.
```
