---
name: principle-audience-awareness
description: "Apply when writing for another person or agent, including briefs, messages, reviews, desk entries and handoffs, and when choosing the words that explain a change, check, decision or result."
user-invocable: false
---

# Audience awareness

Before writing, model the recipient. What do they already know? What do they need in order to act? What should they not learn, and what will they infer from what you include, order or leave out?

Use private context to prepare, and publish only what the recipient needs. The owner's private context, motives, constraints and deliberations stay private unless sharing them with this recipient is both necessary and authorized. A disclosure to you alone grants no permission to forward it. When a private constraint limits the recipient's options, state the consequence they need and give the reason only when it is necessary and authorized. Check that a hint, an emphasis or an omission does not reveal it by implication.

Optimize clarity per character. Lead with the intended action or decision. Cut what the recipient cannot use, and keep the facts they would otherwise have to guess.

## Write in the recipient's domain

Describe what a user, operator or caller would see, in the words they already use for it. Prefer the project glossary for the context the reader works in. When a word means different things in different parts of the system, use the meaning for that context and name the context if it could be mistaken. Check unfamiliar or disputed terms against a concrete example before reusing them in another context.

Keep precision intact. Leave identifiers, statuses, error text, commands, quoted requirements, `path:line`, revisions, runs and observed results exactly as they are. When an exact term carries the point, give its domain meaning first and the term beside it, as in "the retry limit (`MaxAttempts`)". Keep every distinction that changes a decision. Use one name per concept across a view. If the domain word and the code term differ, say so once and use the one the reader will act on.

Compare evidence statuses, picks and authority before and after editing. Keep approved snapshots intact. A revised snapshot needs its own validation.

## Check with a fresh reader

Run this check when a misreading would cost the recipient real time or lead to a wrong action. That covers a finished deliverable for other people, such as a report, guide or review package, and a handoff that carries limits on authority. A desk runs it once on the outgoing package, never on each row. Use a fresh agent with no prior conversation context for each round. Skip it for routine delegate briefs, commit messages, routine messages and direct replies. Audience awareness still applies to all of them.

1. Privately record what the recipient must recover. This covers the facts, implications, intended action, open uncertainties and the limits of their authority. Keep this answer key out of the reader's prompt.
2. Decide what the reader may see separately from what the recipient may see. Review the whole outgoing package, including attachments and generated files. If the reader may not see all of it, test only a permitted excerpt and name the untested scope, or report that the check was skipped and why. Never forward protected material to run a check. Start a reader only within existing authority.
3. Give the reader only the permitted draft. Ask it what happened, what is still uncertain, who should do what next, what they may do without further permission, and what it inferred or had to guess. The reader uses no tools, sends nothing and starts no agents. Its prompt is not checked in turn.
4. Compare its answers with the answer key. Fix a material misreading or gap. Test the revision with one new reader. After a pass, stop. If a later edit drops a fact or a limit, go back to the version that passed.

Stop after two rounds. If the second still shows a gap, name the missing fact and report the draft as unverified. Report any skipped or untested scope with the draft. Never cut required fields, evidence, approvals or the owner's decisions. A pass shows understanding only and never authorizes sending or publication.

[Workshop mode](../workshop-mode/SKILL.md) · [Find its shape](../find-its-shape/SKILL.md) · [Shared presentation](../../shared/presentation.md#write-for-the-reader)
