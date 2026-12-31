# Grounding

## Fresh-eyes revisit, 2026-12-31

**Problem (Stated).** The owner wanted to "caffeinate the agent to revisit work (or a step of it) and all its prior steps, assumptions, decisions, constraints, and look at it with fresh eyes. Maybe a rewrite-it session? Beyond PR review and refactoring." A trial of that idea on this skill's own change, 280b033..507fa15, found six problems the look-back below had missed. The owner then chose to merge the revisit into this skill, keep its name and drop the look-back at Validate.

**Sources.** The survey record, trial report, plan and its reviews are kept outside git under `.amp/in/` (`find-the-wheel/buy-you-coffee/`, `trials/buy-you-coffee/`, `plans/connect-the-dots-fresh-eyes/`, `artifacts/review-connect-the-dots-fresh-eyes-plan/`).
- CIA, [*A Tradecraft Primer*](https://www.cia.gov/resources/csi/static/Tradecraft-Primer-apr09.pdf) (2009), pp. 7–9, and Army [ATP 2-33.4](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN43899-ATP_2-33.4-001-WEB-3.pdf) §5-28 to 5-31: the four steps of the Key Assumptions Check, and "an analyst cannot effectively self-check".
- Huang et al., [Large Language Models Cannot Self-Correct Reasoning Yet](https://proceedings.iclr.cc/paper_files/paper/2024/file/8b4add8b0aa8749d80a34ca5d941c355-Paper-Conference.pdf) (ICLR 2024), and Kamoi et al., [TACL 2024](https://direct.mit.edu/tacl/article/doi/10.1162/tacl_a_00713/125177): self-correction in the same context without external feedback doesn't help and can hurt, and correction works with reliable external feedback.
- Claude Code [best practices](https://code.claude.com/docs/en/best-practices): a fresh reviewer helps because it hasn't seen the reasoning.
- Brooks, *The Mythical Man-Month*, ch. 11 and 19: a pilot redo to learn from, piece by piece. Spolsky, [Things You Should Never Do](https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i): old code holds fixes a rewrite throws away.
- Klein's premortem (HBR 2007, summary only): one question, "which premise broke?"

**What each rule takes.**

| Rule | Source |
|---|---|
| A fresh lane, never the session that made the decisions or the reviewer session | ATP 5-29, Huang 2024. In the trial, the check lane found five of the six problems, and the cross-run found the sixth. The reviewer's findings are among the decisions revisited |
| The caller starts every lane | `workshop-mode/references/sessions.md`: a lane never starts another lane. Plan review finding 1 |
| Raw sources first, missing sources named, never Held | The trial redo's rule. In the trial, the reader of the look-back couldn't place a run on a fresh clone on another machine |
| The repository's decision records among the sources | full-review finding 3. The look-back read them, and on a merged change with no plan a record may hold the only reason for a decision (case 43) |
| Key Assumptions Check, constraints traced to who set them | Primer pp. 7–9 |
| An expected result for each kind of decision | The trial redo. The look-back left types, names and Cut rows Unknown |
| New evidence allowed | Kamoi 2024. The look-back's "run no new review" had no rule for a reopen condition that fired after merge, a sandbox run or a bug report |
| Redo only when asked, or when a probe leaves doubt that would change the step | Plan review judgment call A: 8 of 10 must-be-true premises in the trial were below High. full-review finding 8 added the owner's request to the description and README (case 44) |
| The caller saves every file the redo wrote, ignored ones included, before it removes the worktree | full-review finding 2. In a fixture, a plan written to an ignored folder was missing from the diff, and Git removed the worktree without a warning |
| The redo gets neither the original's design nor its tests, and the cross-run runs both ways | Spolsky, and the trial: the original's case 26 caught the redo missing the shortfall rule full-review had added to the original |
| The redo never replaces the original | Owner, 2026-12-31 |
| Fixes go back to the caller, and the skill edits no code | The look-back said "record it" while a question run "edits nothing". Plan review finding 3 settled which fixes go back |
| Lessons where repository instructions keep decisions, with an owner row otherwise | `find-the-wheel` reads past decisions only there. The resume point isn't tracked |
| With no place for decision records and no review artifacts folder named, the full report returns to the caller | full-review finding 1. Neither Claude Code nor Codex names such a folder, and on Amp it is missing from a clean checkout (case 42) |
| A Defer whose condition fired after the work is Held, with a reopen follow-up | The trial's one reader of the look-back split between Enhance and Should have |

The outcomes, labels, dating rule, reflog rule and routes to `earn-its-hold`, Lesson and Repository decision carry over from the look-back below, with their validation.

**Not taken.** A light look-back mode, which the owner dropped. Reopen it if real revisits cost too much for routine items. Giving the redo the original's tests, until two real redos spend more relearning rules than the cross-run finds. A confidence level per decision, still deferred.

**Validation.** Fresh Claude Opus 5.6 and GPT-6.3 Astra readers answered [cases 1–40](../evals/cases.md) and workshop-mode cases 90, 101, 140 and 143 to 148 from the skill texts, without the expected outcomes. Both matched every workshop-mode case. In connect-the-dots they stalled in five places:
- A reversal with no recorded reason drew a lesson, because the look-back's rule against one had been cut.
- A cited-source reading of the dating rule gave know now in cases 21 and 27.
- In the fallback, it was unclear whether the lessons ride in the report and whether the owner row needs a lesson.
- A redo that beat the original was handed back to the caller to apply.
- Case 4 expected no lesson for a fix handed back, while case 28 expected one. Case 4 was wrong.

The text now restores the no-lesson rule and the old dating words, saves the lessons in the report with the owner row even with no lesson, and makes adopting any part of a redo a follow-up for the owner. On that text, fresh readers of both models matched cases 2, 4, 14, 21, 25, 27 and 28. Control case 7 matched on its route only: the label varied between Enhance and Should have, and with it the lesson. Round one also left gaps that this round didn't reopen: GPT didn't reach Should have in case 30, and both readers had doubts in 36, 38 and 40.

`drift-review` then found that nothing kept the cross-run readers blind, that the redo's worktree was removed before grading, and that a defect fix needing a new dependency fitted both routes. The lane now writes facts-only reader briefs and keeps the expected results. The caller saves the redo's diff and returns it before removing the worktree. Back to the caller excludes anything that meets a Follow-up condition (case 41). A revisit fix after Validate repeats the behavior check it touches (workshop-mode case 148). "Beat" became "passed every check both ways and did better on a measure the need names". The review also asked to restore the learning-debt lines as a source and the rule to judge a call by what was known then, to grade later steps as evidence only, and to sharpen cases 7, 30, 36, 38, 39 and 145.

On that text, fresh readers of both models matched cases 5, 7, 30, 35, 36, 40 and 41 and workshop-mode cases 145 and 148. Cases 37 to 39 left room until their facts said that the webhook swap changes behavior, that the work item requires the headerless health check, and how the one-day measure was taken. On those facts both models matched all three. Both read case 38 as knew then, because the requirement predates the plan, so the case now expects that, and case 39 now sends the missed requirement to `earn-its-hold` first. Doubts left that changed no outcome: whether a fix copied from a redo counts as adopting it, and what "harms the current code" covers for a maintainability requirement. No reader call set an effort, so each ran at its model's default, which Amp lists as medium. The answers are saved outside git in `.amp/in/blind/ctd-fresh-eyes/`. These runs test how readers interpret the text. No agent has run a revisit during live work yet.

**Full review.** `full-review` held the change on three gaps: a report had no place to go when neither the repository nor the host names a review artifacts folder, a redone plan in an ignored folder was lost when the worktree was removed, and the decision records had dropped out of the sources. It also showed that the reader rounds covered less than the first commit message claimed. Case 35 changed after its last read. Cases 1, 3, 6, 8 to 13, 15 to 20, 22, 24, 26, 29 and 31 to 34 were read only on the round 1 text, and round 1 left doubts there that later rounds didn't reopen. In case 8, whether the failed write still harms the current code. In cases 12 and 22, Enhance or Should have, knew then, which changes the lesson but not the route. In case 17, whether one row per decision and held decisions with `path:line` are two formats.

The text now adds the decision records to the sources, saves the redo's files before the worktree goes, returns an unsaved report to the caller, numbers the caller's steps, checks a missing reason as a premise before writing "expected result not recorded", compares a plan's examples with its test list, and covers a redo the owner asks for. Cases 42 to 44 are new, and case 28 again sends the copied helper to `earn-its-hold` first. On that text, fresh readers of both models matched cases 14, 23, 25, 28, 35 (with workshop-mode loaded), 42, 43 and 44. In case 39, GPT read the label as undated, because the case gave no date for the timed comparison. The case now dates it 2026-12-20, and fresh readers of both models then matched it. Doubts left that changed no outcome: whether the owner row and the capture-line row are one packet row or two, where an unsaved report waits while the owner picks a place, whether a decision stays Unknown after a redo that can't settle a factual premise, and whether a plan redo's brief includes the survey and the settled rules. One reader read "Either way, add an owner row" as applying even with a decision-record place, so it now says "Without a decision-record place". The reviewer's recheck readers of both models then matched cases 14, 25, 28, 42 and 43 on that wording, with no place row where decision records have a place. GPT still sent two rows for one place in cases 14 and 25, so workshop-mode now names the capture-line place as the same row as the place a revisit drafts. The answers and grading are saved outside git in `.amp/in/blind/ctd-fresh-eyes/`, GPT's round 5 and both round 6 answers condensed from the lanes' final messages, and the recheck in `.amp/in/artifacts/review-connect-the-dots-fresh-eyes-full/recheck-1.md`.

**Size.** The skill is about 1,235 words, against 955 before. The plan capped it at 956, and the cuts stopped where the next sentence held a rule a case tests. The full-review fixes added about 60 words.

## First live revisits, 2026-12-31

Two revisits ran during live work on 0.36.0: one on this skill's own change (1af7e81..2cd5f20), with its report in `.amp/in/artifacts/connect-the-dots-revisit-0.36.0/`, and one on a product PR in another repository. Both found gaps the blind readers had not.

| Rule | Source |
|---|---|
| Lessons go where repository instructions keep lessons or decision records, and the report goes there only when they keep reports there too | Both runs. In this repository, README:155 names a place for lessons only, so the old wording put the whole report into a tracked grounding file, and the caller had to override it. In the product PR the lane kept the lessons inside an ignored report and itself proposed moving them into the decision record they belong to (case 45) |
| The work's own claims of tests, reviews or checks are self-reports to check | The product PR claimed 3,154 passing tests for a commit they never ran on, and a screenshot from another code path. This change's own record overstated reader coverage three times. Each was caught only by checking the cited logs or answers (case 46) |
| The lane returns a brief for a probe that needs an agent | This change's revisit could not run its `find-the-wheel` probe, because a lane starts no lanes (case 47). The owner chose to add it, though the product PR's probes were all read-only |

**Checks.** Fresh Claude Opus 5.6 and GPT-6.3 Astra readers then read the 23 cases left on the round 1 text (round 7). Case 6 was unusable, because the reader file left out case 5. On the other 22, both models agreed on hand-back or follow-up. Opus added an `earn-its-hold` step in case 8. Labels split in cases 12 and 22, Enhance or Should have for duplicated code, which adds a lesson in case 12. In round 1 both chose Enhance. A fresh Opus 5.5 lane ran a `find-the-wheel` survey in a clean clone on a need two 12-30 lessons bear on, without being told lessons exist. It found the grounding files and their rule history, but read this file only on lines matching its search terms and cited none of the lessons. In this run, a lesson was found only where its words matched the need, though two lessons surfaced in part through the rule history they came from. On the new rules, fresh readers of both models matched cases 14, 25, 42, 43, 45 to 47 and workshop-mode cases 145 and 146 (round 8). After the drift-review fixes they matched cases 1, 14, 25, 32, 42, 45 and 47 on the final text (round 9).

Lessons:
1. **A rewrite under a size cap drops rules no case tests.** Seven rules from the look-back and five plan rules were cut in the rewrite, and reviews or readers restored them. Knew then: the plan set the cap at the old size against nine added rules, and the old cases were at hand. Before trimming, list each old and planned rule as kept, changed or dropped, and give each kept rule a case.
2. **Coverage claims come from the saved answers.** The commit message and this record overstated which cases readers matched, three times. Knew then: the answers were at hand, some only in the thread. Write each coverage claim from the saved answer files, and save every answer before citing it.

No eagle skill edit was drafted for either. `finish-it-right` and `find-its-tests` already cover dropped rules and boundary cases, and the second is a writing slip that the reviewer caught.

The live revisit also drafted L3, a rule that writes files needs one fixture run per kind of host before blind readers, and L4, placing a lesson is not applying it. The owner took up neither here. L4 goes to the separate structural lesson-check item.

**Size.** These rules bring the skill to about 1,345 words.

The sections below record the look-back version, 2026-12-30, as history.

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
