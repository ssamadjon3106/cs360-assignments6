# Assignment 6: Code improvement

## Baseline and required smells

The starter had no Git repository, so I initialized one, committed the untouched starter as the baseline, and created the `refactor/assignment6` branch. The original `buildMaintenanceReport` occupied `src/report.js` lines 28–118 and produced nine ESLint warnings. Exact before and after command output is saved in `evidence/before/` and `evidence/after/`.

| Requirement | Starter evidence | Refactor | Benefit |
| --- | --- | --- | --- |
| RF-01: duplicated date logic | `src/format.js` calculated age while `src/week.js` independently parsed dates and divided by milliseconds per hour. | `isOverdueFor` now uses the shared `hoursSince` helper. | One date calculation defines flooring, invalid-date, and future-date behavior. |
| RF-02: long function | `buildMaintenanceReport` combined counting, validation, priority assignment, sorting, and formatting (81 lines, complexity 17). | Split into `countRequests`, `buildReportRows`, `sortReportRows`, and `formatMaintenanceReport`. | Each stage has one responsibility and can be reviewed independently. |
| RF-03: hard-coded policy | Status ranks/labels, priority ranks/labels, and hour thresholds were embedded in report logic. | Moved them to `src/policy.js`. | Policy changes have one source of truth. |
| RF-04: unclear names and branching | `d`, `n`, and `x` obscured meaning; priority checks were an inline conditional chain. | Use `rows`, `total`, `priority`, `isHighPriority`, and `isMediumPriority`. | The priority rules read as domain language and remain ordered high before medium. |

## Verification

- `npm run lint`: passes with zero warnings.
- `npm test`: six tests pass, including exact priority cutoffs and overdue boundaries.
- `npm start`: output is byte-for-byte identical to the starter output (`evidence/after/cli-comparison.txt`).
- Runtime is O(n log n), dominated by sorting; the report rows use O(n) additional space.
- `npm audit`: the provided ESLint 10.15.0 development toolchain reports three critical and two low vulnerabilities; npm offers no fix for the direct ESLint dependency. This refactor leaves the supplied dependency version unchanged.

## Repository handoff

The local branch contains one baseline commit and one commit for each RF refactor. No Git remote is configured, so a GitHub pull request and genuine GitHub screenshots could not be produced from this checkout. The archive includes local commit evidence; add the repository remote and capture the GitHub evidence when the repository is available.
