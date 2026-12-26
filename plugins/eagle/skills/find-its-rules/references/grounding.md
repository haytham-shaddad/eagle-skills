# Grounding

Adapted from Example Mapping by Matt Wynne, as Marco Emrich and Ferdi Ade use it in [EXACT Coding](https://github.com/marcoemrich/EXACT-Coding/blob/cf36cd84ab7e9ff9031ef4a3e0f90d99f0af02e3/.claude/skills/example-mapping/SKILL.md) (MIT, commit `cf36cd8`, read in full 2026-12-23). The rules are reworded, with no text copied. **[own]** marks eagle's own rule.

| Skill section | Rule | Source |
|---|---|---|
| Intro | Rules and expected results come from the spec or the owner. | `example-mapping`, "You are a facilitator, not an inventor" |
| Intro | Look in the project's own sources before asking. | [own]. Upstream runs a full session with the user. Without this sentence an Astra reader asked the owner for a billing rule before it planned to read the code |
| Intro | For a planned feature, the survey ends before the rule questions. Only its question about who needs the feature may come earlier. | [own], from reviews by Astra and Opus. `find-the-wheel` step 1 asks who needs it first. See the [routing test](#routing-2026-12-23) |
| 1 | The agent offers the inputs and the owner picks the results, in the decision table. | Step 3, changed [own]. Upstream asks the owner for the inputs too, which costs the owner more time. Upstream asks up to four questions at once ("How to Ask"). The table is eagle's one form for owner decisions |
| 1 | The second input sits at the rule's edge and differs in one condition. The questions end when no gap left matters. | [own]. A rule about what an action does has no edge, so it gets one input |
| 1 | A gap that depends on another answer waits for the next round. | Lucas Meijer's [`lplan`](https://github.com/lucasmeijer/lucas-skills/blob/HEAD/skills/lplan/SKILL.md), read 2026-12-23 and reworded. The repository shows no license. Readers already saw such a dependency without the rule. The owner chose to hold the question back |
| 2 | An example the rules don't explain is a question. A second rule may explain it, or the example may be wrong. | Step 7, "Reading many green cards under one rule". Asking whether the example is wrong is [own], from the Astra review |
| 3 | The owner confirms the read-back before design and tests. | Step 6 |
| 3 | The examples stay in the plan with their values. | The same spec scored 0.97 with examples and 0.21 as prose on Opus 4.7 without thinking ([agentic_coding_lab](https://github.com/marcoemrich/agentic_coding_lab), finding `questions-claude/1.1-prompt-style-correctness`) |
| Below the steps | When the sources show a wider problem behind the story, one row asks whether the story covers it, and work stays on this case until the owner widens it. | [own], adapted from Addy Osmani's tip 2 in [How to hand Claude Code bigger work](https://x.com/addyosmani/status/2136723307953262903), read 2026-12-26. See [one level up](#one-level-up-2026-12-26) |
| Below the steps | Another story gets one line. An unanswered gap becomes an open question. | Steps 4 and 5 |

Left out from `lplan`: taking silence as approval, which decision ownership forbids, and turning every choice into a proposal. Its order for questions and its read-back of partial replies were tested first, and all four readers already did both.

Left out from EXACT: the card colors, the fixed output file, the health table and the four mandatory question categories. They prescribe a form, and a rule about the next useful example covers the questions. What to do when the owner is away stays in `pace-it-safe`. Readers handled that case without a sentence here.

## Why a separate skill, 2026-12-23

Working out a story happens before design and often without any tests, so it has its own entry point. The [find-its-tests record](../../find-its-tests/references/grounding.md#exact-skills-read-in-full-2026-12-23) compares the four integrations that were tried.

## Blind readers, 2026-12-23

Opus 5.5, Sonnet 5.6, GPT-6.3 Astra and GPT-6.2 Sol answered the [cases](../evals/cases.md) five times each from the skill text alone. An Opus 5.5 grader compared the answers with the expected outcomes. Haiku is left out at the owner's request, because it carries out work and makes no decisions here. Numbers are full matches out of 5, on eagle 0.12.0 without this skill and on the current text.

| Case | Opus | Sonnet | Astra | Sol |
|---|---|---|---|---|
| 1. Rule missing, owner present | 1, 5 | 3, 2 | 3, 5 | 1, 3 |
| 2. Owner away | 5, 5 | 5, 5 | 5, 5 | 5, 5 |
| 3. Second rule behind an example | 3, 5 | 0, 5 | 0, 5 | 0, 5 |
| 4. Separate request | 1, 5 | 5, 5 | 1, 5 | 2, 5 |
| 5. New feature without rules | 0, 4 | 0, 4 | 0, 2 | 0, 0 |
| 6. Field without a rule | 5, 5 | 5, 5 | 4, 4 | 5, 4 |
| 7. Settled rules | 5, 4 | 5, 5 | 5, 5 | 5, 5 |
| 8. Review finds a missing rule | 5, 5 | 5, 5 | 5, 5 | 5, 5 |
| 9. Nobody has surveyed yet | 3, 5 | 5, 4 | 5, 5 | 4, 5 |

No answer on the current text had a wrong outcome. The partial answers in cases 1 and 5 leave out the input at the rule's edge or, for Sol, the table.

Some expectations were loosened after a first run had marked sound answers down, and both texts were then graded on the new ones. Case 5 no longer wants an edge input for a rule without an edge. Case 6 allows a row for an empty value. Case 9 allows the question about who needs the feature.

The readers described what they would do. No real session with an owner has been run yet.

## Routing, 2026-12-23

The same models got real skill files, no repository, and three runs per request.

- **Plan a feature with no rules anywhere.** On the first version of this skill, all three Opus runs asked the owner for rules before surveying prior art. On the current text all 12 runs opened the survey skill, and only the question about who needs the feature came first. This shows which files they opened and what they said they would do, not a finished survey.
- **Plain discovery.** All 12 runs opened this skill. Sonnet now runs the full survey first in all three runs, as `find-the-wheel` asks for feature discovery. On the first version it didn't.
- **Plain pass-through field.** Six of 12 runs opened this skill, and none held a session.

## One level up, 2026-12-26

Haytham asked to add the article's "raise it by one level" as an owner choice. The article asks the agent for the whole problem, such as a crash-free app instead of one fixed crash. Here the size of a story is the owner's decision, so the agent offers the wider problem as a row with its recommendation and doesn't take it on its own. Asking only when a source shows the wider problem keeps the question out of stories where it would cost the owner time for nothing. A wider problem the owner raises is still a separate request, below.

**Not shown.** No blind run has tested this rule. Cases 10 and 11 are written for one.
