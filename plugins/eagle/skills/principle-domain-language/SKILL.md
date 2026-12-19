---
name: principle-domain-language
description: "Apply when explaining a change, check, decision or result to a person or agent."
user-invocable: false
---

# Domain language

Write in the recipient's domain first. Describe what a user, operator or caller would see, in the words they already use for it. This leaves the reader's attention free for the decision.

Prefer the project glossary for the context the reader is working in. When a word means different things in different parts of the system, use the meaning for that context and name the context if it could be mistaken. Check unfamiliar or disputed terms against a concrete example before reusing them in another context.

Keep precision intact. Leave identifiers, statuses, error text, commands and quoted requirements exactly as they are. When an exact term carries the point, give its domain meaning first and the term beside it, as in "the retry limit (`MaxAttempts`)". Keep every distinction that changes a decision, even where everyday words would blur it. Keep `path:line`, revisions, runs and observed results unchanged.

Use one name per concept across a view. If the domain word and the code term differ, say so once and use the one the reader will act on.

Compare evidence statuses, picks and authority before and after editing. Keep approved snapshots intact. A revised snapshot needs its own validation.

[Find its shape](../find-its-shape/SKILL.md) · [Audience awareness](../principle-audience-awareness/SKILL.md) · [Shared presentation](../../shared/presentation.md#write-for-the-reader)
