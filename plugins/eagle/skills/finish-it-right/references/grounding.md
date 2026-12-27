# Grounding

## Prior art, 2026-12-17

**Problem (Stated).** Haytham wants an implementer to simplify working changes before review. The change must remain easy to check, preserve behavior and leave unrelated work alone. The owner chose the name `finish-it-right` for the proposed `simplify` step.

**Sources.** The numbered places follow [find-the-wheel](../../find-the-wheel/SKILL.md). All linked sources below were read.

1. **Found.** The retired Bot scout's scope decision, as it stood when `finish-it-right` was added, assigns added code to `simplify`. Its description of that tool was reported evidence.
2. **Found.** Bot scout, as it stood then, starts from passing checks. KISS, a principle retired on 2026-12-23, judged readability. Neither owns this pass. No separate agent notes surfaced in `.agents` or `.claude`.
3. **Not searched.** No other owner product or legacy implementation identified for this workflow.
4. **Found.** Installed pstack 1.22.0, `skills/deslop/SKILL.md`, lines 8–21, targets branch clutter and allows clear bug fixes. This pass separates behavior changes.
5. **Found.** Read three primary sources, the stated limit. [Anthropic's code simplifier](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/code-simplifier/agents/code-simplifier.md) edits recent work for clarity. Its language examples are project-specific. [Fowler's refactoring](https://refactoring.com/) keeps each small step working and leaves scope to the caller. [Google's review guide](https://google.github.io/eng-practices/review/reviewer/looking-for.html) checks complexity and tests from a reviewer's perspective.

## Solution comparison

A dash means the source gives no instruction for that use case.

| Implementer need | Bot scout | KISS | deslop | Anthropic | Fowler | Google |
|---|---|---|---|---|---|---|
| Edit the new code | Existing code | — | Branch | Recent edits | — | Review only |
| Judge clarity | Maintenance cost | Reader effort | Local style | Explicit logic | — | Complexity |
| Preserve behavior | Green baseline | — | Bug exception | Verify result | Each step | Inspect tests |

When `finish-it-right` was added, the workflow used `finish-it-right` for changed code and retained `bot-scout` for existing code. The current draft retires the separate cleanup command. No separate glossary entry surfaced. The reuse and repeated-read checks apply the same behavior constraint to contracts and side effects. The review-only limit follows [decision ownership](../../principle-decision-ownership/SKILL.md).

Open owner questions: none. The request and name are Stated. The historical tool description is Reported. No rule depends on that description alone.

## Validation

A fresh Astra reader at medium effort simulated [cases A–F](../evals/cases.md) without the expected outcomes. All six matched, including review-only scope and recovery with unrelated edits. These were instruction checks. No application code ran.

## Revisit the completed work, 2026-12-17

The owner asked for a fresh look at the whole implementation once the final design is visible. The opening prompt and guiding question capture that request. Steps 1 and 2 apply it across commits, including shared rules, dead code, discarded approaches and shortcuts. The scope includes older code only when the task made it obsolete or rewrote it. A narrower user request still controls.

A fresh Astra reader at medium effort simulated [cases A–J](../evals/cases.md) without the expected outcomes. All ten matched. Case G distinguished obsolete code from a configured entry point. Cases H–J checked sharing, shortcuts and explicit scope.

## Reconsider every deliverable, 2026-12-17

The owner asked Opus to correct gaps between the opening prompt and the steps. Opus 5.5 proposed reviewing the whole solution before local cleanup, covering all task deliverables and addressing shortcuts even without a local precedent. The pass can remove a whole mechanism or bring a split responsibility together. It preserves the existing scope and review limits. Tests tied only to discarded implementation details can go while coverage of required behavior stays.

A fresh Astra reader at medium effort simulated [cases A–P](../evals/cases.md) without expected answers. The decisions matched across the 16 scenarios, including removing a whole mechanism, protecting error coverage, restoring a disabled check and consolidating one rule across different implementations. The reader proposed removing the obsolete README section and checking the documentation in M, without explicitly mentioning replacement text. These checks exercise instruction interpretation only.

## One full run, 2026-12-22

The prompt audit found that a full recheck after each simplification repeats work. The owner approved a narrow recheck for each one and the full required checks once. Opus 5.6 and Astra 6.3, both at medium effort, answered the listed cases without the expected outcomes. All matched. Cases A, E, K, P and Q.

## Pressure cases, 2026-12-23

Cases R to T test checks weakened to reach green, a precautionary path with no shown benefit, and pressure to skip the pass after a clean drift review. Fresh Opus 5.5 and Haiku 5.5 readers matched them on the existing text, so the rules did not change. See the [record](../../drift-review/references/grounding.md#pressure-cases-2026-12-23).

## KISS inlined, 2026-12-23

The consolidation retired `principle-kiss`. Its one rule, prefer what a maintainer can most easily understand, change and verify even when it takes more code, now sits in step 2. See the [record](../../workshop-mode/references/grounding.md#workshop-mode-2026-12-23).

## Ask-the-wise on added names, 2026-12-23

The owner asked to consult ask-the-wise during the finishing pass. Step 3 runs `gang-of-design:ask-the-wise` read-only once per pattern on consequential types and names the task added that conventions and precedents leave open, and reuses an earlier answer. The pass applies the advice to names only this workspace uses and brings names others will depend on to the owner with the advice, as the names row in `principle-decision-ownership` requires. A review request still yields recommendations only.

Cases U to W test an internal class, a public API type and a review-only request. On the old text, Opus matched all three through workshop-mode's naming trigger, while Haiku kept the current name in U and skipped the consultation in W. On the new text, both readers matched V and W. Haiku's U was partial because it did not report the name it rejected. See the [full-review record](../../full-review/references/grounding.md#ask-the-wise-before-triage-2026-12-23) for the counts.

## Report the rejected name, 2026-12-23

The owner asked for step 3 to report each applied rename with the name not taken, because Opus 5.5 and Sonnet 5.6 readers applied the advice in case U without it. Names the owner decides now say "people outside this workspace", matching `principle-decision-ownership`. Blind Opus 5.5 and Sonnet 5.6 readers with `workshop-mode` loaded matched U and V on the new text, and scored 22 match, 1 partial on these cases each. Case L stayed partial for both. See the [record](../../workshop-mode/references/grounding.md#owner-names-scoped-to-outside-the-workspace-2026-12-23).

## Ask-the-falcon replaces ask-the-wise, 2026-12-27

The owner decided that design advice ships with this plugin, so the skill now runs `ask-the-falcon` on an added name where it ran `gang-of-design:ask-the-wise`. Only the name changed. A blind Opus 5.5 reader passed cases U, V and W on the old text, and another passed all three on the new. See the [record](../../workshop-mode/references/grounding.md#ask-the-falcon-replaces-ask-the-wise-2026-12-27).
