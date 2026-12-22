# Automated quality checks

## Run the suites

Run these commands from each application directory after installing its dependencies:

| Application | Command | Scope |
| --- | --- | --- |
| Backend | `yarn test --runInBand` | Unit tests for auth, tournaments and membership, predictions, scoring/results, updates/messages, logs, credits, exports and supporting services |
| Backend | `yarn test:integration` | Existing API regression flows plus the new HTTP/PostgreSQL quality suite |
| Backend | `yarn test:quality` | New quality suite only, including real RTL exports |
| Frontend | `yarn test` | Component interactions, navigation and timezone helpers |
| Frontend | `yarn test:e2e` | Real Chromium, React, Nest and PostgreSQL user journeys |
| Mobile | `yarn test` | Both native component and behavior contract suites |
| Mobile | `yarn test:contracts` | Transport, secure session, timezone, locking and notification behavior contracts |
| Mobile | `yarn test:components` | Rendered React Native screens and interactions |
| Mobile | `yarn test:e2e:build` then `yarn test:e2e` | Android emulator journeys against the disposable fixture API |

The API tests require a UTF8 PostgreSQL database and schema creation permission. Set `TEST_DATABASE_URL` for the added quality and UI suites; the backend `.env` `DATABASE_URL` is the fallback. Tests create a random schema, apply committed migrations and remove that schema on exit. They use synthetic accounts, captured email and disabled external push/football calls. The existing `prisma/verify-api.cjs` regression script reads `DATABASE_URL`, so point both variables at the intended test database when running the combined command.

The backend must be compiled for UI end-to-end tests. Chrome/Chromium/Edge is also needed for actual PDF/JPG rendering; `EXPORT_CHROMIUM_PATH` selects its executable. See [backend setup](../offside-backend/README.md), [browser test setup](../offside-frontend/tests/e2e/README.md) and [native test setup](../offside-mobile/README.md) for toolchain-specific instructions.

[Frontend tests](../offside-frontend/tests/e2e/README.md)

## Requirement coverage

| Requirement | Coverage |
| --- | --- |
| Backend unit domains | Specs under `offside-backend/src`, including dedicated auth, membership, logs, updates and export service cases |
| Critical API flows | `prisma/verify-api.cjs` and `test/quality.integration.cjs`: sessions, concurrent membership selection, permissions, predictions, results, payments and deletion |
| Frontend screens and interactions | `tests/ui.test.mjs`: sign-in retry, creation, joins, prediction edits/locks, result submission, rankings/awards, updates and deletion confirmation |
| Frontend end-to-end | `tests/e2e/run.mjs`: separate owner/player browser sessions traverse the actual UI and API through sign-in, create, join, predict, rank and updates |
| Mobile screens and interactions | `tests/components`: rendered sign-in, creation, joining, predictions, results/locks, role controls, rankings, updates, notices and direction |
| Mobile end-to-end | `e2e/journeys.e2e.js`: Detox native controls for sign-in, creation, join, prediction, rankings and durable notifications |
| Timezones | Backend creation/deadline/match persistence and result updates; UI tests with different device and tournament zones; midnight, half-hour offsets and daylight-saving boundaries |
| Role access | Backend matrix for super admin, supreme admin, admin, predictor and outsider; client control visibility tests |
| Locks | Overlapping tournament/round/individual locks and partial unlocks; stored flags; cross-browser disabled and enabled inputs |
| Recalculation | Exact scores and official selections; result corrections, scoring-rule changes and repeated recalculation without duplicate points |
| Deletion and cleanup | Populated fixtures before deletion, foreign-key cleanup afterward, surviving account/credit records and durable deletion notices |
| RTL and Persian | Native style/text assertions, persisted Persian API data, browser geometry checks and screenshots, actual RTL PDF/JPG exports |

UI fixtures and raw generated files are disposable. The API quality suite writes reports under `.task7-verification`; the browser runner writes screenshots and a scenario summary under `offside-frontend/test-results/e2e`. These outputs are evidence from a run, not golden snapshots that can hide later failures.

## Verification on 30 November 2026

