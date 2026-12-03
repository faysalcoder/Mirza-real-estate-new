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

Open Claude Code in the repo root (on `design/frontend`) and paste:

```
Read docs/DEVELOPMENT.md, docs/CONVERSATION.md, docs/superpowers/specs/2026-12-03-mirza-site-design.md, docs/superpowers/plans/2026-12-03-frontend-design.md and docs/superpowers/ledger-2026-12-03-frontend-design.md. We are continuing Plan 1 of the Mirza Real Estate rebuild on a new machine. Tasks 1 to 11 are complete and committed on this branch; the ledger has every ruling. Recreate the execution ledger from the docs copy, verify the environment (npm install, npx playwright install chromium, npm test, npm run e2e), then execute Task 12 using superpowers:executing-plans with native execution: write e2e/screenshots.spec.ts, shoot every route at 1440 and 390 into docs/design/screenshots, compare each against docs/research/model-site-design.md and fix mismatches, write docs/design/HANDOFF.md, run the final whole-branch review, then finish the branch. After that, brainstorm and write Plan 2 (Payload CMS collections, admin, seed, data-source swap) from spec section 7.4 before building it. Keep TDD, the ledger and the commit attribution line as in the git history.
```
