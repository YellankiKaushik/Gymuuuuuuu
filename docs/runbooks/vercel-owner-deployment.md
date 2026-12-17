# Owner-controlled Vercel Preview and deployment

The owner has deployed the application at https://kaush-ka-gym.vercel.app using
project `gymuuuuuuu`, Node 24 and TanStack Start. The final security pass inspects
that deployment without deploying a replacement. Production's public origin is
configured exactly to that URL; Preview has no project origin variable configured.
For future owner-controlled releases, keep
`vercel.json`'s `git.deploymentEnabled: false` until you explicitly choose to change
that policy. A Git push alone must not deploy this candidate.

## Project and build settings

1. Sign into your own Vercel account and select the existing `gymuuuuuuu` project
   connected to `YellankiKaushik/Gymuuuuuuu`. Confirm the release tag/commit in
   the final report before selecting code. Use the existing project for the
   owner-controlled Preview and subsequent production build below.
2. Use repository root `.` and framework **TanStack Start**. Install with `npm ci`,
   build with `npm run build`, and retain the framework's automatic output settings.
   Do not replace the output directory with `dist` or deploy the local Node server
   entry as a static file. Nitro's Vercel preset produces platform output; the local
   production equivalent uses `.output/server/index.mjs` through `npm start`.
3. Choose **Node.js 24.x** in Build and Deployment settings. Local/CI verification
   requires Node 24.24.0 or a compatible later Node 24 security release and
   npm >=11.21.3 <12. The committed pins and package metadata are authoritative. Vercel controls
   minor/patch runtime updates, so inspect actual build versions and investigate any
   engine mismatch. Keep `package-lock.json`; do not switch package managers.
4. Configure the sole required public setting, `VITE_PUBLIC_APP_ORIGIN`, to the
   existing stable HTTPS production origin, `https://kaush-ka-gym.vercel.app`.
   No path, query, fragment or secret. It currently targets Production only.
   If you choose to configure Preview, use the same canonical origin so canonical
   tags can be inspected before promotion. Keep Preview access protected. No API key, database,
   authentication, analytics, payment or personal-data environment variable is
   required. Never put a secret in a `VITE_*` variable.

## Preview first

5. For the Phase 20 candidate, first inspect required CI and cross-browser results
   for the exact Git commit and obtain explicit owner approval of that SHA. In
   the existing connected Vercel project, create an owner-controlled **Preview**
   deployment using server-side Git source at the approved commit. Do not use a
   local source upload for this release. Confirm the resulting deployment's source
   SHA matches the approved SHA before testing. The retained Git policy disables
   automatic deployments on every branch. Do not enable it to work around a
   missing deployment capability.
6. Use a separate browser profile and synthetic records on that Preview URL. Check
   SSR and reload/deep links, home/navigation, public content and source links,
   search/favourites/comparisons, programs/workouts, diet/nutrition/recipes,
   recovery/sleep, cardio, supplements, progress, settings, backup and CSV. Prepare
   local storage from the global restore screen before a fresh-profile restore.
   Export, preview, restore, reload and compare exact records and immutable snapshots;
   reject a corrupted file and confirm existing records survive.
7. Inspect real HTTPS response headers: nonce-based CSP, `nosniff`, referrer policy,
   permissions policy, frame protection and HSTS. Check hydration, failed assets,
   console/policy errors and the request log. Personal fields must stay out of URLs,
   requests and separately requested SSR HTML. Optional external demonstration
   playback is a deliberate user action; no personal record accompanies it.
8. Exercise keyboard/focus, reduced motion, zoom/reflow, both themes and real iOS/
   Android. Review print and human screen-reader behavior. Automated checks are
   evidence, not a substitute for these human checks.

## Stable domain and production

9. Add the chosen stable custom domain in Vercel project settings only after Preview
   succeeds. Follow the exact DNS records Vercel provides for your domain. Verify
   resolution, HTTPS certificate and redirects; do not invent a universal DNS value.
10. Check canonical URLs against `VITE_PUBLIC_APP_ORIGIN`. Choose the stable browser
    origin before entering real data. Preview URLs, localhost, different ports,
    browser profiles and production are separate IndexedDB profiles. There is no
    automatic transfer or cloud sync. Keep a private external backup before moving.
11. After Preview checks and explicit owner approval, create an owner-controlled
    production build from the same exact approved Git source, or stage a
    production deployment from that source and promote that tested production build.
    Confirm the source SHA before promotion. Preview and
    production environment variables may differ; inspect the actual build before
    assigning the production alias. Keep automatic Git deployment disabled
    if you want every release to remain manual. Enabling it later requires a separate
    reviewed change: pushes to the production branch can trigger production releases.
12. Run the same critical smoke flows on the production domain, including actual
    HTTPS headers, canonical tags, navigation, local save/reload and synthetic
    backup/restore. HSTS, DNS, TLS and hosted behavior are not certified by a local
    build. Keep deployment ID, commit, build evidence and prior deployment for rollback.
13. Never change the production origin casually after real local data exists. Back
    up first and verify export/restore at the new origin. Code rollback does not
    roll back browser records; follow [release and rollback](release-and-rollback.md).

Official references checked during this pass:
[TanStack Start with Nitro](https://vercel.com/docs/frameworks/full-stack/tanstack-start),
[Git deployment controls](https://vercel.com/docs/project-configuration/git-configuration),
[Node runtime versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions),
[Git deployments](https://vercel.com/docs/git).

Production deployment remains an owner-controlled action after this runbook.
