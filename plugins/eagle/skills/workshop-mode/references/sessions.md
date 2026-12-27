# Developer and reviewer sessions

How the two sessions of one item start, talk and stop on each host. The rules are in [workshop mode](../SKILL.md#two-sessions-per-item).

## Start and message

| | Amp | Claude Code | Codex |
|---|---|---|---|
| Developer session | The thread the owner wrote in, or one thread per item when he named several | The main session, one item at a time | The main session, one item at a time |
| Reviewer session | `create_thread`, listed under the developer thread. On a runner, use the same runner with the checkout as `working_directory` when `list_runners` lists it. Otherwise, as with a new worktree, pass the nearest listed folder and name the checkout in the brief. For an orb, see below | A `general-purpose` subagent, with the sheet's model and effort passed in the call. Explore and Plan can't be resumed, and a `pstack-*` agent can't start lanes | `spawn_agent` |
| Next round | `send_thread_message` to the same thread | `SendMessage` to the same agent | `followup_task` to the same agent |
| After asking | End your turn. The reply wakes you | End your turn. The reply wakes you | Call `wait_agent` with its longest timeout, and again if it times out. A reply doesn't wake a session that ended its turn |
| pstack lanes | [Native subagents or threads](#pstack-lanes), never pstack's runner | `pstack-*` agents for Claude models, pstack's runner for the rest | `spawn_agent` for GPT models, pstack's runner for the rest |
| Model sheet | `~/.claude/pstack-models.md`, because pstack defines none for Amp | `~/.claude/pstack-models.md` | `~/.codex/pstack-models.md` |
| Prompt cache | An hour after the last call on a Claude model | Five minutes for a subagent, or an hour when the setting `subagentPromptCacheTtl` is `1h` | At least 30 minutes on GPT-5.6 and later, by the API's default |

On any other host, use a subagent only when it can start agents of its own. Otherwise start the reviewer session as a separate session.

Run the reviewer session on the first entry of the model sheet's `interrogate reviewers` line that the host can start itself, or on your own model when there is none. The view from another provider comes from the lanes.

For one item, the session the owner wrote in receives the reviewer session's replies and sends the packet, including for a teammate's PR that needs only a review. When he named several items on Amp, each developer thread hands its early questions and its packet to the thread he wrote in, which sends one packet per item. In an Amp Space, packets go to the Space chat.

The owner answers where the packet was sent. The thread that gets his answer passes each developer thread his exact words for its item, and those words are his approval. The reviewer session can never pass one on. In a Space, send an instruction that applies to several items to each of them.

Both sessions share one repository. A review of uncommitted work reads the developer checkout, and the developer session edits nothing until the reply arrives. A review of a commit runs in its own detached worktree, which the reviewer session removes at the end. For a plan, send its file path.

From an orb, start the reviewer thread in a new orb, without `working_directory`. It starts from the default branch without your local commits or edits. The brief names the merge base with the default branch, lists each file changed since then with its `git hash-object` and each deleted file, including the old path of a renamed one, and gives the diff this review covers. Each round, the reviewer thread resets its copy to that merge base and removes the last round's files, copies the files with `download_thread_changes`, and removes the files the brief lists as deleted, because the copy leaves them in place. It reviews that copy, even for a commit, only when the hashes match and no other file differs from the merge base. Otherwise it reports the review as not run.

## pstack lanes

On Amp, choose a route only for work already delegated. Keep the role's model and effort. Honor the owner's explicit route first, then applicable standing instructions. If a required route cannot run the lane, stop it and report the conflict. Otherwise use the first match:

1. If subagents can't run the model, use a thread.
2. For research and review regardless of duration, including isolated probes, use a fresh subagent.
3. For delegated implementation or other long jobs, use a thread. For other short reads, use a fresh subagent.

Start lane threads in the same project. Give each lane its scope, limits, input paths and output location. Verify the exact inputs, transferring changes and checking hashes and deletions when checkouts differ. Ask each thread to reply to its parent. Don't poll. If no permitted route preserves the inputs and isolation, report the gap. Don't count that lane.

To pstack, the reviewer session is a parent, even when a subagent runs it. It reads the model sheet and starts the lanes of its own reviews by the routes above, so the developer session never starts a review lane. pstack's rules for a child apply to the lanes: a lane never picks a model or starts another lane.

Keep the reviewer session for the item, because it holds the open findings and how to reproduce them. Start fresh lanes for each review step, as pstack's "fresh subagents by default" says. The reviewer session rechecks fixes and small changes the owner asked for itself, and starts new lanes only when one changed the design.

Reply only when every lane has finished or is named as a dropout. Name each lane's model in the reply.

## Brief

Leave out your reasoning, doubts and verdict, so the review starts from the change.

```text
Read <pstack skills folder>/poteto-mode/worker.md before anything else.
You are the reviewer session for <item>, and the parent of this review's pstack lanes on <host>. Load workshop-mode.
Step: <earn-its-place and interrogate | drift-review | full-review | review-desk>. That skill sets the bar for findings, not worker.md.
Goal, in the owner's words: <quote>
Change: <base>..<commit>, <base> plus uncommitted work in <checkout>, or <plan file>. In an orb, also the merge base, the changed files with their hashes, the deleted files, and the diff
Work item and acceptance criteria: <link or path, or none>
Plan, owner's decisions, release type and test results: <paths or list, or none>
Limits: read only, except your own and your lanes' worktrees, the scratch folder <path outside every worktree>, and the repository's folder for review artifacts. No push, post or work item change.
No findings is a valid result.
Save the report, then reply to <session> in the Reply form of workshop-mode's sessions.md.
```

## Review

Read the change before the work item, then judge it against the goal and the work item. Send only findings that a run or the changed lines prove, and label judgment calls. Never edit the developer session's branch. A recheck covers the new commit or checkout state and the open findings.

## Reply

```text
Step, and the commit or checkout state reviewed:
Verdict:
Lanes: each model, and any dropout with its reason
Findings: number, harm, proof (command or path:line), smallest fix
Judgment calls:
Not checked:
Report: <path>
```

The developer session answers each number with `fixed in <commit or checkout>`, `refuted by <evidence>`, `declined because <reason>` for a judgment call, or `owner decides`.

## Stop

- A step passes only on its review skill's own passing outcome: Continue for `drift-review`, a verdict that finds no blocker for `full-review`, and, for `interrogate`, at least one finished lane and no verified blocker. Incomplete never passes.
- A verdict covers one commit. After a later change, the reviewer session restates it for the new commit, as `full-review` step 4 says, before any release step that relies on it.
- A declined judgment call doesn't hold the step. Refuted and declined findings stay closed unless new evidence appears.
- When the reviewer session or all its lanes fail, retry once on the same models by the routes above. If the review still did not run, say so and ask the owner in the packet whether to continue without it. The developer session's own reading never replaces it.
- When either session runs long, write the resume point and start a replacement from it at the end of a step.
