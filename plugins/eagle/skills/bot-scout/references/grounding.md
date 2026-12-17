# Grounding

Where each rule of `bot-scout` comes from. Read this before you change a rule.

Researched 2026-11-28. **[checked]** means the author of this file read the source and the claim is in it. **[reported]** means a research agent read it and the author did not. **[own]** means the owner's request or this skill's own rule.

The survey is a `find-the-wheel` record made on 2026-11-28, in the reply only. The owner's answers to its questions are dated 2026-11-28.

| Skill section | Rule | Source |
|---|---|---|
| Purpose | Leave the place cleaner; go further only when it is worth it and in the right direction. | Owner, 2026-11-28: "Leave the place cleaner that you found, walk the extra mile if, and only if, it is worth it and in the right direction." [own] |
| Purpose | A little better is enough. | R. C. Martin, "The Boy Scout Rule", 97 Things Every Programmer Should Know: "You simply have to make it a *little bit better* than when you checked it out." ([raw text](https://raw.githubusercontent.com/97-things/97-things-every-programmer-should-know/master/en/thing_08/README.md)) [reported] |
| Intro | Invoking the skill authorizes Build under `principle-decision-ownership`. | Owner, 2026-11-28: "Invoking this skill is asking for new work that should not be blocked by pace-it-safe." [own]. The other limits stay, from `pace-it-safe` step 2 [checked]. |
| Intro | "Leave what you find" does not apply. | Owner, 2026-11-28: "Invoking this skill is asking for new work that should not be blocked by The Leave No Trace." [own]. Leave No Trace principle 4, "Leave rocks, plants and other natural objects as you find them" (Wikipedia, a secondary copy) [reported] |
| Intro | Code only. | Owner, 2026-11-28 [own] |
| Intro | Boundary with `deslop` and `simplify`. | `pstack:deslop` checks "the diff against main" [checked]. `simplify` reviews "the changed code", from its tool description [reported]. |
| 1. Area | Tier 1 is the edited code; tier 2 is the extra mile. | [own]. `earn-its-place` step 3 says "refactoring of the code that this change must edit", and its last rule says "code that this change touches" [checked]. This skill defines the area once. Fowler counts "adjacent classes" in opportunistic refactoring [reported]. |
| 1. Green tests | Start from green tests. | Fowler, "Opportunistic Refactoring": "you should only refactor when your tests are green." ([page](https://martinfowler.com/bliki/OpportunisticRefactoring.html)) [reported] |
| 2. No codebase search | Read only the tier 2 code the change made you read. | Fowler: "a genuine danger of going down a rabbit hole" [reported]. The limit itself is [own]. |
| 2. Cost, not taste | Each candidate names a maintenance cost. | `haytham-mode`: "Tie each requested change to an observed failure or a concrete maintenance cost." [checked] |
| 2. Behavior | A behavior change is a finding, not a cleanup. | `pstack:deslop`: "Keep behavior unchanged unless fixing a clear bug." [checked] |
| 3. Facts | Gates, evidence, cost, flags, and slop come from `earn-its-place`; direction from `principle-follow-precedent` and placement from `principle-one-home`. | Owner, 2026-11-28, on what sets the right direction: "earn-its-place" [own]. Worth it: "cost S as principle-cost-of-change" [own]. |
| 4. Own outcome rule | The skill decides outcomes itself instead of running `earn-its-place` step 7. | [own]. Through step 7 unchanged, a cost-S rename reaches the last rule and gets Defer, because it removes no code (`earn-its-place` step 7, last row) [checked]. That would block the request. |
| 4. Tier 2 needs a cited direction | Build tier 2 only toward a cited precedent or a fence's alternative. | Owner, 2026-11-28: "if, and only if, it is worth it and in the right direction" [own]. `principle-follow-precedent` selects the example. `principle-precedent-risk` defines the fence [checked]. A pure deletion counts as a direction: `earn-its-place` step 6 scores "A deletion" +1 on the Simplest option lens [checked], and `pstack:principle-subtract-before-you-add` says "Default to subtraction" [checked]. |
| 4. Total cost S | The Build rows together cost S. | [own]. Google, "Small CLs": it is up to developers and reviewers "to decide when a refactoring is so large that it will make the review more difficult" ([page](https://google.github.io/eng-practices/review/developer/small-cls.html)) [reported]. Not confirmed by the owner. |
| 5. Same commit | Cleanups go in the same commit or pull request. | Owner, 2026-11-28: "Same commit or PR." [own]. This differs from Google's "usually best to do refactorings in a separate CL", which allows "small cleanups" inside the change [reported]. |
| 6. Report | Offers go in one numbered table. | `principle-decision-ownership` [checked] |

Kent Beck, *Tidy First?*: one page, "First, After, Later, Never" ([newsletter](https://newsletter.kentbeck.com/p/first-after-later-never)), was read in part behind a paywall [reported]. It asks whether to tidy first, after, later, or never, and it says the best reason not to tidy is "we're never going to change the behavior of the code ever ever again." No rule here rests on it. A search summary gave its cost condition for tidying first. That summary is not a source.

Blind dry runs on 2026-11-28, Sonnet at high effort, cases in `evals/cases.md`. The first run matched 8 of 9 cases. Case 4 came out Cut, because the constraint gate fired before the one-way-door rule. Fixes after it: a public name is a one-way-door flag and not a constraint failure; tier 1 and tier 2 are defined by members and by the code that was read; tier 2 cleanups need their own proof; a split or a merge is judged by the units it would create; and the report says "none found". Cases 3 and 4 were made exact. A second run of cases 2, 3, 4, 7, and 8 with a fresh agent matched all five. Fixes after the second run: the order for keeping Build rows when their total passes S, rule 3 reads the code that the cleanup would create, and Redundant needs a tool that already runs on the code. A third run of cases 10 to 13 with a fresh agent matched all four. It noted that a `using` directive has no tier; rule 2 cuts case 12 before the tier matters. The cases and the skill have the same author.

## Shared principles, 2026-12-16

At the owner's request, this skill now uses `principle-follow-precedent` and `principle-one-home` for direction and `principle-decision-ownership` for choices. Invocation still authorizes only cleanups that qualify for Build.

Blind runs covered all 13 cases in `evals/cases.md`. Cases 4, 8, 9, 10 and 13 now spell out the relevant tier, cost or proof. Fresh readers offered the public rename, kept the combined cleanup cost at S, and corrected a misleading local even though an optional analyzer could do it. A separate choice between equally valid names went to the owner.

## Review checks, 2026-12-16

The review separated precedent selection, fence content and the report format in the source map. A blind run of cases 1–18 kept the Build rows within S. In 14–18 the reader cut the cosmetic rename, required proof for both unverified cleanups, offered the tier 2 rename and flagged the conflicting cross-module estimate. A separate run of the five earlier inputs identified its assumptions about cost and proof.

## Finish it right, 2026-12-17

The owner named the proposed post-implementation simplification pass `finish-it-right`. [Cases A, B and F](../../finish-it-right/references/grounding.md#validation) checked timing, scope and review-only behavior.

The owner's [completed-work prompt](../../finish-it-right/references/grounding.md#revisit-the-completed-work-2026-12-17) assigns code made obsolete by this task to `finish-it-right`. Other pre-existing cleanup stays here.
