# Grounding

Where each rule of `haytham-mode` comes from. Read this before you change a rule.

This file starts on 2026-12-15 and covers the rules added then. **[checked]** means the author of this file read the source and the claim is in it.

| Skill section | Rule | Source |
|---|---|---|
| With pstack, table of moments | After `earn-its-place` passes a design or plan with design choices, and before code, `pstack:interrogate` runs on it, whether or not the owner asks. | PBI 13326, 2026-12-14: the owner asked for interrogate on the map join rework plans, and it found 10 verified defects in plan v1 and 12 in plan v2 before any code was written (`.ai-team/maps-join-rework/interrogate/verdict.md` and `interrogate-v2/verdict.md` in the product repository) [checked]. Blind runs of case 1 on the earlier text, where only poteto-mode's "Contested design → interrogate ... before shipping" applied, skipped interrogate before code 3 of 7 times [checked]. |

Blind runs on 2026-12-15, Sonnet at medium effort, with this skill and poteto-mode's SKILL.md. Case 1 on the earlier text ran interrogate before code 4 of 7 times. On the new text it did so 3 of 3 times. Case 2 matched 3 of 3 times on the earlier text and 1 of 1 on the new text; it guards the find-the-wheel moment and did not need a change here.

Coverage cases added after the skill review of 2026-12-15 passed blind runs on the current text, Sonnet at medium effort, one run each, before they were committed.
