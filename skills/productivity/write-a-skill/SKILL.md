---
name: write-a-skill
description: 创建结构清晰、支持渐进披露与打包资源的 Cursor 规则（.mdc）。适用于用户要编写、新建 Cursor 规则或 skill 时。
---

# Writing Cursor Rules

## Process

1. **Gather requirements** — ask the user about:
   - What task or domain the rule covers
   - Specific use cases and trigger phrases
   - Whether it needs scripts (hooks, validators) or instructions only
   - File globs if the rule should apply only to certain paths

2. **Draft the rule** — create:
   - `.cursor/rules/rule-name.mdc` with YAML frontmatter
   - Extra reference markdown under `skills/{bucket}/{name}/` if content exceeds ~100 lines
   - Scripts under `skills/.../scripts/` or `.cursor/hooks/` when needed

3. **Review with user** — present the draft and confirm coverage and clarity.

4. **Sync** — if this repo also keeps `skills/**/SKILL.md` as source, run `node scripts/sync-rules.mjs` after editing.

## Rule structure

```
.cursor/rules/
  my-rule.mdc              # Main rule (required for Cursor)

skills/{bucket}/my-rule/   # Optional bundled references
  extra.md
  scripts/
    helper.sh
```

## .mdc template

```markdown
---
description: 规则做什么。适用于 [具体触发场景] 时。
alwaysApply: false
globs: **/*.ts
---

# Rule Title

## Workflows

[Step-by-step guidance]
```

| Field | When to set |
|-------|-------------|
| `alwaysApply: true` | Universal standards (rare; keep rules short) |
| `alwaysApply: false` | Workflow rules the user @-mentions or the agent picks by description |
| `globs` | Only when the rule should attach to matching files |

## Description requirements

The `description` is what Cursor uses to surface the rule. Write in third person:

1. First sentence: what the rule does
2. Second sentence: `Use when ...` with concrete triggers

**Good**:

```
Test-driven development with red-green-refactor. Use when user asks for TDD, test-first development, or red-green-refactor.
```

**Bad**:

```
Helps with tests.
```

## When to add scripts

- Deterministic checks (validators, formatters)
- Cursor hooks (`beforeShellExecution`, `preToolUse`, etc.) — see `git-guardrails-cursor` rule

## When to split files

- Main rule body over ~100 lines
- Distinct reference domains
- Rarely used advanced sections

Link from the rule using repo-root paths, e.g. `skills/engineering/tdd/tests.md`.

## Review checklist

- [ ] `description` includes triggers
- [ ] Rule body under ~500 lines (prefer shorter)
- [ ] `alwaysApply` and `globs` set intentionally
- [ ] Concrete examples where helpful
- [ ] Reference links one level deep from bundled docs
