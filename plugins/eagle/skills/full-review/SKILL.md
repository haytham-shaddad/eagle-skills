---
name: full-review
description: "Review one change against repository standards and requirements alongside independent code reviews. Triage the findings together with earn-its-hold. Use when asked for a full review, all reviews, or every review lane on a pull request, branch, or commit range. Works on Claude Code and Codex."
---

# Full review

Run several independent reviews of one change at the same time, then merge their findings into one triaged ledger. Each lane is read-only. The skill reports; it does not fix code, post comments, or vote.

## Lanes

| Lane | What it checks | How to run it |
|---|---|---|
| Standards | Violations of applicable repository rules | Independent reviewer, step 2 |
| Requirements | Requested behavior, unintended scope, and evidence for each example | Independent reviewer, step 2 |
| `code-review-tools:thermo-nuclear-code-review` | Structure and simplification | Skill, in a subagent |
| `pstack:thermo-nuclear-code-quality-review` | Structure and maintainability | Skill, in a subagent |
| `find-its-shape` | Placement and naming against precedents | Skill, in a subagent |
| `pstack:interrogate` | Failures that a run proves, from Claude and Codex adversaries | Skill, in a subagent. It starts its own adversaries through pstack provider dispatch. |
| Claude security review (opt-in) | Security issues | Shell command, step 3. Run it only when the user asks for it. |
| Codex review | Bugs found by reading the diff | Shell command, step 3 |

Run every lane except the opt-in security review unless the user names a subset. When the diff touches authentication, authorization, tenant isolation, secrets, or cryptography and the user has not asked for the security review, say so and offer it. A skill lane can use about 200k tokens, so name the cost when the user has not chosen the lanes.

## 1. Fix the scope

1. Pin the target and head commits. For a PR, use the reviewed iteration's target and source commits, including on a merged PR. For a branch, pin its target and tip. Review the diff from their merge base to the head. For an explicit range `A..B`, review A to B. Record both SHAs and the target branch.
2. Record the release type, Preview or GA, as `earn-its-hold` step 2 defines it. An undeclared release is GA.
3. Create a detached worktree at the head with `git worktree add --detach <path> <head>`. For Standards, Requirements, or both without other lanes, you can read the pinned objects with `git diff <base> <head>` and `git show <head>:<path>` instead. Never mix in working changes.
4. Create the output folder in the repository's location for temporary agent files, such as `.ai-team/<run>/` where the repository's instructions name it. Otherwise use the host's scratch folder.
5. Check that each selected adversarial lane can start, before any lane starts:

   | Lane | Check |
   |---|---|
   | `pstack:interrogate` | A scratch worktree at the head can be created the way `pstack:interrogate` creates its adversaries' worktrees, under the same approval. Remove it at once. |
   | Codex review | `codex --version` succeeds, and the host's approval lets `codex review` send the diff to its model service. When the approval cannot be known without running the review, ask the user. |

   When a check fails, stop. Tell the user which lane is blocked, the reason, and what would unblock it, and ask whether to continue without it.

Done when the target branch, base and head commits, release type, review path, output folder, and each adversarial check's result are recorded.

## 2. Start the reviewers

Start each selected reviewer in a fresh, parallel, read-only subagent. Give it the repository path, pinned base and head, target branch, commit list, release type, and its own report path. Supply the PR or spec reference to Requirements. Each reviewer writes only its report. Do not edit source, post comments, vote, or commit.

Dispatch Standards and Requirements directly with the instructions below. Give each other skill lane its named skill. Keep reports independent until triage. Record any missing report as a dropout with the reason.

### Standards

Read the instructions that apply to each changed path, including contributor guides, coding standards, and linked rules at the reviewed revision. Check the changed lines and their callers. For each violation, cite both the rule and the offending path and line. Explain the effect.

Repository rules take precedence over style preferences. Label judgment calls as suggestions. Skip duplicates of verified tool findings. A configured analyzer alone does not prove it ran. List the sources checked and any gaps in `standards.md`. If no applicable rules are available, report the coverage gap.

### Requirements

Read the supplied spec and the PR's linked work items through the repository's tracker workflow. Check descriptions, acceptance criteria, and relevant decisions or comments as of the review. For a branch or range, follow commit references or a matching repository spec. Cite the source and revision. Distinguish the agreed scope of this change from earlier work and the rest of a larger item. Flag conflicts or unclear scope.

Compare every in-scope requirement with the diff, existing behavior, and proof for this head. Report missing, partial, incorrect, or extra behavior. Cite the requirement and code location or search scope. Keep implementation and verification separate. A test name, a passing suite, or a PR claim alone cannot prove an example.

In `requirements.md`, use one row per example or criterion. Keep its ID, qualify it by work item when needed, or cite its source line if unnumbered. Record implementation, observed result, verdict (Pass, Fail, or Unverified), and proof or next check. Mark inaccessible sources and missing proof explicitly. If there is no spec, report Requirements as skipped with the reason. Continue other lanes. Never count missing coverage as a pass.

Done when each selected reviewer has started or its gap is recorded.

## 3. Run the built-in reviews

Run the selected commands from the worktree, in the background, on either host. Write each command's output to its report file.

- **Codex review.** `codex review --base <base SHA>` writes `<output>/codex-review.md`.
- **Claude security review.** `claude -p "/security-review <scope>" --permission-mode plan --allowedTools "Read,Grep,Glob,Bash(git diff:*),Bash(git log:*),Bash(git show:*),Bash(git status:*)"` writes `<output>/security-review.md`. The command compares the branch with `origin/HEAD`. When the target branch differs, put "Review only `git diff <base SHA> HEAD`" in `<scope>`. In Git Bash, set `MSYS_NO_PATHCONV=1` first, or Git Bash rewrites `/security-review` into a file path.

A lane drops out when its command is missing, its login fails, the repository has no remote that the command needs, or it exits with an error. Record the lane and the reason. Do not replace a dropped lane with another tool or model.

Done when each built-in lane has a report file or a recorded dropout.

## 4. Triage

Wait until every selected lane has a report, a documented skip, or a dropout. Then run `earn-its-hold` once on all findings together:

- Merge findings that share a mechanism, and list every lane that found it.
- A `pstack:interrogate` finding comes with a command and its output. Rerun the command; if it still fails, the evidence is Verified.
- A finding from any other lane keeps the evidence class that its cited lines support. Check it before it can hold the merge.

Done when `earn-its-hold` has given every finding a disposition and the verdict.

## 5. Clean up

Remove only the worktree this review created with `git worktree remove <path>`. Keep the output folder.

Done when the worktree is gone and the reports remain.

## Output

- **Scope.** Target branch, base and head commits, and release type.
- **Lanes.** Give each selected lane a row with status, gaps or reason for skipping, finding count, and report path. Keep Standards and Requirements results separate even when findings merge. Surface any unverified criteria alongside the verdict.
- **Ledger.** The `earn-its-hold` output, with the lanes that found each finding.
- **Verdict.** Flag skipped or incomplete coverage beside the verdict. When neither `pstack:interrogate` nor the Codex review ran, the verdict is "Incomplete: no adversarial lane ran", whatever the ledger holds. When only one ran, put the other's dropout beside the verdict.

## Grounding

`references/grounding.md` maps the rules added since 2026-12-15 to their sources. Read it before you change a rule.
