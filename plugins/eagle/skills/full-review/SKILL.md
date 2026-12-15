---
name: full-review
description: "Run every code review lane on one change in parallel, then triage all findings together with earn-its-hold. Use when asked for a full review, all reviews, or every review lane on a pull request, branch, or commit range. Works on Claude Code and Codex."
---

# Full review

Run several independent reviews of one change at the same time, then merge their findings into one triaged ledger. Each lane is read-only. The skill reports; it does not fix code, post comments, or vote.

## Lanes

| Lane | What it checks | How to run it |
|---|---|---|
| `code-review` | The diff against the repository's coding standards and the originating work item or spec | Skill, in a subagent |
| `code-review-tools:thermo-nuclear-code-review` | Structure and simplification | Skill, in a subagent |
| `pstack:thermo-nuclear-code-quality-review` | Structure and maintainability | Skill, in a subagent |
| `find-its-shape` | Placement and naming against precedents | Skill, in a subagent |
| `pstack:interrogate` | Failures that a run proves, from Claude and Codex adversaries | Skill, in a subagent. It starts its own adversaries through pstack provider dispatch. |
| Claude security review (opt-in) | Security issues | Shell command, step 3. Run it only when the user asks for it. |
| Codex review | Bugs found by reading the diff | Shell command, step 3 |

Run every lane except the opt-in security review unless the user names a subset. When the diff touches authentication, authorization, tenant isolation, secrets, or cryptography and the user has not asked for the security review, say so and offer it. A skill lane can use about 200k tokens, so name the cost when the user has not chosen the lanes.

## 1. Fix the scope

1. Find the target branch and the head commit. For a pull request, read them from the pull request. For a branch, use its merge base with the target branch. For a commit range `A..B`, the head is `B` and the target is the branch that `A` came from; ask when it is unclear.
2. Record the release type, Preview or GA, as `earn-its-hold` step 2 defines it. An undeclared release is GA.
3. Create a detached worktree at the head commit, so that no lane changes the user's checkout: `git worktree add --detach <path> <head>`.
4. Create the output folder in the repository's location for temporary agent files, such as `.ai-team/<run>/` where the repository's instructions name it. Otherwise use the host's scratch folder.
5. Check that each selected adversarial lane can start, before any lane starts:

   | Lane | Check |
   |---|---|
   | `pstack:interrogate` | A scratch worktree at the head can be created the way `pstack:interrogate` creates its adversaries' worktrees, under the same approval. Remove it at once. |
   | Codex review | `codex --version` succeeds, and the host's approval lets `codex review` send the diff to its model service. When the approval cannot be known without running the review, ask the user. |

   When a check fails, stop. Tell the user which lane is blocked, the reason, and what would unblock it, and ask whether to continue without it.

Done when the target branch, head commit, release type, worktree path, output folder, and each adversarial check's result are recorded.

## 2. Start the skill lanes

Start each skill lane as a parallel, read-only subagent with the host's subagent tool. Give each one the same brief: the worktree path, the target branch, the head commit, the release type, the skill to follow, and the report file `<output>/<lane>.md` to write. Tell each one not to edit code, post, or commit.

Done when every selected skill lane is running.

## 3. Run the built-in reviews

Run the selected commands from the worktree, in the background, on either host. Write each command's output to its report file.

- **Codex review.** `codex review --base <target branch>` writes `<output>/codex-review.md`.
- **Claude security review.** `claude -p "/security-review <scope>" --permission-mode plan --allowedTools "Read,Grep,Glob,Bash(git diff:*),Bash(git log:*),Bash(git show:*),Bash(git status:*)"` writes `<output>/security-review.md`. The command compares the branch with `origin/HEAD`. When the target branch differs, put "Review only `git diff <target>...HEAD`" in `<scope>`. In Git Bash, set `MSYS_NO_PATHCONV=1` first, or Git Bash rewrites `/security-review` into a file path.

A lane drops out when its command is missing, its login fails, the repository has no remote that the command needs, or it exits with an error. Record the lane and the reason. Do not replace a dropped lane with another tool or model.

Done when each built-in lane has a report file or a recorded dropout.

## 4. Triage

Wait until every lane has a report or a dropout. Then run `earn-its-hold` once on all findings together:

- Merge findings that share a mechanism, and list every lane that found it.
- A `pstack:interrogate` finding comes with a command and its output. Rerun the command; if it still fails, the evidence is Verified.
- A finding from any other lane keeps the evidence class that its cited lines support. Check it before it can hold the merge.

Done when `earn-its-hold` has given every finding a disposition and the verdict.

## 5. Clean up

Remove the worktree with `git worktree remove <path>`. Keep the output folder.

Done when the worktree is gone and the reports remain.

## Output

- **Scope.** Target branch, head commit, and release type.
- **Lanes.** One row each: the lane, ran or dropped out with the reason, the number of findings, and the report path.
- **Ledger.** The `earn-its-hold` output, with the lanes that found each finding.
- **Verdict.** When neither `pstack:interrogate` nor the Codex review ran, the verdict is "Incomplete: no adversarial lane ran", whatever the ledger holds. When only one ran, put the other's dropout beside the verdict.

## Grounding

`references/grounding.md` maps the rules added since 2026-12-15 to their sources. Read it before you change a rule.
