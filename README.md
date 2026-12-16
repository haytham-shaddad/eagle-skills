# eagle-skills

These are Haytham Shaddad's agent skills for planning, placing, and reviewing code changes. The repository is one plugin, `eagle`, for Claude Code and Codex. Each skill is a folder under `plugins/eagle/skills`.

Haytham means young eagle. These skills set the goal from altitude and choose the hunts, and they leave the flying to pstack and the harness.

## What each skill decides

Three of the skills cover one change from plan to merge, and each one answers a different question. `full-review` gives each configured app the same reviews in parallel and sends all findings to `earn-its-hold` once. `haytham-mode` records how Haytham works.

| Skill | Question it answers | Run it |
|---|---|---|
| [`find-the-wheel`](plugins/eagle/skills/find-the-wheel/SKILL.md) | What already exists for this need, in the problem and in the solution? | Before a decision record, design, plan, or work item for a feature, including a plan that changes a feature's decision record, and before carrying features over from another system. |
| [`earn-its-place`](plugins/eagle/skills/earn-its-place/SKILL.md) | Is this part of the plan worth building now? | Before code is written, on a plan that has design choices. |
| [`find-its-shape`](plugins/eagle/skills/find-its-shape/SKILL.md) | Where does this change belong, and what should it be called? | When a change places a responsibility, shapes a type, or names something. |
| [`ask-the-gang`](plugins/eagle/skills/ask-the-gang/SKILL.md) | What do 16 authors, from Fowler, Martin, and Ousterhout to Seemann, Noback, and Skeet, each say about the parts of this pattern? | When you ask for a quad table on the types, functions, and names of a pattern's parts, such as a Mediator handler with its request and response. The answers are the columns, and each author is a bullet that cites a checked position, or is listed with no stated position. A bundled Python script finds the positions. No file changes, and it does not choose the design. |
| [`find-its-tests`](plugins/eagle/skills/find-its-tests/SKILL.md) | Which few tests does this change need? | Before writing tests for a story or slice, or when reviewing a change's tests. Follows the EXACT method and leaves out minor cases. |
| [`vibe-it-fast`](plugins/eagle/skills/vibe-it-fast/SKILL.md) | What will this code look like, before it is written? | When you ask for a sketch, a call site, signatures, or pseudo-code. One agent, no file changes. |
| [`stub-it-fast`](plugins/eagle/skills/stub-it-fast/SKILL.md) | What is the skeleton of this change, in code that compiles? | When you ask for a skeleton or stubs before implementation. It writes the tests that `find-its-tests` keeps and the types and calls that make them compile, with bodies that throw a not-implemented error. The build passes, the new tests fail, and nothing is committed. You can implement the stubs yourself, and it then checks your work against the tests and the skeleton. |
| [`see-it-first`](plugins/eagle/skills/see-it-first/SKILL.md) | What will this screen look like, before it is built? | When you ask for a mockup, a UI prototype, or look-and-feel options. The options go on a Design canvas and load the app's own compiled styles. No app file changes. |
| [`bot-scout`](plugins/eagle/skills/bot-scout/SKILL.md) | Which cleanups belong in this change? | When you invoke it on a working change. It cleans the code the change edits. It goes further only for cleanups of cost S that move toward a cited precedent or only delete code, and it offers the rest. Code only, in the same commit or pull request. |
| [`pace-it-safe`](plugins/eagle/skills/pace-it-safe/SKILL.md) | How far may the agent go on this go-ahead? | When you approve work or leave a run unattended. It also holds the rule for when the agent asks and when it acts. |
| [`draw-it-clear`](plugins/eagle/skills/draw-it-clear/SKILL.md) | Which view lets the reader decide from the screen? | When you ask for a diagram, a C4 model, a state machine, a call tree, a file tree, a big picture, or a feature, architecture, slice, and review guide for a branch. A guide or a large view is one interactive page, built from a data file. |
| [`earn-its-hold`](plugins/eagle/skills/earn-its-hold/SKILL.md) | Does this review finding block the merge? | After a review, to sort findings into blockers, suggestions, follow-ups, and accepted tradeoffs. |
| [`full-review`](plugins/eagle/skills/full-review/SKILL.md) | Does the change meet repository rules and requirements? Can it be simpler? What failures can reviewers reproduce? | Review a PR, branch, or commit range on Claude Code or Codex. By default, each app reviews correctness, standards, and requirements and applies both structural skills in one read-only call. `pstack:interrogate` runs separately. If no adversary completes, the verdict is incomplete. Claude security review is opt-in. |
| [`haytham-mode`](plugins/eagle/skills/haytham-mode/SKILL.md) | How does Haytham want the agent to work? | On every turn, loaded by his personal standing instructions. It runs beside `pstack:poteto-mode` and says when each skill here runs in a pstack workflow. |
| [`principle-release-type`](plugins/eagle/skills/principle-release-type/SKILL.md) | Is this release a Preview or GA, and what does that change? | Read by `earn-its-place` and `earn-its-hold`. It is a principle in pstack's form: one short rule with one home. |
| [`principle-cost-of-change`](plugins/eagle/skills/principle-cost-of-change/SKILL.md) | How large is this change, and can it be undone? | Read by `earn-its-place`, `earn-its-hold`, and `find-its-shape`. It holds the S, M, and L sizes and the one-way door. |

The three skills share these rules:

- **Release type.** `earn-its-place` and `earn-its-hold` ask whether the change is a Preview or GA. A release that nobody declared counts as GA.
- **Cost of change.** `earn-its-place`, `earn-its-hold`, and `find-its-shape` take the sizes and the one-way door from `principle-cost-of-change`.
- **Placement test.** `find-its-shape` owns the test, and the other two use it. Each responsibility needs one home, each fact one definition, and each home one reason to change.
- **Precedent rule.** In `earn-its-hold`, code that teaches a bad shape to other developers and agents blocks the merge. It can be deferred only with the owner's acceptance, a fence, and a scheduled fix.

Each rule in these three skills is tied to its source. To see why a rule exists, read the skill's `references/grounding.md`. Some sources are records in the owner's working notes, which are not in this repository. `plugins/eagle/skills/earn-its-place/evals/cases.md` holds the regression cases that a blind dry run must still pass after an edit.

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

1. Read the skill's `references/grounding.md` before you change a rule.
2. Make the edit in the clone, not in an installed copy.
3. Run a blind dry run of the affected cases with a model that has not seen the edit.
4. Record the result and the source of the new rule in `grounding.md`.
5. Commit the change. An install from GitHub receives it at its next plugin update.
