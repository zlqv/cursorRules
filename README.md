<p>
  <a href="https://www.aihero.dev/s/skills-newsletter">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://res.cloudinary.com/total-typescript/image/upload/v1777382277/skills-repo-dark_2x.png">
      <source media="(prefers-color-scheme: light)" srcset="https://res.cloudinary.com/total-typescript/image/upload/v1777382277/skill-repo-light_2x.png">
      <img alt="Skills" src="https://res.cloudinary.com/total-typescript/image/upload/v1777382277/skill-repo-light_2x.png" width="369">
    </picture>
  </a>
</p>

# Skills For Real Engineers

My agent skills that I use every day to do real engineering - not vibe coding.

Developing real applications is hard. Approaches like GSD, BMAD, and Spec-Kit try to help by owning the process. But while doing so, they take away your control and make bugs in the process hard to resolve.

These skills are designed to be small, easy to adapt, and composable. They work with any model. They're based on decades of engineering experience. Hack around with them. Make them your own. Enjoy.

If you want to keep up with changes to these skills, and any new ones I create, you can join ~60,000 other devs on my newsletter:

[Sign Up To The Newsletter](https://www.aihero.dev/s/skills-newsletter)

## Quickstart (Cursor)

### Use in one project

1. Copy or clone this repo, or copy `.cursor/rules/` into your project.
2. In Cursor, open **Rules** and confirm the `.mdc` files appear (project rules load from `.cursor/rules/` automatically).

### Use across all projects (symlinks)

From this repo:

```powershell
# Windows
.\scripts\link-rules.ps1
```

```bash
# macOS / Linux
chmod +x scripts/link-rules.sh && ./scripts/link-rules.sh
```

### First-time repo setup

1. In Cursor chat, @-mention **setup-matt-pocock-skills** (or ask the agent to apply that rule).
2. It will ask:
   - Which issue tracker you use (GitHub, local markdown, or other)
   - Your triage label vocabulary (for the **triage** rule)
   - Where domain docs (`CONTEXT.md`, ADRs) live
3. You are ready to use the other engineering rules.

### Editing rules in this repo

Source of truth for rule text: `skills/<bucket>/<name>/SKILL.md`. After edits, regenerate Cursor files:

```bash
node scripts/sync-rules.mjs
```

## Why These Skills Exist

I built these rules as a way to fix common failure modes I see with Cursor and other coding agents.

### #1: The Agent Didn't Do What I Want

> "No-one knows exactly what they want"
>
> David Thomas & Andrew Hunt, [The Pragmatic Programmer](https://www.amazon.co.uk/Pragmatic-Programmer-Anniversary-Journey-Mastery/dp/B0833F1T3V)

**The Problem**. The most common failure mode in software development is misalignment. You think the dev knows what you want. Then you see what they've built - and you realize it didn't understand you at all.

This is just the same in the AI age. There is a communication gap between you and the agent. The fix for this is a **grilling session** - getting the agent to ask you detailed questions about what you're building.

**The Fix** is to use:

- [**grill-me**](./.cursor/rules/grill-me.mdc) — for non-code uses
- [**grill-with-docs**](./.cursor/rules/grill-with-docs.mdc) — same as grill-me, but adds more goodies (see below)

These are my most popular skills. They help you align with the agent before you get started, and think deeply about the change you're making. Use them _every_ time you want to make a change.

### #2: The Agent Is Way Too Verbose

> With a ubiquitous language, conversations among developers and expressions of the code are all derived from the same domain model.
>
> Eric Evans, [Domain-Driven-Design](https://www.amazon.co.uk/Domain-Driven-Design-Tackling-Complexity-Software/dp/0321125215)

**The Problem**: At the start of a project, devs and the people they're building the software for (the domain experts) are usually speaking different languages.

I felt the same tension with my agents. Agents are usually dropped into a project and asked to figure out the jargon as they go. So they use 20 words where 1 will do.

**The Fix** for this is a shared language. It's a document that helps agents decode the jargon used in the project.

<details>
<summary>
Example
</summary>

Here's an example [`CONTEXT.md`](https://github.com/mattpocock/course-video-manager/blob/076a5a7a182db0fe1e62971dd7a68bcadf010f1c/CONTEXT.md), from my `course-video-manager` repo. Which one is easier to read?

- **BEFORE**: "There's a problem when a lesson inside a section of a course is made 'real' (i.e. given a spot in the file system)"
- **AFTER**: "There's a problem with the materialization cascade"

This concision pays off session after session.

</details>

This is built into [**grill-with-docs**](./.cursor/rules/grill-with-docs.mdc). It's a grilling session, but that helps you build a shared language with the AI, and document hard-to-explain decisions in ADR's.

It's hard to explain how powerful this is. It might be the single coolest technique in this repo. Try it, and see.

> [!TIP]
> A shared language has many other benefits than reducing verbosity:
>
> - **Variables, functions and files are named consistently**, using the shared language
> - As a result, the **codebase is easier to navigate** for the agent
> - The agent also **spends fewer tokens on thinking**, because it has access to a more concise language

### #3: The Code Doesn't Work

> "Always take small, deliberate steps. The rate of feedback is your speed limit. Never take on a task that’s too big."
>
> David Thomas & Andrew Hunt, [The Pragmatic Programmer](https://www.amazon.co.uk/Pragmatic-Programmer-Anniversary-Journey-Mastery/dp/B0833F1T3V)

**The Problem**: Let's say that you and the agent are aligned on what to build. What happens when the agent _still_ produces crap?

It's time to look at your feedback loops. Without feedback on how the code it produces actually runs, the agent will be flying blind.

**The Fix**: You need the usual tranche of feedback loops: static types, browser access, and automated tests.

For automated tests, a red-green-refactor loop is critical. This is where the agent writes a failing test first, then fixes the test. This helps give the agent a consistent level of feedback that results in far better code.

I've built a [**tdd**](./.cursor/rules/tdd.mdc) rule you can slot into any project. It encourages red-green-refactor and gives the agent plenty of guidance on what makes good and bad tests.

For debugging, I've also built a [**diagnose**](./.cursor/rules/diagnose.mdc) rule that wraps best debugging practices into a simple loop.

### #4: We Built A Ball Of Mud

> "Invest in the design of the system _every day_."
>
> Kent Beck, [Extreme Programming Explained](https://www.amazon.co.uk/Extreme-Programming-Explained-Embrace-Change/dp/0321278658)

> "The best modules are deep. They allow a lot of functionality to be accessed through a simple interface."
>
> John Ousterhout, [A Philosophy Of Software Design](https://www.amazon.co.uk/Philosophy-Software-Design-2nd/dp/173210221X)

**The Problem**: Most apps built with agents are complex and hard to change. Because agents can radically speed up coding, they also accelerate software entropy. Codebases get more complex at an unprecedented rate.

**The Fix** for this is a radical new approach to AI-powered development: caring about the design of the code.

This is built in to every layer of these skills:

- [**to-prd**](./.cursor/rules/to-prd.mdc) quizzes you about which modules you're touching before creating a PRD
- [**zoom-out**](./.cursor/rules/zoom-out.mdc) tells the agent to explain code in the context of the whole system

And crucially, [**improve-codebase-architecture**](./.cursor/rules/improve-codebase-architecture.mdc) helps you rescue a codebase that has become a ball of mud. I recommend applying it on your codebase once every few days.

### Summary

Software engineering fundamentals matter more than ever. These skills are my best effort at condensing these fundamentals into repeatable practices, to help you ship the best apps of your career. Enjoy.

## Reference

### Engineering

Skills I use daily for code work.

- **[diagnose](./.cursor/rules/diagnose.mdc)** — Disciplined diagnosis loop for hard bugs and performance regressions: reproduce → minimise → hypothesise → instrument → fix → regression-test.
- **[grill-with-docs](./.cursor/rules/grill-with-docs.mdc)** — Grilling session that challenges your plan against the existing domain model, sharpens terminology, and updates `CONTEXT.md` and ADRs inline.
- **[triage](./.cursor/rules/triage.mdc)** — Triage issues through a state machine of triage roles.
- **[improve-codebase-architecture](./.cursor/rules/improve-codebase-architecture.mdc)** — Find deepening opportunities in a codebase, informed by the domain language in `CONTEXT.md` and the decisions in `docs/adr/`.
- **[setup-matt-pocock-skills](./.cursor/rules/setup-matt-pocock-skills.mdc)** — Scaffold the per-repo config (issue tracker, triage label vocabulary, domain doc layout) that the other engineering rules consume. Run once per repo before using `to-issues`, `to-prd`, `triage`, `diagnose`, `tdd`, `improve-codebase-architecture`, or `zoom-out`.
- **[tdd](./.cursor/rules/tdd.mdc)** — Test-driven development with a red-green-refactor loop. Builds features or fixes bugs one vertical slice at a time.
- **[to-issues](./.cursor/rules/to-issues.mdc)** — Break any plan, spec, or PRD into independently-grabbable GitHub issues using vertical slices.
- **[to-prd](./.cursor/rules/to-prd.mdc)** — Turn the current conversation context into a PRD and submit it as a GitHub issue. No interview — just synthesizes what you've already discussed.
- **[zoom-out](./.cursor/rules/zoom-out.mdc)** — Tell the agent to zoom out and give broader context or a higher-level perspective on an unfamiliar section of code.

### Productivity

General workflow tools, not code-specific.

- **[caveman](./.cursor/rules/caveman.mdc)** — Ultra-compressed communication mode. Cuts token usage ~75% by dropping filler while keeping full technical accuracy.
- **[grill-me](./.cursor/rules/grill-me.mdc)** — Get relentlessly interviewed about a plan or design until every branch of the decision tree is resolved.
- **[write-a-skill](./.cursor/rules/write-a-skill.mdc)** — Create new Cursor rules with proper structure, progressive disclosure, and bundled resources.

### Misc

Tools I keep around but rarely use.

- **[git-guardrails-cursor](./.cursor/rules/git-guardrails-cursor.mdc)** — Set up Cursor hooks to block dangerous git commands (push, reset --hard, clean, etc.) before they run.
- **[migrate-to-shoehorn](./.cursor/rules/migrate-to-shoehorn.mdc)** — Migrate test files from `as` type assertions to @total-typescript/shoehorn.
- **[scaffold-exercises](./.cursor/rules/scaffold-exercises.mdc)** — Create exercise directory structures with sections, problems, solutions, and explainers.
- **[setup-pre-commit](./.cursor/rules/setup-pre-commit.mdc)** — Set up Husky pre-commit hooks with lint-staged, Prettier, type checking, and tests.
