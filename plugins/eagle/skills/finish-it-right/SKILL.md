---
name: finish-it-right
description: "Revisit the completed task with hindsight, simplify it, remove dead code and leftovers, and replace shortcuts while preserving behavior. Covers every deliverable, including code, tests, configuration, dependencies, docs, prompts and skills. Use after implementation, before final review, or when asked to simplify a change."
---

# Finish it right

Review your complete body of work. Identify missed opportunities for simplicity and apply them. Code that made sense halfway through may no longer make sense. Share code where it makes sense to do so. Remove dead code and leftovers from previous attempts. Find shortcuts you took and do the work properly.

**Knowing everything you know now, would you still implement it this way?**

Run once on the completed change. Do not run it again on its own edits. A pass can end with no edits. For a review-only request, leave the files untouched and report candidates.

## 1. Set the scope and baseline

Respect any explicit scope. Otherwise review the whole task from its starting point. That includes earlier commits, staged and unstaged edits, new files, and every deliverable the task produced, including code, tests, configuration, dependencies, docs, prompts and skills. Trace callers and readers beyond the diff as needed. Limit edits to what the task added, rewrote or made obsolete. Leave unrelated work alone. [Bot scout](../bot-scout/SKILL.md) covers other pre-existing code when requested.

Trace a representative call or use. Identify the result, failures and side effects that must stay the same. Reuse passing checks for this exact state or run the relevant existing checks. For docs, prompts and skills, use their existing checks, such as eval cases, and compare them with the final behavior. If checks fail or you cannot verify the affected behavior, report the gap and leave that part alone.

## 2. Reconsider the whole solution

Before local cleanup, compare the final design with what the task needed. Ask whether a whole mechanism, layer, option, dependency, test helper or document can go. Ask whether one responsibility is split across places that must change together, and give it one home.

Apply a structural simplification when it keeps behavior, stays within the task's scope and authorization, and can be verified. Report a larger redesign as a follow-up with its cost and evidence. The pass never requires a redesign.

## 3. Clean up the details

Read the diff as a whole. Compare early decisions with the final paths. For each candidate, name the concrete cost it removes.

| Look for | Check before changing it |
|---|---|
| Leftovers from earlier attempts | Which temporary adapters, flags, diagnostics, fallback paths, settings or dependencies lost their purpose? Remove them and their setup once you confirm nothing still relies on them. |
| Code that lost its last caller | Confirm the change made it unreachable. Check indirect use through registration, configuration or public contracts before deleting it. |
| A new helper that repeats existing logic | Does the existing operation have the same contract, including defaults and errors? |
| Separate implementations that emerged during the task | Do they express one rule that must change together? Give that rule one home. Keep independently evolving rules separate even when they look alike. |
| Shortcuts taken at any stage | Replace hard-coded assumptions, bypasses, disabled or weakened checks, copied values and temporary workarounds with the project's established approach. If the project has none, use the standard approach for the language or tool and say so. If the fix changes observable behavior, handle it separately under the task's existing authorization. |
| Tests the task added | Remove tests specific to discarded approaches or fully covered elsewhere. Preserve required coverage, including error paths. |
| Docs, prompts and skills | Do they describe the final behavior once? Remove text about discarded approaches. Link to the source of repeated instructions when readers can access it and the instructions still work. |
| Flags, nested branches or wrappers that obscure the main path | Can a direct call, clearer domain name or early return make the path easier to follow without losing a useful boundary? |
| Repeated queries, conversions or scans | Can one result serve both uses? Check freshness, ordering and side effects. |

Apply [KISS](../principle-kiss/SKILL.md). Keep the original when the only gain is fewer lines. For example, reuse a parsed value from the same immutable input. Keep two reads when the second must observe a write between them.

## 4. Verify the result

Make one small change at a time. Recheck the affected behavior after each edit. If it changes or verification fails, undo only your own simplification, rerun the affected checks and report what failed. Apply each improvement that is verified and authorized. Report bugs, behavior changes and broader redesigns separately.

Inspect the resulting diff for scope. Summarize meaningful edits and the checks that passed or remain blocked. If nothing improved, say so. Leave final review, commits and publication to the caller.

[Sources and checks](references/grounding.md)
