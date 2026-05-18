Rules are organized into bucket folders under `skills/` (reference bundles) with Cursor rule files in `.cursor/rules/`:

- `engineering/` — daily code work
- `productivity/` — daily non-code workflow tools
- `misc/` — kept around but rarely used
- `personal/` — tied to my own setup, not promoted
- `deprecated/` — no longer used

Every rule in `engineering/`, `productivity/`, or `misc/` must:

1. Have a generated `.cursor/rules/<name>.mdc` (run `node scripts/sync-rules.mjs` after editing `skills/**/SKILL.md`)
2. Appear in the top-level `README.md` with the name linked to `.cursor/rules/<name>.mdc`

Rules in `personal/` and `deprecated/` must not appear in the top-level `README.md`.

Each bucket folder has a `README.md` that lists every promoted rule with a one-line description, linked to `.cursor/rules/<name>.mdc`.

Bundled reference markdown and scripts stay in `skills/<bucket>/<name>/`. Rules link to those paths from the repo root.
