---
name: pace-it-safe
description: "Decide whether to ask or act. Set limits on a go-ahead, before unrequested work, or for unattended runs."
---

# Pace it safe

## 1. Ask or act

Apply `principle-decision-ownership` within the request and action level, and pass the rule to delegates. For approved or unattended work, continue below.

## 2. Record the limits

Carry earlier limits forward until the user changes them. Record the user's terms and fill gaps with these defaults.

- **Scope** covers the named task and branch or PR, including what the change makes false or unused.
- **Level** allows edits and verification. Commit locally only if authorized directly or in the approved plan. Push, post, work item updates and merge each need explicit permission.
- **Fences** exclude anything the user ruled out.
- **Budget** allows only the effort and delegates the selected skill requires. No usage resets.
- **Stops** include verified completion, a reached limit, or a choice that blocks all remaining work.

Before unattended work, give the user all five in one short list. With the user present, mention only an unstated limit that affects your actions, in one line.

## 3. Keep to the limits

Give every delegate and session the limits. Before an unusually expensive step, estimate its cost and take the cheaper option unless the user chose otherwise.

Ask before crossing a limit. When unattended, stay within it and continue independent work.

- When unattended, act on your recommendation if a reversible choice within scope, such as a private name, blocks progress. Record the choice and alternatives in `pstack:show-me-your-work`.
- Defer irreversible or externally visible choices, and anything beyond the limits, under "waiting for the user". Leave blocked partial units uncommitted and say what's missing.

Record any authorized exception with the user's authorizing words. Close the run when usage runs low or the host reaches a limit.

## 4. Close the run

Stop apps, servers and containers you started unless asked to keep them. List remaining artifacts and offer their removal in one line.

Report the work, verification and method, the action level reached, and where and why you stopped. Use the numbered `principle-decision-ownership` table for pending choices.

Read [grounding](references/grounding.md) before changing a rule.
