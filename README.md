# eagle-skills

These are Haytham Shaddad's agent skills for planning, placing, and reviewing code changes. The repository is one plugin, `eagle`, for Claude Code and Codex. Each skill is a folder under `plugins/eagle/skills`.

The skills require [Open Pstack](https://github.com/ericlitman/open-pstack), and full reviews use [code-review-tools](https://github.com/intercom/2x-skills/tree/main/plugins/code-review-tools). See [Requirements](#requirements). The principles capture Haytham’s preferences when reasonable engineers might choose differently.

## Start here

First [install the plugin](#install-the-plugin) and add its two setup lines to your global instructions file, because no host applies the stages by default. Then three requests cover daily work:

| Type this | What happens |
|---|---|
| `Build PBI 970` or `Fix bug 966` | The agent takes the item through every stage below that applies |
| `Review Lina's PR 71 and draft comments` | An independent review of the PR. Nothing is posted until you say yes to each comment |
| `workshop-mode design 970` | One stage with its review, then it stops and gives you the request for the next stage. Use any stage name from the table below, such as `workshop-mode review 970`. In plain words, `Develop PBI 970` or `Review PBI 970` also runs only its stage |

It asks you about unclear criteria and product choices as they come up, and before it starts when the instructions it gets forbid a step it needs, such as starting its reviewer session. At the end you get one numbered list of what is left to approve, such as the push and the PR. Answer it with the numbers, for example "1a, 2-4". The same message says which required skills ran, were skipped or were replaced, with the reason for each that didn't run as named. Nothing is pushed, posted, merged or changed on the board before you answer, and naming a stage approves none of it, not even `workshop-mode ship 970`.

"You" is whoever made the request. If that isn't the Product Owner, check unclear criteria with them.

| Stage | Trigger | Developer session | Reviewer session | Ends with |
|---|---|---|---|---|
| Clarify | You name a work item or an idea | Looks for existing solutions and settles unclear criteria with you: `find-the-wheel`, `find-its-rules` | None. Your answers are the check | Agreed rules with examples |
| Design | The change has a design choice | Works out the plan with `pave-the-road`, which calls `find-the-wheel` for open design choices and `find-its-shape` for placement and names. Shows you options when a screen's layout is open: `see-it-first`. Then adds the test list: `find-its-tests` | Challenges the scope, then the plan: `earn-its-place`, `pstack:interrogate` | A reviewed plan and no code |
| Develop | The plan is reviewed, or the change needs none | Writes the code and tests: `find-its-tests` | Checks each change before it is committed: `drift-review` | Local commits |
| Review | The item's code is committed | Simplifies the finished change: `finish-it-right` | Reviews all of it once: `full-review` | The cleanup committed and a verdict on the whole change, before any PR |
| Validate | The review found no blocker | Tries the behavior where users meet it, and compares a screen with the layout you picked or described | Walks you through the change, if you ask: `review-desk` | What was observed |
| Ship | The feature works as asked | Tidies the unpushed commits and drafts the PR so it is easy to review: `pstack:make-pr-easy-to-review`. Follows the repository's issue tracker, or asks you what to do when the repository's instructions don't say. Sends you the list, then runs only what you approve | Confirms its verdict still holds for the commit that will be pushed | What was pushed, opened, merged or changed on the board, and what still waits |

*Trigger* says when a stage usually starts. The two sessions are both agents. The reviewer never sees how the work was done.

## What each skill decides

Start at the requested step. Use [Eyes on the prize](plugins/eagle/skills/principle-eyes-on-the-prize/SKILL.md) throughout the work.

- **Planning** — What could we leave out and still deliver the outcome?
- **Drift review** — What have we learned that changes the approach?
- **Before the full review** — What can we now remove, share or finish properly?
- **When you ask for a revisit** — What does this work rest on, does each part still hold, and what would we decide now?

These questions belong in the work already underway. A review stays read-only, except that the Review stage first commits the agent's cleanup of its own work. Use `full-review` once on completed product code, or when you ask for one.

For a single question about a library, abstraction, convention, example, or open design choice, use the [bounded lookup](plugins/eagle/skills/find-the-wheel/SKILL.md#bounded-lookup) in `find-the-wheel`. Save the full survey for feature discovery and prior art.

| Skill | Question it answers | Run it |
|---|---|---|
| [`pave-the-road`](plugins/eagle/skills/pave-the-road/SKILL.md) | What should we build first and how will we check it? | At the start of work or when a design assumption fails. |
| [`drift-review`](plugins/eagle/skills/drift-review/SKILL.md) | Would the next step repeat a mistake? | Before committing, or before reusing uncommitted design or code. By default each Claude or Codex app reviews the same slice, including uncommitted work, in one read-only call. Name reviewers to override that selection or request a local-only check. |
| [`finish-it-right`](plugins/eagle/skills/finish-it-right/SKILL.md) | With what we know now, can we simplify the finished change without changing its behavior? | Once the implementation passes its checks, before handoff or final review. It covers code, tests, configuration, dependencies, docs and skills, and reports larger redesigns as follow-ups. |
| [`connect-the-dots`](plugins/eagle/skills/connect-the-dots/SKILL.md) | What does this work rest on, does each part still hold, and what would we decide now? | Only when you ask, on a whole item or one step and everything before it. A fresh agent that never saw the work rebuilds it from the raw sources, checks every assumption and constraint, and tests the doubtful ones. When you ask, or when doubt that could change the step remains, a separate agent redoes that step blind, and each version's tests run against the other. Otherwise the report says why no redo ran. Each decision gets one outcome: held, enhance, should have or unknown. Fixes in the agent's own unpublished work go back to it, the rest become follow-ups with their cost, and lessons are recorded for the next plan. The redo never replaces the original, and the skill edits no code. |
| [`find-the-wheel`](plugins/eagle/skills/find-the-wheel/SKILL.md) | What already exists for this need, in the problem and in the solution? | Before a decision record, design, plan, or work item for a feature, including a plan that changes a feature's decision record, and before carrying features over from another system. |
| [`earn-its-place`](plugins/eagle/skills/earn-its-place/SKILL.md) | Is this part of the plan worth building now? | Before code is written, on a plan that has design choices. |
| [`find-its-shape`](plugins/eagle/skills/find-its-shape/SKILL.md) | Where does this change belong, and what should it be called? | When a change places a responsibility, shapes a type, or names something. |
| [`ask-the-falcon`](plugins/eagle/skills/ask-the-falcon/SKILL.md) | Which type, function or name fits, when conventions and precedents leave the choice open? | When you ask for design advice, and before a consequential type, function or name is settled. It gives one recommendation, the strongest objection, the other edits and the fact that would change the answer. Its guide has 60 topics, names the schools of thought that differ, and names no author. Read only. |
| [`find-its-rules`](plugins/eagle/skills/find-its-rules/SKILL.md) | What does this story mean, and which examples settle it? | Before design, when a story lacks a rule or an expected result, or when you want to work out acceptance criteria together. |
| [`find-its-tests`](plugins/eagle/skills/find-its-tests/SKILL.md) | Which few tests does this change need? | Before writing tests for a story or slice, or when reviewing a change's tests. Leaves out minor cases, then writes the tests one at a time. When the code is done, a mutation tool such as Stryker.NET looks for breaks in the changed code that no test catches. Ask to check every step, and it stops after each test's first run and after each refactoring. |
| [`vibe-it-fast`](plugins/eagle/skills/vibe-it-fast/SKILL.md) | What will this code look like, before it is written? | When you ask for a sketch, a call site, signatures, or pseudo-code. One agent, no file changes. |
| [`stub-it-fast`](plugins/eagle/skills/stub-it-fast/SKILL.md) | What is the skeleton of this change, in code that compiles? | When you ask for a skeleton or stubs before implementation. It writes the tests that `find-its-tests` keeps and the types and calls that make them compile, with bodies that throw a not-implemented error. The build passes, the new tests fail, and nothing is committed. You can implement the stubs yourself, and it then checks your work against the tests and the skeleton. |
| [`see-it-first`](plugins/eagle/skills/see-it-first/SKILL.md) | What will this screen look like, before it is built? | When you ask for a mockup, a UI prototype, or look-and-feel options, and in `workshop-mode`'s Design stage when a screen's layout is open. The options go on a Design canvas and load the app's own compiled styles. No app file changes. |
| [`pace-it-safe`](plugins/eagle/skills/pace-it-safe/SKILL.md) | How far may the agent go on this go-ahead? | For any delivery work: when you approve work, before unrequested work, or when you leave a run unattended. It sets run limits and applies the decision rules below. |
| [`design-desk`](plugins/eagle/skills/design-desk/SKILL.md) | Which names and design choices should we keep? | For linked alternatives or a requested canvas. Review a caller, compare vocabulary and hand approved choices to another agent. |
| [`draw-it-clear`](plugins/eagle/skills/draw-it-clear/SKILL.md) | Which view lets the reader decide from the screen? | When you ask for a diagram, a C4 model, a state machine, a call tree, a file tree, a big picture, or a feature, architecture, slice, and reading-order guide for a branch. A guide or a large view is one interactive page, built from a data file. It also renders `review-desk` pages. |
| [`review-desk`](plugins/eagle/skills/review-desk/SKILL.md) | Which claims in this change should I challenge, and how? | When you ask for a guided or structured PR review. Each check opens with a question worth debating, then gives hints and an assessment alongside the evidence and a concrete way to test it. The review record separates proposed checks from observed results. It recommends what to check next and explains what would change the recommendation. It grants no approval. |
| [`earn-its-hold`](plugins/eagle/skills/earn-its-hold/SKILL.md) | Does this review finding block the merge? | After a review, to sort findings into blockers, suggestions, follow-ups, and accepted tradeoffs. |
| [`full-review`](plugins/eagle/skills/full-review/SKILL.md) | Does the change meet repository rules and requirements? Can it be simpler? What failures can reviewers reproduce? | Review a PR, branch, or commit range and verify acceptance criteria against the pinned head. By default, each app reviews correctness, standards, and requirements and applies both structural skills in one read-only call. `pstack:interrogate` runs separately. If no adversary completes, the verdict is incomplete. Claude security review is opt-in. |
| [`workshop-mode`](plugins/eagle/skills/workshop-mode/SKILL.md) | How does the agent carry work through the delivery cycle as the developer's assistant? | On every turn, loaded by standing instructions. It carries one work item or a group through the six stages in [Start here](#start-here), and helps you review a teammate's PR, posting a comment only after your yes to it and voting only with your approval. It loads `pstack:poteto-mode` and `pace-it-safe`, routes each stage to the skills here, gives each item one session that does the work and one that reviews it, and stops only for the owner's decisions. To go one stage at a time, name the stage and the item, such as `workshop-mode design 970`. It runs that stage with its review, stops, and gives you the request for the next one. |

`design-desk`, `review-desk` and `draw-it-clear` are separate entry points. They share one theme and the [presentation guidance](plugins/eagle/shared/presentation.md), which routes each request by what the reader wants.

`find-its-rules` and `find-its-tests` adapt [EXACT Coding](https://github.com/marcoemrich/EXACT-Coding) by Marco Emrich and Ferdi Ade.

## Shared principles

Eagle follows pstack's convention for principles. Workflows read the relevant rule when they face its decision. Principles have no separate command.

| Principle | Decision |
|---|---|
| [One place for each thing, one thing in each place](plugins/eagle/skills/principle-one-home/SKILL.md) | Does this responsibility or fact belong here, even when its peers do the same? |
| [Eyes on the prize](plugins/eagle/skills/principle-eyes-on-the-prize/SKILL.md) | What will the user see when this succeeds, and how will we prove it? |

### Shared rules and definitions

| Rule | Decision |
|---|---|
| [Decision ownership](plugins/eagle/skills/principle-decision-ownership/SKILL.md) | Which decisions stay with the owner, and what does the agent act on and report? |
| [Audience awareness](plugins/eagle/skills/principle-audience-awareness/SKILL.md) | What does this reader need to know, in which words, what might they infer and what may they see? |
| [Evidence](plugins/eagle/skills/principle-evidence/SKILL.md) | What does the evidence establish, and when can it be reused? |
| [Follow precedent](plugins/eagle/skills/principle-follow-precedent/SKILL.md) | Which example should guide a name or implementation when peers disagree? |
| [Precedent risk](plugins/eagle/skills/principle-precedent-risk/SKILL.md) | Could a defect become a harmful example? What should a fence say? |
| [Regret and wow](plugins/eagle/skills/principle-regret-and-wow/SKILL.md) | Of the options for a design choice, name or placement, which would someone regret, and which would make them say "of course"? |
| [Reopen condition](plugins/eagle/skills/principle-reopen-condition/SKILL.md) | What would make a rejected or deferred option worth another look, and when does a settled choice reopen? |
| [Cheapest disproof](plugins/eagle/skills/principle-cheapest-disproof/SKILL.md) | Before a commitment that is costly to undo, which cheap check could prove us wrong? |
| [Release type](plugins/eagle/skills/principle-release-type/SKILL.md) | Is this a Preview or GA, and what can wait until GA? |
| [Cost of change](plugins/eagle/skills/principle-cost-of-change/SKILL.md) | How large is the change, and what becomes irreversible? |

`find-its-shape` recommends a fit. `earn-its-place` decides what belongs in the plan. `earn-its-hold` decides what blocks a merge. For rule sources, follow the links in the principles or the corresponding workflow’s `references/grounding.md`.

## Requirements

Eagle calls skills from two other plugins. Install them before this one.

| Plugin | Source | Needed for | Eagle uses |
|---|---|---|---|
| [Open Pstack](https://github.com/ericlitman/open-pstack) (`pstack`) | Eric Litman's port of [Lauren Tan's pstack](https://github.com/cursor/plugins/tree/main/pstack) to Claude Code and Codex | Every workflow. `workshop-mode` loads `pstack:poteto-mode`, and reviews launch their lanes through its provider dispatch | `poteto-mode`, `interrogate`, `architect`, `deslop`, `no-comments`, `tdd`, `make-pr-easy-to-review`, `create-verification-skill`, `show-me-your-work`, `thermo-nuclear-code-quality-review`, `unslop`, `technical-writing`, `reflect` and its principles |
| [code-review-tools](https://github.com/intercom/2x-skills/tree/main/plugins/code-review-tools) | Intercom's [fin-2x](https://github.com/intercom/2x-skills) marketplace | The Structural review check in `drift-review` and `full-review`, which `full-review` runs by default | `thermo-nuclear-code-review` |

- **Install one pstack.** Lauren's `pstack@cursor-plugins` and Open Pstack both use the `pstack:` prefix, so Claude Code should have only one. Open Pstack is the one that also runs in Codex.
- **Install code-review-tools as a plugin.** Eagle calls it as `code-review-tools:thermo-nuclear-code-review`, and only the plugin gives the skill that prefix. A standalone copy from `npx skills` doesn't. Without the plugin, request Standards or Requirements alone.
- **Full review.** Configure Claude, Codex, or both in pstack's `interrogate reviewers` panel with `/setup-pstack`.
- **Claude's Design canvas.** `see-it-first` puts its options there.

## Install the plugin

On Claude Code:

```bash
claude plugin marketplace add ericlitman/open-pstack
claude plugin install pstack@open-pstack
claude plugin marketplace add intercom/2x-skills
claude plugin install code-review-tools@fin-2x
claude plugin marketplace add haytham-shaddad/eagle-skills
claude plugin install eagle@eagle-skills
```

On Codex:

```bash
codex plugin marketplace add ericlitman/open-pstack --ref main
codex plugin add pstack@open-pstack
codex plugin marketplace add intercom/2x-skills
codex plugin add code-review-tools@fin-2x
codex plugin marketplace add haytham-shaddad/eagle-skills
codex plugin add eagle@eagle-skills
```

Open Pstack's [README](https://github.com/ericlitman/open-pstack#readme) lists what it needs for its default three-model review, such as Bun and the other providers' command-line tools, and the Codex setting for subagents.

Claude Code names each skill with the plugin's prefix, for example `eagle:earn-its-place`.

To use the workflow by default, add this to your global instructions. On Amp, drop the plugin prefixes.

```markdown
For software delivery, load `eagle:workshop-mode` and `pstack:poteto-mode`
before the first step and apply them on every turn. Load both again after compaction.
```

## Change a rule

To work on the skills, clone the repository and add the clone as the marketplace, for example `claude plugin marketplace add ./eagle-skills`. Claude Code then loads the plugin from the clone at each session start, so an edit needs no install step. Run `git config core.hooksPath .githooks` once in the clone, so that `scripts/check-skill-steps.mjs` runs before each commit.

1. Before changing a rule, read the skill's `references/grounding.md` or the source records linked from the principle.
2. Before adding a rule to a skill, search the other skills for the same rule or a reference to it. When a second skill applies the rule, put it in a principle and link the principle from both. The commit check fails when one skill cites another skill's step or rule. List the reference in `scripts/cross-skill-steps.txt` with its reason only when the citing skill hands work off to that step or reuses its output.
3. Make the edit in the clone, not in an installed copy.
4. Run the affected cases with a fresh model that has not seen the edit or expected answers. Check that the results match. Keep earlier boundary cases when clarifying inputs.
5. Record the result and the source of the new rule in `grounding.md`. Lessons about a skill's decisions, such as those `connect-the-dots` records, also go in that skill's `grounding.md`.
6. Commit the change. An install from GitHub receives it at its next plugin update.
