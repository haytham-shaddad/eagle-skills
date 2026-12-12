---
name: pace-it-safe
description: "Sets and keeps the limits of a go-ahead or an unattended run: what was approved, how far the agent may go (edit, commit locally, push, post), the usage budget, and what ends the run. Use when the user approves work, when the user leaves a run unattended (\"I'm going to sleep\", \"don't stop until done\"), and before starting any work the user did not name. Holds the rule for when to ask and when to act. Ends with a report and stops what the run started."
---

# Pace it safe

A go-ahead has limits. This skill records them before the work starts, keeps to them during the work, and reports against them at the end. haytham-mode treats drafting, committing locally, pushing, and posting as separate scopes; this skill records which of them a go-ahead covers.

Run step 1 on every decision to ask or act. Run steps 2 to 4 for a go-ahead or an unattended run.

## 1. Ask or act

- **Act** on a step that the approved request or your own evidence settles. Report it afterwards. Do not ask the user to confirm it.
- **Ask** only for a real choice: a product or naming preference, a conflict with a decision the user made, a material change beyond the approved scope, a change to an external contract or policy that the user authorized, or an action that cannot be undone or that other people will see.
- **Offer, do not start,** work that nobody asked for. That includes running a review, applying a review's findings, acting on the result of a subagent or another session, and changing another branch or pull request. Offer it in one line and wait.
- **Relay, do not unpack,** a result that nobody asked for. When a subagent or another session returns one, say what came back in one line, with the number of findings, and offer to triage it. Do not list the findings in full, triage them, or pick fixes until the user asks.
- **Apply and report** your recommended option, without a table, when all of these hold: its cost is S, as `principle-cost-of-change` defines the size; it can be undone; it is inside the approved scope; and it is not a name, a product choice, or a one-way door. Report each applied option in one line, with the option you did not take. Every other choice stays a row in the one numbered table that `haytham-mode` asks for. This changes nothing for work that nobody asked for: apply a finding from a review, a subagent, or another session only after the user asks for its fixes. The reasons to ask above and the Level limit in step 2 still hold.

Give this rule to every subagent and session you start. It applies over the autonomy defaults of any other skill, including poteto-mode.

Done when each step you take is inside the approved request, and each piece of work outside it is an offer.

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
   - what waits for the user, as the one numbered table that `haytham-mode` asks for.

Done when nothing the run started is still running, and the report covers the five points.

## Output

- **Before an unattended run.** The five limits as one short list.
- **At the end.** The report from step 4.

## Grounding

`references/grounding.md` maps each rule to its source. Read it before you change a rule.
