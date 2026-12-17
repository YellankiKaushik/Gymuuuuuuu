# Security remediation — 2026-12-17

The baseline lockfile produced 13 npm audit findings (2 critical, 11 moderate); `npm audit --omit=dev` reported 3 (1 critical, 2 moderate). All findings had compatible fixes. The dependency graph was refreshed with standard `npm audit fix`, without `--force`, overrides, or suppressions.

The updated lock resolves cross-spawn 7.1.2, Vite 8.4.4, minimatch 11.0.13, semver 6.3.2 and 7.8.6, seroval 1.9.4, ESLint 10.17.0, typescript-eslint 8.76.0, and @eslint/config-array 0.23.7.

The local verification runtime was updated using a checksum-verified official Node 24.24.0 Windows archive, without changing the machine-wide Node installation. Node 24.24.0 is a Node security release and reports bundled Undici 7.30.4/OpenSSL 3.5.10. The repository now pins Node 24.24.0 and npm 11.21.3, the npm version bundled with that Node release, so CI and local installs use a reproducible toolchain.

The fresh post-remediation full and production-only npm audits both report zero vulnerabilities. A clean `npm ci`, `npm run check`, and `npm run test:coverage` passed under the pinned toolchain; coverage ran 406 tests. The full 2,958-case cross-browser suite was interrupted at 1,847 cases. Three Chromium readiness timeouts from that run passed in a focused rerun with one worker; repeat the full suite at the integrated release gate.
