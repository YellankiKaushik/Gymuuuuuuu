# Fitness OS completion status

Branch: `codex/fitness-os-completion`

Baseline: `9a9a9891d44c54acd1d6a282b6d19d5864cbfcfa`

Current starting commit: `9b18f67` (runbook correction cherry-picked)

Updated: 2026-12-17

## Milestones

- [x] **A — Security:** pinned Node 24.24.0/npm 11.21.3; refreshed vulnerable npm dependency graph. Fresh full and production-only audits both report zero findings; clean `npm ci`, `npm run check`, and coverage passed (406 tests). The 2,958-case Chromium/Firefox/WebKit sweep was interrupted at 1,847 cases; three Chromium readiness timeouts passed when rerun individually. Repeat the full suite at Milestone D.
- [x] **B — Functional completion:** Train, Eat, Track and Tools hubs connect the existing feature journeys, calculators, timers and records. The personal-plan muscle-to-history journey passes. A Chromium audit of all 703 concrete route/record URLs passed with no failures, including responsive overflow, accessibility, failed assets, runtime errors, external requests and expected HTTP status. The full results are in `docs/reports/content-completion.md` and `.json`.
- [ ] **C — UI/UX:** fix verified responsive, interaction, and accessibility defects while preserving DESIGN.md.
- [ ] **D — Release candidate:** complete clean install, checks, tests, browser/accessibility gates, build, and performance/closure checks; commit the exact candidate SHA.
- [ ] **E — Verified content:** continue the remaining 900 identities in validated batches; keep unsupported facts unpublished.
- [ ] **F — Release preparation:** prepare exact-SHA Preview/rollback instructions. No production deployment without owner approval of that SHA.

## Guardrails

- Preserve existing personal data, IndexedDB schemas/migrations, backups, stable IDs, and routes.
- Preserve untracked `GYM/` and ignored `data-imports/`; never commit either wholesale.
- Human/physical-device checks and release approval remain separate from automated engineering gates.

## Current checkpoint

- Local Milestone A verification and all five hosted CI jobs passed for commit `81f6650e93139b28b41e0fca475b7f8a6559c475`.
- A focused rerun of the three browser readiness failures passed on Chromium with one worker. No Firefox `NS_ERROR_FAILURE` was observed before the interrupted run.
- Route-audit evidence now writes under ignored `route-test-results/audit`; the ignored `data-imports/` folder remains untouched.
- Functional checkpoint: strict typecheck, lint, formatting, all 410 unit tests, production build, JavaScript budget (710,093 / 716,800 gzip bytes), public-data budget (429,525 gzip bytes), 7 focused Chromium hub/tool/Phase 20 journey tests, 25 owner UX browser checks, and the complete 703-URL route audit passed. Route evidence records tested implementation commit `2315b6b18b3a31b7ad46acf54a72d1dddea9df96`; later commits `3d93b86` and `3dfba0f` only corrected test expectations after the navigation label changed to Track.
- Hosted CI for latest commit `3dfba0f4cac4bc7a038b2343e66ba414b7c804a4`: the full verification job passed; browser and accessibility shards are still running.

Update this file at milestone boundaries; keep current-run evidence distinct from historical reports.
