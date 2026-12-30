# Grounding

## Prior art, 2026-12-30

**Problem (Stated).** The owner wanted to look back at a change once it, or a large part of it, is built: "the trigger for me was trying to find how things worked out and where we should have made a different decision", and "another side are if decisions can be enhanced." He named the skill `connect-the-dots`.

**Sources.** The numbered places follow [find-the-wheel](../../find-the-wheel/SKILL.md). The after-action review, ADR and Duke sources were read where they define the method; Evans in chapter 8; the reflexion models in their abstracts and sections 2 and 3.

1. **None found** on decision retrospectives. `workshop-mode` records learning-debt lines, and only `review-desk` reads them back, for the same change.
2. **Found.** `finish-it-right` simplifies with hindsight, but runs once before `full-review` and Validate, so it sees no full-review, Validate or real-use outcome. `drift-review` covers the feature since the branch point and looks forward. `earn-its-hold` drops a claim that current evidence shows resolved, so a wrong call corrected during the work never becomes a lesson there.
3. **Not searched.** No owner product or legacy system with a decision retrospective was named, and the need concerns this workflow.
4. **Found.** Installed pstack 1.23.0, `reflect`, turns transcript learnings into skill edits after approval. It doesn't read decision records or review reports.
5. **Found.** The Army's after-action review ([TC 25-20](https://files.trex-arms.com/pdf/army/legacy/tc/tc_25-20_1993-09.pdf), [TC 7-0.1](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN42934-TC_7-0.1-000-WEB-1.pdf)) and [USAID's guide](https://alnap.hacdn.io/media/documents/pnadf360.pdf) ask what was expected, what happened, what went well and why, and what can be improved. [Nygard](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), [Fowler](https://martinfowler.com/bliki/ArchitectureDecisionRecord.html) and [Azure](https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record) keep a reversed decision and mark it superseded. Annie Duke ([Big Think](https://bigthink.com/my-classes/dealing-with-the-cards-youre-dealt/use-outcome-blind-analysis-to-evaluate-the-quality-of-your-decisions)) names "resulting": judging a decision by its outcome alone. Evans, *Domain-Driven Design* ch. 8, refactors toward a deeper model once building shows it. Murphy, Notkin and Sullivan's reflexion models sort plan against code into matches, divergences and absences.

## What each rule takes

| Rule | Source |
|---|---|
| The four outcomes | After-action review for expected against actual and "what can be improved". Enhance from Evans. Unknown from [evidence](../../principle-evidence/SKILL.md), so the word keeps one meaning. |
| Knew then or know now, with dated evidence | Duke on resulting. The plan first had an outcome-blind reader confirm each knew then. The design review showed that reader sees only the decision's own sources, so it can't see what a survey missed, and answered "Can't tell" on exactly that case. Dated evidence replaced it. |
| Read the reflog last, and never infer a reason | `pstack:interrogate` on the story found that drift-review corrections happen before the first commit and a reset commit survived only in the reflog. |
| Lessons outside `earn-its-hold` | The same interrogation: `earn-its-hold` drops resolved claims. |
| Enhance needs evidence from the work; changes that keep behavior apply, the rest are follow-ups | Owner, 2026-12-30, picks 7b and 8b. |
| Repository decision drafts | Owner, pick 9b. |
| Resume point when no decision records exist | The design review: a change with no plan has nowhere else to keep them. |

## Validation, 2026-12-30

Fresh Claude Opus 5.6 and GPT-6.3 Astra readers at medium effort answered [cases 1–18](../evals/cases.md) from this text and the two linked principles, without the expected outcomes. Both matched the outcomes, and both stalled in the same places. "A wheel found later" sat under Enhance, so a library released after the survey read as either outcome. "Unknown" was both a timing label and an outcome. Unknown had no route. A library swap counted as a change that keeps behavior. Case 16 didn't say whether `find-the-wheel` lacked the rule. Enhance now improves the same choice and Should have picks another. The timing label is **undated**. Unknown needs no route. A new dependency is a follow-up. A skill edit is drafted only when the rule was missing or misleading, and case 19 covers a rule that existed.

On the revised text, new readers of both models matched all 19 cases. They asked whether one finding can take two routes and what a resume point is outside workshop-mode. The text now says both.

`drift-review` then found eight gaps, through its blind readers and static reviews:
- A narrowed decision had no outcome. It is now an Enhance already applied.
- A harmful knew then sent to `earn-its-hold` could lose its lesson. Every finding now takes each route that fits.
- An improvement to pushed work had no route. Follow-up now takes every other Enhance.
- A decision with no recorded expectation could be called Held. It is now Unknown, "expected result not recorded".
- A routine reset read as a reversal. A reset now counts only when its content is missing from the code.
- Failures first shown by a review got different labels. They now date from that report.
- A question about how decisions worked out could edit code. It now only recommends.
- A skill edit was drafted for a rule the skill has today.

Cases 20 to 24 cover the first five. Failure dates are in cases 1, 3 and 4, the question in case 13, and the existing rule in cases 16 and 19.

On the text before the Output changes below, fresh Claude Opus 5.6 and GPT-6.3 Astra readers at medium effort matched all 24 cases. Their answers are saved outside the repository with the case inputs. Doubts left that changed no outcome: a reversal with no reason read as Should have by both, though Unknown crossed their minds; "reopen condition" appears under both Enhance and Should have; whether log output counts as behavior.

**Hand run.** The developer session ran the pass by hand on `ee067a8..bd5ef00` and the local reflog for those dates. It produced five decisions:
- The mutation check is Unknown: an order of magnitude was asked for, and two to three times was estimated from counted findings.
- Replacing the hand break with the mutation run is Should have, knew then. The rejected draft cited Stryker.NET's configuration page as checked on 2026-12-29, and that page's `disable-bail` entry says a default run hides a test that kills no mutants. The route is a lesson with no skill edit, because `find-the-wheel` already says to open a page in full before citing it. The hand run first labeled this know now. The reviewer found the cited page, and the skill now says to check the sources the decision cited first.
- Taking a survivor through red is Should have, know now, with a lesson.
- The `--since` scope is an Enhance already applied.
- `bce92d0` is Should have, undated, with "reason not recorded".

After "check the sources the decision cited first" was added, fresh readers of both models reran cases 1, 3, 4 and 21 and matched all four. Both treated log output as behavior, which the skill doesn't define.

The review of the workshop-mode change then moved the tracked-place proposal from the Lesson route to Output, so capture lines alone trigger it, and the report is now saved with the decision records or at the resume point, so the packet can link to it. Fresh readers of both models matched case 14 and the new case 25 on the tracked-place wording, before the report was saved. The reviewer's probe P1 and workshop-mode case 145 were the first runs to see the saved report. A later review found that saving the report contradicted the rule that a question or review run edits nothing, so only the run that may apply changes saves it.

**Full review.** The outcomes had no place for a decision that delivered less than expected while every alternative did worse: one reader found no outcome, the other picked Held with high doubt. Held now covers it with the shortfall stated (case 26). Both readers also called a cache narrowed because it broke a requirement already in its criteria an Enhance already applied, which loses the knew then lesson. Only a decision narrowed while it met its requirements is an Enhance already applied now (case 27). A Should have applied by Change now fitted both Change now and Follow-up, and its lesson was unclear, so Follow-up takes only what nothing applied, and a correction by Change now leaves a lesson (case 28). Fresh Claude Opus 5.6 and GPT-6.3 Astra readers at medium effort then matched all 28 cases. Doubts left that changed no outcome: what counts as harm to the current code, and whether log output is behavior.

These runs test how readers interpret the text and one past change. No agent ran the pass during live work.

**Left out.** A confidence level per decision (Azure), until two real runs can't tell a sound call from a lucky one without it. A run after the second slice, because `drift-review` already covers the feature so far. Handing lessons to `pstack:reflect`, until it accepts a list of findings as input.

## Look back on this change, 2026-12-30

The developer session ran the pass by hand on its own change, the three commits after 280b033, after the behavior check. It found 13 decisions held, four Should haves, all corrected before the push, and one Unknown: the expected result per plan row, which the next plan reviewed by `earn-its-place` and its look back would settle. It applied nothing. No workshop-mode run on another change has used the pass yet.

The owner confirmed on 2026-12-30 that a wheel found later is a Should have, because it replaces the choice, and accepted that Validate fixes a defect the pass finds even when the fix changes behavior. He chose this file and the skill's other grounding records as the tracked place for lessons in this repository.

Lessons:
1. **Outcomes from the cited sources.** Held first meant "delivered what was expected", so a sound decision that fell short had no outcome. Knew then: the plan cited Duke, who separates a decision from its outcome. When a plan defines outcome categories, turn each cited source's distinction into a case before drafting.
2. **Routes that overlap.** A Should have applied by Change now also fit Follow-up, and readers split on its lesson. Know now, from full-review. When a finding can take two routes, say which one wins.
3. **Writes against the agreed rules.** The first save rule had every run save the report, which broke R3: partway runs report only. Knew then, because R3 was agreed before the draft. Before adding a step that writes, check it against the rules on which runs may edit.

No eagle skill edit was drafted: `find-its-tests` already asks for boundary examples of each changed rule, and the plan had none for a sound decision that fell short, and `drift-review` caught the save rule. The fourth Should have is recorded in the [workshop-mode record](../../workshop-mode/references/grounding.md#look-back-on-decisions-2026-12-30).