- Backend: 155 unit tests across 18 suites passed. The added quality suite passed 128 HTTP status assertions plus persisted-data checks; the existing API regression suite passed 96 HTTP assertions. Backend compilation, TypeScript and targeted test lint checks passed.
- Frontend: 38 component/navigation/helper tests and eight real Chromium scenarios passed. TypeScript, lint and the production build passed. Persian screenshots were inspected at desktop and 390 px phone widths. The phone-width check exposed overlapping ranking badges and points; a focused mobile grid placement fix and a browser text-bounds regression check now prevent that overlap.
- Mobile: 36 behavior contract tests and 14 rendered component tests passed, including production RTL styles. TypeScript and lint passed. The Android app and instrumentation APKs built successfully, and both Detox end-to-end tests passed on an Android emulator (87.7 seconds). They exercised creation, joining, persisted predictions, recalculated rankings, durable notification opening/acknowledgement, Persian text, and persisted RTL direction after reload. Native screenshots were inspected under `offside-mobile/artifacts/android.att.debug.2026-11-30 15-22-37Z`.
- The generated RTL JPG was visually inspected for joined Persian glyphs, right-to-left tables and local dates; both JPG and PDF exports also passed binary-format checks through the API.
- The iOS simulator suite was configured but not executed on this Windows host. External FCM/APNs delivery was not exercised; the native end-to-end notification checks used real durable API notices, and contract tests cover push-open routing.
- Temporary API processes and PostgreSQL schemas were cleaned up. The fixture CLI's file-based `--stop` command was also exercised successfully, so piped sessions can request graceful cleanup without an interactive terminal.

## Final acceptance verification, 6–7 December 2026

The review for [task list 8](8.%20offside-app-gpt6astra-tasks.md) retained working features and corrected the remaining gaps:

- Backend models, interfaces and enums now live with their domains. Compatibility imports preserve existing integrations.
- Web and mobile administrators can edit existing tournament structures while preserving fixture identities, predictions and results. Scoring changes remain restricted to supreme admins. Unchanged dates retain their original instant through repeated daylight-saving hours.
- Mobile now exposes scoring modes, per-round rules, all eight scoring categories, awards, and super-admin payment review, credit grants, super-admin assignment and password reset.
- Tournament entries use the account's chosen alias/avatar while retaining the participant's real name. Exports and departure notices include the required identity; message expiry, update notifications and mobile log filters use tournament timezones.
- Public confidentiality text matches the PRD, guest release notices work, and scoring updates display readable rules instead of internal JSON. Display and system copy use enums. Static tutorial content and FAQ structured data agree, and source ICO/JPG exports match the deployed icon.
- Native visual inspection exposed and verified a correction for Android text alignment in RTL layouts.

| Application | Final checks |
| --- | --- |
| Backend | 160 unit tests across 19 suites; 100 API regression assertions; 9 quality scenarios with 128 HTTP assertions; 73 credit/payment assertions; migration checks for 36 UUID/timestamp tables; build, typecheck and lint passed |
| Frontend | 43 unit/component tests; 11 real Chromium scenarios against Nest/PostgreSQL; build, typecheck and lint passed |
| Mobile | 38 behavior contracts; 18 component tests; 2 Android Detox journeys passed in 113 seconds; Android app and instrumentation builds, current-source iOS production JavaScript bundle, typecheck and lint passed |

The expanded browser suite verifies existing-structure edits without losing predictions, repeated update notices until acknowledgement, and actual PDF/JPG downloads. The expanded native suite verifies structure and scoring changes through native controls and checks their persisted API data, alongside joining, predictions, rankings, notifications and RTL persistence. Persian browser/native screenshots and the generated RTL JPG were visually inspected.

Production output checks passed for five static public pages, descriptions and canonical URLs, robots/sitemap files, three visible FAQ answers matching structured data, and exact confidentiality text on the tutorial and privacy pages. Release synchronization and ICO/JPG file signatures also passed.

Disposable API schemas and test servers were cleaned up. The mobile Metro process and emulator started for this verification were also stopped.

The native iOS project and build configuration were inspected, but Xcode builds and iOS device execution cannot run on this Windows host. Live SMTP, football-data.org and FCM/APNs delivery were not exercised with deployment credentials; automated tests use isolated provider substitutes and real disposable PostgreSQL schemas. These limits concern external delivery and platform execution, not missing application implementations.
