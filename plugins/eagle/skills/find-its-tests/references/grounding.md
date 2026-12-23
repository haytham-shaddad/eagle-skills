# Grounding

Where each rule of `find-its-tests` comes from. Read this before you change a rule.

Researched 2026-11-19. **[checked]** means the source was read and the claim is in it. **[summary]** means the source was read through a fetched summary, not in full. **[own]** means the owner's request or this skill's own rule.

| Skill section | Rule | Source |
|---|---|---|
| Intro | Prefer missing a minor case over a large suite that costs tokens and attention. | Owner's request, 2026-11-19 [own] |
| 1. Scope | Keep the feature small enough for the model's context, using story slicing and vertical slices. | EXACT step 1 [P1, summary] |
| 2. Rules and examples | Examples come before code. Example Mapping records story, rules, examples, and open questions. | EXACT principle 1 and step 2 [P1, summary] |
| 2. Open questions | An unclear rule becomes a question, not a test. | EXACT Example Mapping and its rule "if something is unclear, stop and clarify" [P1, summary] |
| 3. Break | A test is worth keeping when a specific change to the code makes it fail. | Mutation-testing idea [P5, summary]. Naming the break per example is [own] |
| 3. Existing checks | Run existing tests first; add a test only for a regression the suite misses. | OpenAI GPT-6.2 coding guidance [P3, summary]. Type and framework checks are [own] |
| 4. Select | Agent-written tests add little to issue resolution, and print more than they assert. | Chen et al. 2026 [P2, summary of abstract and excerpts] |
| 4. Cut list | Tests that only check internal calls or "no exception", or that encode current behavior, protect little. | Practitioner reports [P4, summary]. pstack principle-test-behavior-not-implementation |
| 4. Harm order | Stop at data, security, money, and contract harm when the list is long. | [own] |
| 5. Level | Assert through a public seam; follow the repository's precedents. | pstack principle-test-behavior-not-implementation; `find-its-shape` [own] |
| Writing | Test list, then Red, Green, Refactor, one test at a time; new insights go back on the list. | EXACT steps 3 to 7 [P1, summary] |
| Writing, Red | For existing behavior, apply the break and see the test fail. | [own], from P5 |
| Review mode | Gaps go to `earn-its-hold` as findings. | [own] |
| Intro | A single bug fix goes to `pstack:tdd`; the behavior-versus-implementation judgment lives in pstack's principle, not here. | Architect red flags "two ways to do one task" and "hand-synced list" [checked]. Owner choice, 2026-11-19 [own] |
| Intro | Repository test rules win; the skill picks the smallest set that meets them. | Owner choice, 2026-11-19 [own] |
| 4. Two edits | A kept test fails when behavior breaks and survives an internal refactor. The principle itself says where the expected value comes from and that a call an external service receives is behavior; the skill stopped restating both on 2026-11-21. | pstack principle-test-behavior-not-implementation [checked] |
| 4. Costly test | Prefer the closest cheap check, and no new test over a bad one. | pstack:tdd, "If a Failing Test Is Impractical" [checked] |
| Review mode | Weak existing tests are reported only in files the change edits. | Owner choice, 2026-11-19 [own] |

On 2026-12-16 the owner's shared-principle change routed release classification to `principle-release-type` and the two edits to pstack's existing test principle. A blind discount scenario kept the existing cutoff test, added a check of the amount sent to the payment API, and cut an internal call-count assertion.

## Regression cases, 2026-12-23

The first [cases](../evals/cases.md) came from a review of Osmani's agent-skills. Case 1 tested a candidate rule that rollback and crash tests must run the real boundary. Fresh Opus 5.5 and Haiku 5.5 readers already kept an integration test and cut the test-double check under step 4's cut list and step 5's boundary rule, so the rule was not added. Both also cut pass-through tests in case 2 and added the threshold test in case 3. See the [record](../../drift-review/references/grounding.md#pressure-cases-2026-12-23).

## Sources

- P1 Marco Emrich and Ferdinand Ade, EXACT Coding: AI-powered development that prioritizes quality over chaotic experimentation, codecentric, 2026-04-22. https://www.codecentric.de/en/knowledge-hub/blog/exact-coding-with-ai
- P2 Chen et al., Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents, arXiv 2602.07900 (preprint). https://arxiv.org/html/2602.07900v2
- P3 OpenAI, latest-model guide, coding style. https://developers.openai.com/api/docs/guides/latest-model
- P4 AI-Generated Tests: The Hidden Cost. https://proandroiddev.com/ai-generated-tests-the-hidden-cost-983e22743f70
- P5 Mutation testing, as cited in the practitioner summaries gathered on 2026-11-18. Not read from a primary source.
