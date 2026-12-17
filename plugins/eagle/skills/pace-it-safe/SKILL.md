---
name: pace-it-safe
description: "Set the scope, action level, limits, and stopping conditions for approved or unattended work. Use on a go-ahead, before unrequested work, or to decide whether to ask or act."
---

# Pace it safe

Use step 1 for any decision to ask or act. For an approved or unattended run, also complete steps 2 to 4.

## 1. Ask or act

Read `principle-decision-ownership`. Keep each action inside the request and its Level. Give delegates the same rule. Step 3 governs unattended choices.

## 2. Record the limits

Record five limits from the user's words:

| Limit | What it says | When the user did not say |
|---|---|---|
| Scope | The work that was approved: the task, and the branch or pull request it belongs to | The work named in the request, and what that work makes false or unused, such as a doc line or an import. Nothing else next to it |
| Level | The highest action allowed: read, edit, commit locally, push, post or update work items, merge | Edit and verify. Commit locally only when the approved plan names commits. Never push, post, update work items, or merge without the user's word |
| Fences | What must not be touched or done, such as "don't add tests" or "leave the 2805 session alone" | None beyond the scope |
| Budget | The usage the run may spend: usage resets, model effort, number of subagents | No usage reset. The model effort and subagents that the selected skill requires, and no more |
| Stops | What ends the run | The approved work is verified, a limit is reached, or a real choice blocks all remaining work |

A limit from an earlier message still holds until the user changes it.

For a go-ahead while the user is present, state a limit in one line only when the user's message left it open and it changes what you will do. For example: "I'll edit and verify; I won't commit."

For an unattended run, write all five limits as one short list before you start. If the user is still there, they can correct it. If they have left, the list is the record.

Done when the five limits are recorded, and an unattended run has its list in the reply.

## 3. Keep to the limits

- Pass the limits to every subagent and session you start.
- Before a step that costs much more than the rest, such as a review with every lane, a build of every commit, or a fan-out to several agents, say the rough cost and take the cheaper path unless the user chose the expensive one.
- When a step would pass a limit while the user is present, ask.
- When a step would pass a limit in an unattended run, do not take it. Record it under "waiting for the user" and continue with work that does not depend on it.
- When a fence or a waiting choice leaves a unit of work, such as a slice, partly done in an unattended run, leave that unit uncommitted and report what is missing.
- When a real choice blocks a step in an unattended run and the step can be undone, take your recommended option, record the choice and the other options in the decision trail that `pstack:show-me-your-work` keeps, and continue. This includes a name that stays inside the codebase. When the step cannot be undone or other people will see it, record it and wait.
- When usage runs low or a limit of the host is reached, stop cleanly and go to step 4.

Done when the run ends inside every limit, or each exception is recorded with the user's words that allowed it.

## 4. Close the run

1. Stop the apps, servers, and containers that the run started. Leave running only what the user asked to keep.
2. List what else the run created and left: worktrees, branches, temporary files, test data. Offer to remove them in one line.
3. Report:
   - what was done;
   - what was verified, and how;
   - the level reached, for example "committed locally, not pushed";
   - where the run stopped, and why;
   - what waits for the user, in the `principle-decision-ownership` table.

Done when nothing the run started is still running, and the report covers the five points.

## Output

- **Before an unattended run.** The five limits as one short list.
- **At the end.** The report from step 4.

## Grounding

`references/grounding.md` maps each rule to its source. Read it before you change a rule.
