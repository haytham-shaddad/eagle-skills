# eagle-skills

These are Haytham Shaddad's agent skills for planning, placing, and reviewing code changes. The repository is one plugin, `eagle`, for Claude Code and Codex. Each skill is a folder under `plugins/eagle/skills`.

Use the skills independently or with pstack. The principles capture Haytham’s preferences when reasonable engineers might choose differently.

## What each skill decides

Start at the requested step. Use [Eyes on the prize](plugins/eagle/skills/principle-eyes-on-the-prize/SKILL.md) throughout the work.

- **Planning** — What could we leave out and still deliver the outcome?
- **Drift review** — What have we learned that changes the approach?
- **Before handoff** — What can we now remove, share or finish properly?

These questions belong in the work already underway. A review stays read-only. Use `full-review` for an agreed final assessment.

For a single question about a library, abstraction, convention, or example, [look for an existing solution](plugins/eagle/skills/principle-dont-reinvent-the-wheel/SKILL.md). Save the full survey for feature discovery and prior art.

| Skill | Question it answers | Run it |
|---|---|---|
| [`pave-the-road`](plugins/eagle/skills/pave-the-road/SKILL.md) | What should we build first and how will we check it? | At the start of work or when a design assumption fails. |
| [`drift-review`](plugins/eagle/skills/drift-review/SKILL.md) | Would the next step repeat a mistake? | Before repeating a pattern or after a significant change. By default each Claude or Codex app reviews the same slice, including uncommitted work, in one read-only call. Name reviewers to override that selection or request a local-only check. |
| [`finish-it-right`](plugins/eagle/skills/finish-it-right/SKILL.md) | With what we know now, can we simplify the finished change without changing its behavior? | Once the implementation passes its checks, before handoff or final review. It covers code, tests, configuration, dependencies, docs and skills, and reports larger redesigns as follow-ups. |
| [`find-the-wheel`](plugins/eagle/skills/find-the-wheel/SKILL.md) | What already exists for this need, in the problem and in the solution? | Before a decision record, design, plan, or work item for a feature, including a plan that changes a feature's decision record, and before carrying features over from another system. |
| [`earn-its-place`](plugins/eagle/skills/earn-its-place/SKILL.md) | Is this part of the plan worth building now? | Before code is written, on a plan that has design choices. |
| [`find-its-shape`](plugins/eagle/skills/find-its-shape/SKILL.md) | Where does this change belong, and what should it be called? | When a change places a responsibility, shapes a type, or names something. |
| [`ask-the-wise`](plugins/eagle/skills/ask-the-wise/SKILL.md) | Which design fits this code, what alternatives matter, and what would change the recommendation? | Ask directly about types, functions, or names. Planning and review [consult once](plugins/eagle/skills/ask-the-wise/references/when-to-consult.md) for consequential questions that remain open after the design settles. Advice cites the same positions as the full comparison. |
| [`ask-the-gang`](plugins/eagle/skills/ask-the-gang/SKILL.md) | Where do the 16 authors agree or disagree on each part of this pattern? | Select `eagle:ask-the-gang` explicitly in Codex or run `/eagle:ask-the-gang` in Claude Code. The full quad table accounts for every author, including those with no stated position. |
| [`find-its-tests`](plugins/eagle/skills/find-its-tests/SKILL.md) | Which few tests does this change need? | Before writing tests for a story or slice, or when reviewing a change's tests. Follows the EXACT method and leaves out minor cases. |
| [`vibe-it-fast`](plugins/eagle/skills/vibe-it-fast/SKILL.md) | What will this code look like, before it is written? | When you ask for a sketch, a call site, signatures, or pseudo-code. One agent, no file changes. |
| [`stub-it-fast`](plugins/eagle/skills/stub-it-fast/SKILL.md) | What is the skeleton of this change, in code that compiles? | When you ask for a skeleton or stubs before implementation. It writes the tests that `find-its-tests` keeps and the types and calls that make them compile, with bodies that throw a not-implemented error. The build passes, the new tests fail, and nothing is committed. You can implement the stubs yourself, and it then checks your work against the tests and the skeleton. |
| [`see-it-first`](plugins/eagle/skills/see-it-first/SKILL.md) | What will this screen look like, before it is built? | When you ask for a mockup, a UI prototype, or look-and-feel options. The options go on a Design canvas and load the app's own compiled styles. No app file changes. |
| [`pace-it-safe`](plugins/eagle/skills/pace-it-safe/SKILL.md) | How far may the agent go on this go-ahead? | When you approve work or leave a run unattended. It sets run limits and applies the decision rules below. |
| [`design-desk`](plugins/eagle/skills/design-desk/SKILL.md) | Which names and design choices should we keep? | For linked alternatives or a requested canvas. Review a caller, compare vocabulary and hand approved choices to another agent. |
| [`draw-it-clear`](plugins/eagle/skills/draw-it-clear/SKILL.md) | Which view lets the reader decide from the screen? | When you ask for a diagram, a C4 model, a state machine, a call tree, a file tree, a big picture, or a feature, architecture, slice, and reading-order guide for a branch. A guide or a large view is one interactive page, built from a data file. It also renders `review-desk` pages. |
| [`review-desk`](plugins/eagle/skills/review-desk/SKILL.md) | Which claims in this change should I challenge, and how? | When you ask for a guided or structured PR review. Each check opens with a question worth debating, then gives hints and an assessment alongside the evidence and a concrete way to test it. The review record separates proposed checks from observed results. It recommends what to check next and explains what would change the recommendation. It grants no approval. |
| [`earn-its-hold`](plugins/eagle/skills/earn-its-hold/SKILL.md) | Does this review finding block the merge? | After a review, to sort findings into blockers, suggestions, follow-ups, and accepted tradeoffs. |
| [`full-review`](plugins/eagle/skills/full-review/SKILL.md) | Does the change meet repository rules and requirements? Can it be simpler? What failures can reviewers reproduce? | Review a PR, branch, or commit range and verify acceptance criteria against the pinned head. By default, each app reviews correctness, standards, and requirements and applies both structural skills in one read-only call. `pstack:interrogate` runs separately. If no adversary completes, the verdict is incomplete. Claude security review is opt-in. |
| [`haytham-mode`](plugins/eagle/skills/haytham-mode/SKILL.md) | How does Haytham want the agent to work? | On every turn, loaded by his personal standing instructions. It runs beside `pstack:poteto-mode` and says when each skill here runs in a pstack workflow. |

