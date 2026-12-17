# Verified exercise content batches — 2026-12-17

## Published identities

### Chest batch

- `exercise_incline_dumbbell_bench_press` — [ACE Incline Chest Press](https://www.acefitness.org/resources/everyone/exercise-library/25/incline-chest-press/)
- `exercise_decline_push_up` — [ACE Decline or Incline Push-up](https://www.acefitness.org/resources/pros/expert-articles/6431/total-body-circuit-featuring-the-plyometric-box/). The article's circuit dose was not copied into the exercise record; the published incline push-up identity remains the regression.
- `exercise_dumbbell_chest_fly` — [ACE Lying Chest Fly](https://www.acefitness.org/resources/everyone/exercise-library/21/lying-chest-fly/)
- `exercise_cable_chest_fly` — [ACE Standing Chest Fly](https://www.acefitness.org/resources/everyone/exercise-library/160/standing-chest-fly/)

### Barbell batch

- `exercise_barbell_bent_over_row` — [ACE Bent-over Row](https://www.acefitness.org/resources/everyone/exercise-library/12/bent-over-row/)
- `exercise_romanian_deadlift` — [ACE Romanian Deadlift](https://www.acefitness.org/resources/everyone/exercise-library/317/romanian-deadlift/)

Each record preserves its taxonomy ID and slug. Technique, common errors, setup notes and safety boundaries are original concise summaries. Muscle mapping is anatomy-based and context-dependent, tied to the source evidence; it does not claim measured activation, isolation or ranking. No set, repetition, load, duration or rest prescription was invented. Six original text-and-shape sequence cues are described as cues, not demonstrations or anatomical models. Machine validation does not replace independent human or clinical review.

## Responsive defect fixed

The exercise detail pages exposed horizontal overflow at 320–393px. The longest historical source note contains a 64-character provenance hash, which could not wrap inside the source card. The source-note style now uses `overflow-wrap:anywhere`. The six new exercise pages are included in the responsive matrix.

## Verification

- `npm run validate:content` passed, including the new compiler, stable-ID checks, media/source bindings and publication review generation.
- `npm run check` passed formatting, lint, strict typechecking, content validation, search freshness, privacy checks, production build, performance budgets and content audit. All 412 unit tests passed.
- Coverage run: all 412 tests passed; 70.95% statements, 65.01% branches, 67.06% functions and 74.57% lines.
- Performance remains within limits: 714,488 of 716,800 aggregate JavaScript gzip bytes; public JSON 431,581 gzip bytes.
- Responsive hubs/exercise pages: 210 passed across Chromium, Firefox and WebKit at 320, 375, 393, 768, 1024, 1280 and 1440px.
- Full cross-browser regression: 2,975 passed; one intermittent hydration-readiness timeout passed on isolated rerun. No Firefox `NS_ERROR_FAILURE` was observed.
- Accessibility suite: 623 passed; one readiness timeout passed when isolated. No other accessibility failures were reported.
- Backup/restore closure suite: 56 passed across desktop browsers and mobile/tablet projects.
- Full current route audit: 709 passed, 0 failed, 0 unmeasured. Route evidence is recorded in `docs/reports/content-completion.json` and `.md`.
- Hosted CI run `50096533316` failed five browser assertions because their fixed clock dates were earlier than the newest source-review date. Those test dates were updated and all five affected Chromium cases pass locally; hosted re-run is pending push.
- Fresh full and production-only npm audits: zero vulnerabilities. No production deployment was started.

## Inventory checkpoint

- Published public factual records: 526; originally planned unpublished identities remaining: 894.
- Exercises: 38 of 184 published; 146 remain. Other unpublished counts: science 66, programs 46, foods 78, recovery/sleep/mobility 109, cardio/conditioning 189 and supplements 260.
- Food identity mappings remain 78; no food mapping changed in these exercise batches.
- Continue with source-backed content; identities without adequate evidence stay unpublished with a specific blocker.
