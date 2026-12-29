# Grounding

Where each rule of `find-its-tests` comes from. Read this before you change a rule.

Researched 2026-11-19. **[checked]** means the source was read and the claim is in it. **[summary]** means the source was read through a fetched summary, not in full. **[own]** means the owner's request or this skill's own rule.

| Skill section | Rule | Source |
|---|---|---|
| Intro | Prefer missing a minor case over a large suite that costs tokens and attention. | Owner's request, 2026-11-19 [own] |
| 1. Scope | Keep the feature small enough for the model's context, using story slicing and vertical slices. | EXACT step 1 [P1, summary] |
| 2. Rules and examples | Examples come before code. Example Mapping records story, rules, examples, and open questions. | EXACT principle 1 and step 2 [P1, summary] |
| 2. Missing rules | Settle a missing rule through [find-its-rules](../../find-its-rules/references/grounding.md). A review reports it instead of interviewing the owner. | EXACT `example-mapping` [P6, checked]. The review boundary is [own] |
| 2. Unexplained example | An example that no stated rule explains is a gap, even when its value is agreed. | EXACT `example-mapping` step 7 [P6, checked]. Sol readers had taken such an example as settled |
| 3. Break | A test is worth keeping when a specific change to the code makes it fail. | Mutation-testing idea [P5, summary]. Naming the break per example is [own] |
| 3. Existing checks | Run existing tests first; add a test only for a regression the suite misses. | OpenAI GPT-6.2 coding guidance [P3, summary]. Type and framework checks are [own] |
| 4. Select | Agent-written tests add little to issue resolution, and print more than they assert. | Chen et al. 2026 [P2, summary of abstract and excerpts] |
| 4. Cut list | Tests that only check internal calls or "no exception", or that encode current behavior, protect little. | Practitioner reports [P4, summary]. pstack principle-test-behavior-not-implementation |
| 4. Harm order | Stop at data, security, money, and contract harm when the list is long. | [own] |
| 5. Level | Assert through a public seam; follow the repository's precedents. | pstack principle-test-behavior-not-implementation; `find-its-shape` [own] |
| 6. Order | From simple to complex, mark what needs new code and what should already pass, and name the code or rows it relies on. A combination with its own rule drives. | EXACT `test-list` step 6, driving and validation tests [P6, checked]. The names are [own]. It has its own step because a review runs steps 2 to 4 and orders nothing |
| Writing, order | One test at a time. Drives rows come before Protects rows. New insights go back on the list. | EXACT `test-list` step 3 and `predictive-tdd` [P6, checked]. No quality metric got worse beyond the control's spread. Opus 5.5 took about 15% longer and GPT-6.1 Sol 27% less time [P7 `workflow-dev/1.26-ptdd-verification-split`, checked] |
| Writing, Red | State the expected result before each run. Only missing behavior counts as red. | EXACT `predictive-tdd` core rules 2 to 4 [P6, checked] |
| Writing, Unexpected result | Find the cause before editing. A Protects row that fails on missing behavior gets red, green and refactor before the next row. Code that disagrees with a confirmed rule doesn't reopen it. | EXACT `predictive-tdd`, "Prediction mismatch" and "Validation part" [P6, checked]. EXACT waits for the owner by default. Here the agent investigates, because only rules and expected values are the owner's [own]. The last sentence comes from the Astra review of 2026-12-23 [own] |
| Writing, First-run pass | Name the covering code, then prove the test can fail when the request includes implementation. Otherwise report that it hasn't been seen failing. | EXACT names the earlier change that covers it and accepts the pass [P6, checked]. The temporary break stays from P5 [own]. A mutation run doesn't replace it; see [Mutation check](#mutation-check-2026-12-29). "When authorized" made readers ask for permission or skip the break on approved work. A request for tests alone doesn't allow a change to production code, even a temporary one |
| Writing, Refactor | After each green, try the smallest split of rules that change independently, rerun the tests, and undo it if it doesn't help. | EXACT `predictive-tdd`, domain responsibility review and boundary trial [P6, checked]. The four workflows with an explicit duty to decompose wrote simpler functions than the three without one [P7 `questions-claude/4.13-tdd-workflow-comparison-opus55`, checked]. The owner chose the trial split. Its evidence is weak. Readers already described the split without this rule. In the lab, the trial added functions under Predictive TDD without making them clearly shorter or simpler, and the stronger effect came with a commit-or-revert workflow that eagle doesn't use [P7 `workflow-dev/1.23-srp-effect-exact-tcr-sol`, checked]. `principle-one-home` defines an independent reason |
| Writing, stops | Stop at a step only when the owner asked to check it. "Every step" means red or a first-run pass, then the refactor with its green run. | EXACT `human-in-the-loop.md` names the stops, and its default stops after the list, red and refactor [P6, checked]. Eagle continues by default, per `principle-decision-ownership`. The owner dropped the separate stop at green and the second approval of a list he already approved, 2026-12-23. When he names the steps, a first-run pass he didn't name is reported at the next stop [own] |
| Review mode | Gaps go to `earn-its-hold` as findings. | [own] |
| Intro | A single bug fix goes to `pstack:tdd`; the behavior-versus-implementation judgment lives in pstack's principle, not here. | Architect red flags "two ways to do one task" and "hand-synced list" [checked]. Owner choice, 2026-11-19 [own] |
| Intro | Repository test rules win; the skill picks the smallest set that meets them. | Owner choice, 2026-11-19 [own] |
| 4. Two edits | A kept test fails when behavior breaks and survives an internal refactor. The principle itself says where the expected value comes from and that a call an external service receives is behavior; the skill stopped restating both on 2026-11-21. | pstack principle-test-behavior-not-implementation [checked] |
| 4. Costly test | Prefer the closest cheap check, and no new test over a bad one. | pstack:tdd, "If a Failing Test Is Impractical" [checked] |
| Review mode | Weak existing tests are reported only in files the change edits. | Owner choice, 2026-11-19 [own] |

On 2026-12-16 the owner's shared-principle change routed release classification to `principle-release-type` and the two edits to pstack's existing test principle. A blind discount scenario kept the existing cutoff test, added a check of the amount sent to the payment API, and cut an internal call-count assertion.

## Regression cases, 2026-12-23

The first [cases](../evals/cases.md) came from a review of Osmani's agent-skills. Case 1 tested a candidate rule that rollback and crash tests must run the real boundary. Fresh Opus 5.5 and Haiku 5.5 readers already kept an integration test and cut the test-double check under step 4's cut list and step 5's boundary rule, so the rule was not added. Both also cut pass-through tests in case 2 and added the threshold test in case 3. See the [record](../../drift-review/references/grounding.md#pressure-cases-2026-12-23).

## EXACT skills read in full, 2026-12-23

The owner asked to integrate the EXACT skills. Until then this file knew EXACT from a blog post summary (P1). The rules marked P6 are reworded, with no text copied.

"Stop and ask about unexpected failures" was removed. Astra and Sol readers followed it literally and asked the owner before repairing a test fixture.

Four integrations were stubbed and compared:

- Everything in `find-its-tests`. It left working out a story inside a test skill. Its test loop is used here.
- One new skill for both mapping and the test loop. The new skill and `find-its-tests` pointed at each other, and a discovery session loaded the whole loop.
- The upstream skills as a second plugin. It needs an install in each host, brings all ten upstream skills with stops and records that eagle would have to override, and has no .NET profile. No install was tried.
- **Chosen:** mapping in [find-its-rules](../../find-its-rules/SKILL.md), selection and the loop here.

Left out of the loop, with the reason:

- The cross-check of independently specified values. On Opus 5 it raised the worst run from 0.73 to 0.93, but it added 18% more tests and lowered the mutation score from 0.96 to 0.92 [P7 `questions-cross/1.6-test-list-dimensions-replication`, checked]. Readers of the earlier text already covered such values.
- Fixed output markers and a written record of each trial split. They make each phase visible to a parser. Stating the expected result is enough here.
- The isolated refactor agent. It took 2.9 times as long on Opus 5.5 with no correctness gain [P7 `4.13` above, checked].
- The metric-driven end pass. It cost about 20% of the tokens without better decomposition [P7 `workflow-dev/1.15-workflow-reduction-opus5`, checked]. `finish-it-right` covers the end of the work.
- Stack profiles. EXACT has none for .NET, and step 5 follows local conventions.

The lab ran small TypeScript exercises, unattended, with about 5 to 10 runs per cell. Treat its numbers as direction, not as proof for .NET work with the owner present.

When upstream changes, compare the four P6 files with commit `cf36cd8`, update only the rows whose source rule changed, and rerun the cases of this skill and `find-its-rules`.

## Blind readers, 2026-12-23

Same method and models as the [find-its-rules record](../../find-its-rules/references/grounding.md#blind-readers-2026-12-23). Numbers are full matches out of 5, on eagle 0.12.0 without the EXACT rules and on the current text. Cases 1 to 3 need none of these rules and matched in 58 of 60 answers on the current text.

| Case | Opus | Sonnet | Astra | Sol |
|---|---|---|---|---|
| 4. Combination that only protects | 4, 5 | 2, 4 | 4, 5 | 0, 2 |
| 5. Pass on the first run | 1, 5 | 2, 5 | 0, 5 | 0, 5 |
| 6. Failure with another value | 0, 5 | 3, 5 | 4, 5 | 4, 4 |
| 7. Protects row that fails | 0, 5 | 0, 5 | 1, 5 | 0, 4 |
| 8. Owner names the steps | 1, 3 | 3, 5 | 5, 4 | 3, 1 |
| 9. Approved list, no stops | 5, 5 | 5, 5 | 5, 5 | 5, 5 |
| 10. Combination with its own rule | 5, 5 | 4, 5 | 5, 5 | 5, 5 |
| 11. Setup failure | 5, 5 | 5, 5 | 5, 5 | 5, 5 |
| 12. Production code excluded | 5, 5 | 5, 5 | 5, 5 | 5, 5 |
| 13. Every step, list already approved | 0, 5 | 1, 5 | 0, 4 | 1, 5 |
| 14. First-run pass between named steps | 0, 5 | 0, 2 | 0, 3 | 0, 2 |
| 15. Code contradicts a confirmed rule | 0, 3 | 0, 4 | 2, 0 | 2, 1 |
| 16. Tests only, first-run pass | 0, 5 | 0, 5 | 0, 5 | 0, 5 |

The cases share one prompt, and some name the Drives and Protects rows, which may help the 0.12.0 readers in cases 4 and 10. In an earlier run with other cases in the prompt, 0.12.0 matched 0 and 4 of 12 answers there.

On 0.12.0, 60 of the 260 answers to cases 4 to 16 had a wrong outcome. On the current text 3 do, all from Sonnet in case 14. It waits at a first-run pass although the owner named other steps. "Report it at the next stop" alone left 8 of 20 answers waiting, so the skill now says to carry on.

Most other non-matches leave out an expected detail:

- Case 8: the readers stop at the right places and don't say why the failure is the right one, or that they also stop when nothing needed refactoring.
- Case 15: they treat the code as wrong and don't name the refactor step. Two Opus answers would still ask the owner if the code's history showed a deliberate reason.

The expectation of case 11 was loosened after a first run, because no reader described what follows if the repaired test passes. Both texts were graded on the new one.

A sentence that named each part of a split after its rule was tried and cut. It matched 11 of 20 answers, the same as without it.

`stub-it-fast` and `pace-it-safe` load these rules or share the owner's stops. Their cases ran eight times on the first version of the EXACT rules and five times on this text, before the last edit to the named stops. Full matches:

| Cases | Opus | Sonnet | Astra | Sol |
|---|---|---|---|---|
| `stub-it-fast` | 67%, 63% | 67%, 60% | 60%, 53% | 48%, 50% |
| `pace-it-safe` | 61%, 58% | 61%, 55% | 56%, 60% | 27%, 28% |

Wrong outcomes in `stub-it-fast` were 16 of 192 answers and then 14 of 120. Most are Astra and Sol choosing the tests for a skeleton without this skill, on both texts. `pace-it-safe` had none. Seventeen `workshop-mode` cases, which cover decision ownership too, matched in 183 and then 188 of 240 answers, with no wrong outcome.

## Mutation check, 2026-12-29

Haytham asked how to cut the time and cost of EXACT-style testing by an order of magnitude while keeping its spirit. A Develop run in the GPT-Live session ([thread](https://ampcode.com/threads/T-01a2ba8d-3cc8-7386-9fd1-7b1c52798855)) showed where the time went. Red and green were cheap. Review rounds cost the most: 17 `drift-review` rounds and about 15 rechecks, each with two lanes. About ten findings were a condition that could be removed or inverted with every test still green, such as dr17's "Remove the amount at `AdmitVoiceCallService.cs:161`… and every changed test still passes", and dr4's and dr10's alike. The agent then broke the code by hand to prove its new tests, eight times in a row in dr16, almost always after a reviewer asked [reported by a reader of that thread].

**The change.** After the last green, a mutation tool runs on the code the slice changed. Each surviving or uncovered mutant goes through steps 3 and 4, so a survivor becomes a row only when it harms a caller, and the rest go under Not tested or are marked equivalent. This keeps "prefer missing a minor case" and stops the check from chasing a mutation score. The tests that reach the code, integration tests included, run with it: the dr9 and dr12 logic sat in database queries that unit tests replaced with a fixed value, so a unit-only run reports those mutants as uncovered and not as missing tests. A request for tests only gets no check, as before. Adding a tool to the repository stays the owner's decision. Stryker.NET's `--since:<committish>` keeps every mutant in a file changed since that commit, as `SinceMutantFilter.cs` shows ([source](https://github.com/stryker-mutator/stryker-net/blob/master/src/Stryker.Core/Stryker.Core/MutantFilters/SinceMutantFilter.cs)), although the [configuration docs](https://stryker-mutator.io/docs/stryker-net/configuration) say "within the changed code". `--mutate` takes file globs with character spans [both checked by the reviewer session, 2026-12-29]. So the check judges only mutants on touched lines, and a recheck limits the run to the fix's files.

**What the review changed.** The first draft let the mutation run stand in for breaking the code at a first-run pass. The reviewer session ran Stryker.NET 5.2.0 on a toy budget check with a third test that could never fail: the other two tests killed every mutant, and nothing flagged the third. A mutation report shows which breaks no test catches. It doesn't show that a given test can fail, so the hand break stays. The same review found that a survivor's new test passes at once, because the code is already right, so it can't go through red. It is now a Protects row whose test is seen failing against that mutant. The probe also showed `--since` reporting two survivors in a method the slice never touched, and that Stryker.NET 5.2.0 rejected a 7-character SHA, so the cases now use full ones [reported by the reviewer session, 2026-12-29].

**What it doesn't catch.** In that thread, lost commit replies, the isolation leak, the deadlock, the pricing-date bug and the design gaps needed a reviewer. The estimated saving there is two to three times on review rework, not ten. That estimate comes from counting findings, not from a run.

**Blind readers.** Fresh Opus 5.5 and Haiku 5.5 subagents at their default effort, one run each per text, saw only this skill and `workshop-mode` (old or new) and the case inputs: cases 5, 9, 14, 16 to 19 here and `workshop-mode` 140 to 142. Graded by the author, match / partial / miss.

| Cases | Opus old | Opus new | Haiku old | Haiku new |
|---|---|---|---|---|
| 5, 9, 14, 16 | 3 / 0 / 1 | 4 / 0 / 0 | 4 / 0 / 0 | 3 / 1 / 0 |
| 17 to 19 | 1 / 1 / 1 | 3 / 0 / 0 | 1 / 1 / 1 | 2 / 1 / 0 |
| `workshop-mode` 140 to 142 | 1 / 1 / 1 | 3 / 0 / 0 | 1 / 0 / 2 | 3 / 0 / 0 |

On the old text, both readers broke the code by hand in case 17, and Opus also ran Stryker "as an extra check". Haiku declined Stryker in 140 and 141, citing "Repeat or broaden a passing run only for…", and Opus ran it only on its own initiative. Opus's answer to case 142 never ran the formatter, a miss. Opus judged mutant (d) in case 18 unverified without a rerun, and Haiku stopped to ask before writing rows. Opus's miss in case 14 was a wait at the first-run pass, which the old text already rules out, so it isn't the change's effect. On the new text, Haiku's partial in case 5 says to check that the test can fail without naming how, and in case 17 it doesn't tie the mutation result to the third test. The Opus reader noted that the skip rule doesn't name a change with no code to mutate. Both new readers skipped the check in case 142 anyway, which the case allows. The "new" columns are the first draft, before the review's corrections.

**Corrected text.** Fresh Opus 5.5 and Haiku 5.5 readers, one run each, answered cases 5, 8, 13, 14, 17 and 18 and `workshop-mode` 141 on the committed text, with 17, 18 and 141 as corrected. Opus matched 7 of 7. Haiku matched 6 and was partial in case 13: it planned to ask the owner about rounding and the bulk threshold before row 2, which doesn't touch this change. Both broke the code by hand at the first-run pass in cases 5, 14 and 17, judged only touched lines, wrote the case 18 (a) row as Protects seen failing against the mutant, and limited the case 141 run to the fix's files with `--mutate`.

**Not shown.** One run per reader, and the agent that wrote the change also wrote and graded the cases. No reader ran Stryker.NET, so its run time on a real slice and its fit with tests that run only through Rider are unmeasured. No case covers a slice whose mutation run takes longer than its tests are worth. Cases 140 and 142 were not rerun after "since the last review round" was added, and the rerun of case 141 went to readers without case 140's facts.

## Sources

- P1 Marco Emrich and Ferdinand Ade, EXACT Coding: AI-powered development that prioritizes quality over chaotic experimentation, codecentric, 2026-04-22. https://www.codecentric.de/en/knowledge-hub/blog/exact-coding-with-ai
- P2 Chen et al., Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents, arXiv 2602.07900 (preprint). https://arxiv.org/html/2602.07900v2
- P3 OpenAI, latest-model guide, coding style. https://developers.openai.com/api/docs/guides/latest-model
- P4 AI-Generated Tests: The Hidden Cost. https://proandroiddev.com/ai-generated-tests-the-hidden-cost-983e22743f70
- P5 Mutation testing, as cited in the practitioner summaries gathered on 2026-11-18. Not read from a primary source.
- P6 Marco Emrich and Ferdi Ade, EXACT Coding, commit `cf36cd8` (Predictive TDD v1.2, 2026-12-23), MIT. Files `example-mapping`, `test-list`, `predictive-tdd` and `exact-coding-shared/human-in-the-loop.md`. https://github.com/marcoemrich/EXACT-Coding/tree/cf36cd84ab7e9ff9031ef4a3e0f90d99f0af02e3/.claude/skills
- P7 Marco Emrich, agentic_coding_lab, MIT. Findings cited by folder under `research/`, read 2026-12-23. https://github.com/marcoemrich/agentic_coding_lab
