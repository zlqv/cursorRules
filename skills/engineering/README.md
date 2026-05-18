# Engineering

Rules for daily code work. Cursor loads `.cursor/rules/<name>.mdc`; bundled references live beside each skill under this folder.

- **[diagnose](../../.cursor/rules/diagnose.mdc)** — Disciplined diagnosis loop for hard bugs and performance regressions: reproduce → minimise → hypothesise → instrument → fix → regression-test.
- **[grill-with-docs](../../.cursor/rules/grill-with-docs.mdc)** — Grilling session that challenges your plan against the existing domain model, sharpens terminology, and updates `CONTEXT.md` and ADRs inline.
- **[triage](../../.cursor/rules/triage.mdc)** — Triage issues through a state machine of triage roles.
- **[improve-codebase-architecture](../../.cursor/rules/improve-codebase-architecture.mdc)** — Find deepening opportunities in a codebase, informed by the domain language in `CONTEXT.md` and the decisions in `docs/adr/`.
- **[setup-matt-pocock-skills](../../.cursor/rules/setup-matt-pocock-skills.mdc)** — Scaffold the per-repo config (issue tracker, triage label vocabulary, domain doc layout) that the other engineering rules consume.
- **[tdd](../../.cursor/rules/tdd.mdc)** — Test-driven development with a red-green-refactor loop. Builds features or fixes bugs one vertical slice at a time.
- **[to-issues](../../.cursor/rules/to-issues.mdc)** — Break any plan, spec, or PRD into independently-grabbable GitHub issues using vertical slices.
- **[to-prd](../../.cursor/rules/to-prd.mdc)** — Turn the current conversation context into a PRD and submit it as a GitHub issue.
- **[zoom-out](../../.cursor/rules/zoom-out.mdc)** — Tell the agent to zoom out and give broader context or a higher-level perspective on an unfamiliar section of code.
