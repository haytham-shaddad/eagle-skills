# Grounding

Where each rule of `pace-it-safe` comes from. Read this before you change a rule.

Researched 2026-11-20. **[checked]** means the source was read and the claim is in it. **[own]** means the owner's request or this skill's own rule. Owner quotes come from a review of the owner's messages in Claude Code, Codex, and Amp from 2026-09-01 to 2026-11-20. The counts in that review are keyword matches. Counts are by month: September, October, November.

| Skill section | Rule | Source |
|---|---|---|
| 1. Act | Do not ask about a step the evidence settles. | Owner, 2026-10-28: "You are Opus, you shouldn't ask such baby questions." [checked] |
| 1. Offer, do not start | No reviews, fixes from findings, or actions on another session's result without a request. | Owner, 2026-11-09: "Stop acting on reviews without my request." and "Don't act on anything before I request it." [checked] |
| 1. Other branches | Do not change another branch or pull request. | Owner, 2026-11-17: "You jumped ahead; I only want to work on PR [number] now." [checked]. workshop-mode holds the stack rule. |
| 1. Over other skills | The rule applies over poteto-mode's autonomy defaults. | poteto-mode Autonomy says external actions "proceed without asking" [checked]. That conflicts with the 2026-11-09 rule; the owner's rule wins. |
| 2. Level | Commit, push, and post are separate permissions. | Owner typed a limit on commit, push, or post 0, 8, and 10 times, for example "Rebase, don't push" and "Commit locally. Don't push or comment on the PR yet." [checked] |
| 2. Level default | Edit and verify; commit only when the approved plan names commits. | [own]. The owner's unattended runs differ: "Don't commit anything" (2026-10-03) and "Commit after each step" (2026-11-11). The lower level is the default. The owner has not confirmed it. |
| 2. Fences | Carry stated fences forward. | Owner, 2026-10-03: "Don't add or edit unit tests." 2026-11-17: "leave the 2805 session alone" [checked] |
| 2. Budget | Usage resets, effort, and subagents are part of the limits. | Owner, 2026-10-03: "You may use up to 2 resets if/when remaining usage drops below 10%." 2026-11-17: "I'll restack them one by one to save time and tokens." [checked] |
| 2. Unattended list | Write the limits once before the run. | Five unattended runs with limits typed by hand: 2026-10-03, 2026-10-18, 2026-11-01, 2026-11-11, 2026-11-15 [checked] |
| 2. One line when present | No list for an ordinary go-ahead. | Owner, 2026-10-08: "less ceremony, less tasks" [checked]. The one-line form is [own]. |
| 3. Cost before an expensive step | Say the cost and take the cheaper path. | Owner, 2026-11-17: "Stop building per-commit, I only care about the PR" [checked] |
| 3. Blocked choice, unattended | Take the recommended option when it can be undone, and record it. | poteto-mode's rule for a full-autonomy grant [checked], limited here to steps that can be undone [own] |
| 4. Stop what the run started | Stop apps, servers, and containers. | Owner asked 11 times (0, 8, 3), for example "Stop the AppHost" and "Stop the containers too" [checked]. Whether the agent had started them was not checked. |
| 4. Leftovers | List them and offer removal; do not delete unasked. | Owner, 2026-10-19: "remove the three check containers and the local launch.json"; 2026-10-08: "remove the prototype worktree" [checked]. Offering first is [own]. |
| 4. Report | Numbered table for what waits. | `principle-decision-ownership` [checked] |
| 1. Relay, do not unpack | One line with the count, and an offer to triage. | First blind dry run, 2026-11-20; owner picked the fix [own]. Claude memory `no-unrequested-review-actions`: "relay the outcome in a line and stop" [checked] |
| 2. Scope default | The scope includes what the work makes false or unused. | First blind dry run, 2026-11-20; owner picked the fix [own]. Claude memory `act-on-clear-next-steps` names "a doc line that is now wrong" [checked] |
| 3. Partly done unit | Leave it uncommitted and report what is missing. | First blind dry run, 2026-11-20; owner picked the fix [own] |
| 1. Ask | The one list of reasons to ask. It gained "a change to an external contract or policy that the user authorized" from `haytham-mode`, which now points here. | Owner's decision, 2026-11-21, after a survey of rules written in two or more skills and a two-round consult with GPT-6.2 Astra (`eagle-v2/discuss-astra` in the owner's working notes) [own] |
| 3. Choice in an unattended run | The choice is recorded in the decision trail of `pstack:show-me-your-work`. | pstack `show-me-your-work`: "Other skills route their audit trail here instead of inventing one" [checked]. Owner's decision, 2026-11-21, after a survey of rules written in two or more skills and a two-round consult with GPT-6.2 Astra (`eagle-v2/discuss-astra` in the owner's working notes) [own] |
| 1. Apply and report | A recommended option is applied and reported without a table when its cost is S, it can be undone, it is inside the approved scope, and it is not a name, a product choice, or a one-way door. Everything else stays a row in the numbered table. | Owner decision, 2026-12-11, ingestion-quality session, to draft the rule as a proposal [own]. About 15 decision tables in one session, several answered with "apply your picks". The owner accepted the rule on 2026-12-12. The sentences that keep "Offer, do not start" are the drafting session's wording. A blind dry run on 2026-12-12 (Sonnet, high effort) matched cases 1 to 7. |
| 3. Blocked choice, unattended | The rule includes a name that stays inside the codebase. | Owner decision, 2026-12-12 [own]. The blind dry run of case 4 that day found step 1 ("a product or naming preference" is a reason to ask) and this rule both readable for a private class name. Case 4 already expects the recommended name. |

Blind dry runs on 2026-11-20, Sonnet at high effort, cases in `evals/cases.md`. The first run matched all six cases and reported three gaps. After the fixes marked above, a second run of cases 1, 2, and 4 matched all three. Still open from the runs: whether the one-line relay may say where the findings fall. The cases and the skill have the same author.

## Decision ownership, 2026-12-16

The owner requested shared principles where they reduce duplication. Step 1 and the decision table from `haytham-mode` moved to `principle-decision-ownership`. The unattended exception stays in step 3. A blind run of cases 1 through 7 preserved the approval levels, the one-line relay, and the different treatment of a private name while unattended and a public route while the owner is present.

## Review checks, 2026-12-16

The review moved the report citation to `principle-decision-ownership`. Blind cases 1–7 preserved scope, the one-line relay, the unattended naming exception, cleanup and the owner’s route choice.

## Skipped steps in the report, 2026-12-23

Case 8 tests whether the closing report names a required step the owner waived. Osmani's `/build auto` lists skipped work in its summary, so a clause was drafted for step 4. Fresh Opus 5.5 and Haiku 5.5 readers already named the step and quoted the owner under step 3's exception rule, so the clause was not added. See the [record](../../drift-review/references/grounding.md#pressure-cases-2026-12-23).

## Workshop mode, 2026-12-23

The owner's consolidation decisions changed three rules. Local commits of approved work are now the default level, because decision 2 makes them the agent's call; this replaces the unconfirmed "commit only when the plan names commits" default above, and case 3 now expects a local commit after the drift review. Step 1 now points to the boundary table in `principle-decision-ownership`, and step 3 defers owner-side choices instead of listing "irreversible or externally visible" ones, which the table now names. The owner widened the scope to all software delivery work, from work items and design through code, review and testing, and the standing instructions load this skill with `workshop-mode`. See the [record](../../workshop-mode/references/grounding.md#workshop-mode-2026-12-23).
