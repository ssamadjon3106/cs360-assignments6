# Assignment 6: Code improvement

## Baseline and required smells

The starter had no Git repository, so I initialized one, committed the untouched starter as the baseline, and created the `refactor/assignment6` branch. The original `buildMaintenanceReport` occupied `src/report.js` lines 28–118 and produced nine ESLint warnings. Exact before and after command output is saved in `evidence/before/` and `evidence/after/`.

| Requirement | Starter evidence | Refactor | Benefit |
| --- | --- | --- | --- |
| RF-01: duplicated date logic | `src/format.js:1–9` calculated age while `src/week.js:6–13` independently parsed dates and divided by milliseconds per hour. | `isOverdueFor` now uses the shared `hoursSince` helper. | One date calculation defines flooring, invalid-date, and future-date behavior. |
| RF-02: long function | `src/report.js:28–118` combined counting (`42–63`), row construction (`43–83`), sorting (`86–94`), and formatting (`96–118`); ESLint reported 81 lines and complexity 17. | Split into `countRequests`, `buildReportRows`, `sortReportRows`, and `formatMaintenanceReport`. | Each stage has one responsibility and can be reviewed independently. |
| RF-03: hard-coded policy | `src/report.js:4–26` held status ranks and labels; `65–79` held priority labels/ranks and thresholds. | Moved them to `src/policy.js`. | Policy changes have one source of truth. |
| RF-04: unclear names and branching | `src/report.js:33–40` used `d` and `n`; `65–83` used `x` and inline priority branches. | Use `rows`, `total`, `priority`, `isHighPriority`, and `isMediumPriority`. | The priority rules read as domain language and remain ordered high before medium. |

## Verification

- `npm run lint`: passes with zero warnings.
- `npm test`: six tests pass, including exact priority cutoffs and overdue boundaries.
- `npm start`: output is byte-for-byte identical to the starter output (`evidence/after/cli-comparison.txt`).
- Runtime is O(n log n), dominated by sorting; the report rows use O(n) additional space.
- `npm audit`: the provided ESLint 10.15.0 development toolchain reports three critical and two low vulnerabilities; npm offers no fix for the direct ESLint dependency. This refactor leaves the supplied dependency version unchanged.

## Repository handoff

The local branch contains one baseline commit and one commit for each RF refactor. The provided repository URL is configured as `origin` and was confirmed empty, with `main` as its default branch. Push and pull request creation are pending GitHub authentication: the local `gh` token is invalid. After logging in with `gh auth login -h github.com`, push `refactor/assignment6`, open a PR targeting `main`, and save genuine GitHub screenshots in `evidence/`.
