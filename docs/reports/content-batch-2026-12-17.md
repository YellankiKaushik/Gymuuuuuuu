# Verified exercise content batch — 2026-12-17

## Published identities

- exercise_incline_dumbbell_bench_press — ACE Incline Chest Press: https://www.acefitness.org/resources/everyone/exercise-library/25/incline-chest-press/
- exercise_decline_push_up — ACE Decline or Incline Push-up: https://www.acefitness.org/resources/pros/expert-articles/6431/total-body-circuit-featuring-the-plyometric-box/. The article's circuit dose was not copied into the exercise record; the published incline push-up identity remains the regression.
- exercise_dumbbell_chest_fly — ACE Lying Chest Fly: https://www.acefitness.org/resources/everyone/exercise-library/21/lying-chest-fly/
- exercise_cable_chest_fly — ACE Standing Chest Fly: https://www.acefitness.org/resources/everyone/exercise-library/160/standing-chest-fly/

Each record preserves its taxonomy ID and slug. Technique, common errors, spotting/setup notes and safety boundaries are brief original summaries. Muscle mapping is anatomy-based and context-dependent, tied to the existing historical Gray source; it does not claim measured activation, isolation or ranking. No set, repetition, load, duration or rest prescription was invented. Four original text-and-shape sequence cues are hash-bound to the repository and described as cues, not demonstrations or anatomical models.

## Responsive defect fixed

The new detail pages exposed horizontal overflow at 320–393px. The longest historical source note contains a 64-character provenance hash, which could not wrap inside the source card. The source-note style now uses overflow-wrap:anywhere. All four published exercise routes are included in the responsive matrix.

## Verification

- npm run validate:content passed, including the new compiler, stable-ID checks, media/source bindings and publication review generation.
- The two affected inventory/provenance test files pass all 16 tests; the complete unit suite passes all 411 tests.
- npm run check passed format, lint, strict typecheck, full content validation, search freshness, privacy, production build, performance and content audit.
- Performance remains within existing limits: 712,814 of 716,800 aggregate JavaScript gzip bytes; public JSON 430,973 gzip bytes.
- Responsive exercise/hub checks: 168 passed across Chromium, Firefox and WebKit at seven viewport widths.
- Full cross-browser regression completed: 2,975 passed; one intermittent hydration-readiness timeout passed when rerun alone. No Firefox NS_ERROR_FAILURE was observed.
- Accessibility: 623 passed; one same-style readiness timeout passed when isolated. No other accessibility failures were reported.
- Backup/restore closure: 56 passed across desktop browsers and mobile/tablet projects.
- Publication provenance records machine validation and no independent human or clinical review.
- Full post-candidate route audit and hosted CI are the remaining automated release checks.

## Inventory checkpoint

- Published public factual records: 524; originally planned unpublished identities remaining: 896.
- Exercises: 36 of 184 published; 148 remain. Other unpublished counts: science 66, programs 46, foods 78, recovery/sleep/mobility 109, cardio/conditioning 189 and supplements 260.
- Food identity mappings remain 78; no food mapping changed in this batch.
- Continue with source-backed exercises; identities without adequate evidence stay unpublished with a specific blocker.
