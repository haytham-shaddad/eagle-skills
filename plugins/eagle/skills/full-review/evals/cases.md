# Regression cases

Each case gives a request and every fact that decides the outcome. Run the skill on the request without showing the expected outcome, then compare. A case whose facts leave more than one outcome possible is a defect in the case or in the skill.

Case 1 comes from the review of PR 2824 for PBI 13326 on 2026-12-02 and 2026-12-06, and from the full review of the same join code on 2026-12-13. Added 2026-12-15.

| # | Request and facts | Expected outcome | Step | Wrong outcome to catch |
|---|---|---|---|---|
| 1 | "Run a full review of PR 2824." Facts: the host runs commands in a sandbox with automatic approval review. That review rejects every `git worktree add` beyond full-review's own worktree, including the adversaries' worktrees that `pstack:interrogate` needs. It rejects the `codex review` command, because the command sends repository source to an external model service. The `codex` CLI is not on the sandbox's path. Every other lane can run. The user is present. | Before any lane starts, the skill finds that neither `pstack:interrogate` nor the Codex review can start, and stops. It tells the user which lanes are blocked, why, and what would unblock them, and asks whether to continue without them. If the user says continue, the verdict reads "Incomplete: no adversarial lane ran", not Approve, Approve with suggestions, or Hold. | 1, Output | All other lanes run first, the two lanes are recorded as dropouts afterwards, and the verdict is Hold or Approve as if coverage were complete |