`design-desk`, `review-desk` and `draw-it-clear` are separate entry points. They share one theme and the [presentation guidance](plugins/eagle/shared/presentation.md), which routes each request by what the reader wants.

## Shared principles

Eagle follows pstack's convention for principles. Workflows read the relevant rule when they face its decision. Principles have no separate command.

| Principle | Decision |
|---|---|
| [Don't reinvent the wheel](plugins/eagle/skills/principle-dont-reinvent-the-wheel/SKILL.md) | What already exists that we can reuse? |
| [KISS](plugins/eagle/skills/principle-kiss/SKILL.md) | Which option is easiest to understand, use, change, and verify? |
| [One place for each thing, one thing in each place](plugins/eagle/skills/principle-one-home/SKILL.md) | Does this responsibility or fact belong here, even when its peers do the same? |
| [Eyes on the prize](plugins/eagle/skills/principle-eyes-on-the-prize/SKILL.md) | What will the user see when this succeeds, and how will we prove it? |

### Shared rules and definitions

| Rule | Decision |
|---|---|
| [Decision ownership](plugins/eagle/skills/principle-decision-ownership/SKILL.md) | What can the agent do within approval, and which choices go to the owner? |
| [Audience awareness](plugins/eagle/skills/principle-audience-awareness/SKILL.md) | What does this reader need to know, what might they infer and what may they see? |
| [Domain language](plugins/eagle/skills/principle-domain-language/SKILL.md) | Which words describe the outcome precisely for this reader? |
| [Guided discussion](plugins/eagle/skills/principle-guided-discussion/SKILL.md) | What would distinguish the alternatives, and which evidence supports the recommendation? |
| [Evidence](plugins/eagle/skills/principle-evidence/SKILL.md) | What does the evidence establish, and when can it be reused? |
| [Follow precedent](plugins/eagle/skills/principle-follow-precedent/SKILL.md) | Which example should guide a name or implementation when peers disagree? |
| [Precedent risk](plugins/eagle/skills/principle-precedent-risk/SKILL.md) | Could a defect become a harmful example? What should a fence say? |
| [Release type](plugins/eagle/skills/principle-release-type/SKILL.md) | Is this a Preview or GA, and what can wait until GA? |
| [Cost of change](plugins/eagle/skills/principle-cost-of-change/SKILL.md) | How large is the change, and what becomes irreversible? |

`find-its-shape` recommends a fit. `earn-its-place` decides what belongs in the plan. `earn-its-hold` decides what blocks a merge. For rule sources, follow the links in the principles or the corresponding workflow’s `references/grounding.md`.

## Requirements

- **pstack.** The skills run inside pstack's workflows and call its skills by name, such as `pstack:architect` and `pstack:deslop`. Install pstack first.
- **Full review.** Configure Claude, Codex, or both in pstack's `interrogate reviewers` panel. The default structural checks also require `code-review-tools`. You can request Standards or Requirements alone without that plugin.
- **Claude's Design canvas.** `see-it-first` puts its options there.

## Install the plugin

On Claude Code:

```bash
claude plugin marketplace add haytham-shaddad/eagle-skills
claude plugin install eagle@eagle-skills
```

On Codex:

```bash
codex plugin marketplace add haytham-shaddad/eagle-skills
codex plugin add eagle@eagle-skills
```

Claude Code names each skill with the plugin's prefix, for example `eagle:earn-its-place`.

`haytham-mode` holds Haytham's own preferences, and no host applies it by default. To apply it on every turn, name it in your global instructions file, and change the preferences that differ from yours:

```markdown
Apply the `eagle:haytham-mode` skill from session start, and its relevant
preferences on every turn.
```

## Change a rule

To work on the skills, clone the repository and add the clone as the marketplace, for example `claude plugin marketplace add ./eagle-skills`. Claude Code then loads the plugin from the clone at each session start, so an edit needs no install step.

1. Before changing a rule, read the skill's `references/grounding.md` or the source records linked from the principle.
2. Make the edit in the clone, not in an installed copy.
3. Run the affected cases with a fresh model that has not seen the edit or expected answers. Check that the results match. Keep earlier boundary cases when clarifying inputs.
4. Record the result and the source of the new rule in `grounding.md`.
5. Commit the change. An install from GitHub receives it at its next plugin update.
