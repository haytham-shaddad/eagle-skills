# Grounding

Where each rule in `SKILL.md` comes from. Read this when you change a rule, or when a rule's disposition looks wrong and you need its intent.

Researched 2026-11-12. **[checked]** means the source was read and the claim is in it. **[inferred]** means the rule applies a source to a case that the source does not name. **[own]** means the rule comes from the dry runs or from the owner's request and has no outside source.

## Rules and their sources

| Skill section | Rule | Source |
|---|---|---|
| Intro | A triage, not a finder. One primary review lens runs in each pass, and the triage takes its output. | Owner's rule in `CLAUDE.md` [own] |
| Intro and step 3 | Supplied evidence can reconsider a recorded decision without a live PR. Assess current harm, decision validity, and next action; omit origin and merge verdict. | Owner's request for reconsideration on new information [own]. Final completion pass, 2026-11-14. |
| 1. Close the rows | A finding names a place and what goes wrong there. A technical debt item must trace to a specific artifact. | Kruchten, Nord, Ozkaya, principle 4 [G19, checked]. Requirement added after dry run 1 [own] |
| 1. Close the rows | Look up recorded entries before judging. Skip repeat triage only for the same instance with an established authorized acceptance or deferral, covered class and scope, and a currently supported assumption. Missing fields return the finding to normal triage. | ATAM's assumption principle [G18, previously checked]; repository register introduction separates recording from acceptance. Exact skip criteria are local policy [own], approved 2026-11-14 after review findings 4 and 6. |
| 1. Close the rows | Search relevant existing homes with available capabilities, including referenced resolved records. State partial scope and gaps. Verify resolution/refutation before Recorded. | Bounded discovery and precedence are local workflow [own], correcting review findings 5 and 7. Repository tracker instructions establish direct reads and comments, not guaranteed comment indexing. |
| 1. Close the rows | Assess the evidence before choosing a remedy. Advice alone cannot establish harm, a written standard, or a Precedent source. | Owner decision, 2026-12-12 [own]. Rules 6 and 10 can drop or defer a finding before anyone needs to choose a remedy. |
| 1. Close the rows | The rows close, and a new defect joins only when its harm would be Production. Send a major problem at once and do not let a change sit. | Google, Navigating a CL and The Standard [G5, G1, checked]. The closing rule itself is [own] |
| 2. Facts | Harm comes first. Treating all changes alike is a named pitfall, and high-risk changes get the extra scrutiny. | DORA, Streamlining change approval [G12, checked]. Class names are [own] |
| 2. Facts | Production includes failure of an agreed new capability or breach of an explicit operating requirement, even without an exception. Cite expected and actual results; optional wishes establish no requirement. | Local classification policy [own], approved 2026-11-14 to address prior review finding 2. No new external-source claim. Existing functional-loss policy is preserved. |
| 2. Facts | Evidence classes. "Technical facts and data overrule opinions and personal preferences." A style point outside the style guide is a preference and does not block. | Google, The Standard, principles [G1, checked]. Google, What to look for [G4, checked] |
| 2. Facts | A Health finding must name an effect on a reader, a caller, or a test. Without interest there is probably no debt. | Kruchten, Nord, Ozkaya, principle 2 [G19, checked]. Fowler, TechnicalDebt [G15, checked]. Wording added after dry run 1 [own] |
| 2. Facts | Introduced includes newly reachable or materially worsened harm caused by the change. Compare consequences with target; new lines alone do not decide origin. An absent new capability on target is not the same pre-existing failure of its new promise. | Google [G3, previously checked] distinguishes introduced complexity from surrounding problems. The causal before/after definitions are local policy [own], approved 2026-11-14 to address review finding 3 and align with requirement coverage. |
| 2. Facts | Cost later Grows or stays the Same. Debt charges interest only when someone works with the code. | Fowler, TechnicalDebt [G15, checked] |
| 2. Facts | One-way door as a cost fact. Reversible decisions "can and should be made quickly". | Amazon 2015 letter [G22, checked]. Moving the door from the harm rule to the cost is from dry run 1 [own]. The down-migration exception is from dry run 3 [own] |
| 2. Facts | Size only the future. | Sunk cost, Arkes and Blumer 1985 [G23, citation checked, wording unverified]. Owner's request [own] |
| 2. Facts | Record facts only where a rule reads them. Make one focused check, preserve Unknown, and assess whether it can change this finding's merge effect independently of other blockers. Labels and scores are not evidence of harm. | [own], revised with owner approval on 2026-11-14. Replaces the dry-run-2 default that invented a lower harm or Pre-existing origin. Review findings 1 and 8 identify the failure; the newer PR continuity note distinguishes evidence requests from speculative hardening. |
| 2. Facts | Release type is a sourced fact that only rules 2 and 3 read. The owner declares a Preview for a purpose that may be discarded or redone. Its facts are audience, data, and how other users stay out; the owner's decision alone counts. An undeclared release is GA. | Owner's request after a demo-only re-triage that the skill could not express, and owner decision that a demo needs no code gate [own], 2026-11-17. No launch-stage source was fetched. |
| 3. Rules, rules 2 and 3 | On a Preview, a holding row still holds. It is a GA gate candidate only when the failure harms only the Preview's own audience and data, is not One-way, and fails no criterion agreed for the Preview. The owner lifts each candidate by scoped acceptance. | Owner decision that a Preview blocker stays a blocker until accepted [own], 2026-11-17. Uses the existing scoped-acceptance lift. |
| 2. Facts | Precedent is a sourced fact for an Introduced Health row: an effect, in a reusable unit, with a Diverges, First, or Documented source. Novelty and forecasts are not sources. Release type and flags do not change it. A restack is named beside the fix size, not added to it. | Owner's request after a Preview triage deferred pattern-setting code [own], 2026-11-17. Consults: Fable, GPT-6 Astra, GPT-6.1 Terra (`precedent-rubric/synthesis.md` in the owner's working notes). The restack rule follows Fable: counting it would make a longer stack defer more. |
| 3. Rules, rule 5a | An Introduced, Verified Health Precedent holds the merge. It lifts through a verified fix or a scheduled deferral: owner acceptance, an installed fence, and a Follow up with a responsible role and a fixing milestone. | Owner decision that bad examples block, with a way to defer when a fix is scheduled soon [own], 2026-11-17. Deliberately narrows the earlier policy that Health never holds. Astra and Terra proposed the Hold; Fable proposed no Hold. |
| 2. Facts | A placement clause from `principle-one-home` names the mechanism and counts as evidence only with its observation; it is not a written standard or a Precedent source. A defect confined to one member's implementation is excluded, but a misplaced responsibility is a placement. A copy of an unfenced failing precedent is not a Precedent: its copies make cost Grow, and the row proposes a fence on the original. | Owner decision "Fix and fence" for copies [own], 2026-11-17. Consults: Fable (loophole sentence, copy rule), Astra (member narrowing). The placement clauses now live in `principle-one-home`. |
| 3. Rules | A release flag is a gate when it defaults off, is read at one point, is tested off, and names its removal trigger. It lifts a runtime Hold only when off makes the path unreachable outside the Preview, and never a Precedent Hold. A configuration option is not a gate. | [own], 2026-11-17. Repository precedent: citation footnote TDR 2026-10-08 (`Microsoft.FeatureManagement`, default false, one reader, expiry). |
| 3. Rules | Rules decide, nothing is scored. | `earn-its-place`, "Gates decide" [own]. Scores removed because a finding has no options to rank |
| 3. Rules, rule 2 | Hold on Verified Production harm that the change introduces. Nothing justifies a change that worsens the system, outside an emergency. | Google, The Standard [G1, checked] |
| 3. Rules, rule 3 | A supported conditional failure gets a focused check. Confirmed harm gives Hold; a refuted failure claim gives Drop; unresolved decisive facts give Check or Ask. Cost and reversibility inform remedies rather than evidence. | [own], owner-approved uncertainty increment, 2026-11-14. G22 discusses decision reversibility; it does not establish a merge rule or justify downgrading unresolved harm. No new external-source verification is claimed. |
| 3. Rules, rule 4 | A Pre-existing defect does not hold the merge and gets a filed work item. | Google, Handling pushback [G3, checked] |
| 3. Rules, rule 6 | Drop a Speculative finding. A reviewer does not block on personal preference. | Google, What to look for [G4, checked] |
| 3. Rules, rule 5 | A Verified user-visible regression is the owner's call unless the fix is small. Plausible regressions use step 2. Both remain in pass 1. | [own]. The Verified policy is unchanged. The uncertainty route was aligned with rule 3 on 2026-11-14. |
| 3. Rules, rule 7 | Tests belong in the same change as the code. A durable record that is now false is fixed with the change. | Google, What to look for [G4, checked]. Google, comments: explanations left in the review tool do not help later readers [G6, checked] |
| 3. Rules, rule 8 | Fix an Introduced Health finding now when the fix is S, or M while the cost later Grows. Deferred cleanup usually never happens. | Google, Handling pushback [G3, checked]. Google FindBugs Fixit: 44 percent filed, 16 percent fixed [G20, checked]. The size thresholds are [own] |
| 3. Rules, rule 9 | An optional Fix for a small Pre-existing defect in an edited file. `(if-minor)` lets the author resolve a comment only if the change is minor. Pay principal on the code that each feature touches. | Conventional Comments [G7, checked]. Fowler, TechnicalDebt [G15, checked] |
| 2. Facts | Design choice means remedies that differ in what callers see. | [own], from dry run 2. Without the limit, almost any Health row qualified |
| 3. Rules, rule 10 | A Design choice leaves the review as a Follow up. A pull request is a late place for a design conversation. "Don't let a CL sit around because the author and the reviewer can't come to an agreement." | Wilsenach, Ship / Show / Ask [G10, checked]. Google, The Standard [G1, checked]. This is looser than Google's rule for introduced complexity [G3] |
| 3. Rules, rule 11 | Accept only when a later change will meet the defect. Prudent debt in a rarely touched place may not be worth paying. | Fowler, TechnicalDebtQuadrant and TechnicalDebt [G14, G15, checked]. "An entry costs less than the fix" is from dry run 1 [own] |
| 3. Rules | A Hold lifts by verified remedy, effective documented operational mitigation, or explicit authorized scoped acceptance. Publication of its durable record is a separate pending action unless actual policy requires it. A proposed acceptance does not lift a Hold. | Repository explicit-decision requirement [own]. Publication separation is local policy, final completion pass. |
| 3. Rules | A Fix does not hold the merge. Unresolved blocking risk cannot become Fix merely because its remedy is small. | Unconditional non-blocking Fix is this draft's policy [own]. G2 supports approval when comments are minor, need no action, or the reviewer trusts they will be addressed; it does not establish this whole policy. G9 supports moving on with non-blocking suggestions. |
| 3. Rules | A second round reads relevant fixes, outstanding checks, and supplied evidence that challenges a recorded decision, without restarting unrelated findings. | [own], updated in final completion pass to reach new evidence outside the original rows. |
| 4. Record | Triage produces usable drafts or updates. Publication and assignment follow active authority and actual repository policy. Reuse existing items; a follow-up needs a concrete action and reason to track it. | G3 supports tracked follow-up and G17 reports low usefulness of comments without foreseeable action, as previously checked. Exact draft-only workflow is local policy [own]; automatic assignment or pre-merge publication is not inferred from those sources. |
| 4. Record | Entry content: place, mechanism, assumption, class, and the scoped decision with its authorizing source or proposed status. Reuse matching records; keep distinct mechanisms' decisions separate. | arc42 [G21] and ATAM [G18] support recording risks and assumptions, as previously checked. This exact content and reuse rule are local policy [own]. The Decision item was added in the 2026-11-14 recorded-decision increment. No new storage format is prescribed. |
| 4. Record | Reopen on a broken assumption or stronger evidence, including materially increased harm within the same class. Compare scope and consequence with the earlier decision. | ATAM [G18] and Fowler [G16], previously checked, support revisiting changed assumptions and context. The same-class clarification is local policy [own], added 2026-11-14. |
| 4. Record | Recurrence means a new instance and does not inherit the earlier acceptance. The earlier occurrence can be established even without acceptance. Recorded preserves an established decision for the same instance only while step 1's conditions hold. | Owner's request and recorded-decision increment [own]. A mechanism suits a recurring problem [G26, previously checked]. Recurrence does not itself establish a Hold, growing future cost, or a retained entry. Those follow the causal comparison, concrete cost driver, and current disposition. |
| 4. Record | A GA gate is owed before GA, not accepted for GA. Widening the exposure makes the defect newly reachable, so origin is Introduced and rule 4 does not apply. An evidence-only run at a GA declaration lists open gates as owed, without a blocking label. | [own], 2026-11-17. Uses the existing Introduced definition and broken-assumption trigger. |
| 4. Record | A fence is one entry in the nearest agent instructions, plus a code pointer where needed, naming the place, the alternative, and the linked Follow up. It rewords a line that teaches the shape and is not a remedy. A scheduled deferral reopens on a missed milestone, a copy, or a removed or contradicted fence. | [own], 2026-11-17, from the three consults. The milestone is a commitment the owner chose, not a revisit date. No run has measured whether agents obey a fence. |
| 4. Record | Time alone reopens nothing. | Fowler, TechnicalDebt [G15, checked]. No decision-record format in the research requires a date [inferred] |
| 4. Record | Recommend evidence-backed retirement or consolidation in the existing home while preserving history and authorized obligations. A closed item or old date alone proves neither resolution nor acceptance. | User's constraint against a permanent growing issue list [own]. Historical G15/G16 support context-sensitive reconsideration; exact retirement workflow is local policy. |
| 5. Prevention | A demonstrated Production failure that warranted Hold during this triage, even if later remedied or accepted, or a recurrence prompts proportionate consideration, not an automatic new guard or work item. | G24 supports defined triggers and G26 supports mechanisms for recurring problems, as previously checked. Trigger values and cost admission are local policy [own]. |
| 5. Prevention | Prefer existing effective checks, then a justified guard or reusable judgment rule. If machinery is disproportionate, retain the useful lesson in an existing relevant review or record without manufacturing backlog. | G20 supports actionable review-integrated checks, as previously checked. The cost/benefit choice and no-ticket default are [own]. No fixed false-positive threshold is imposed here. |
| 5. Prevention | One comment with a blocking label and one sentence of why. Authors read unlabelled comments as mandatory. The author fixes the change. | Google, comments [G6, checked]. Conventional Comments decorations [G7, checked] |
| 5. Prevention | No comment for an Accept or a Drop. | Bosu, Greiler, Bird [G17, checked] |
| 5. Prevention | Blameless wording: what happens and why, not who. | Google SRE book, Postmortem Culture [G24, checked] |
| Output | Verdict names map to the Azure DevOps votes. | Microsoft Learn, Review pull requests [G27, checked] |
| Output | The verdict leads. Fast review is associated with higher delivery performance. | DORA 2023 report, pages 4 and 21 [G13, checked]. The figure is a survey association |
| Output | Separate technical recommendation from unresolved owner decisions, record publication, assignment, and known external merge policy. Report actual evidence and gaps. | Local policy [own], final completion pass resolving review finding 10. Neither an uninspected policy nor absent publication authority is technical harm. |

## Coverage of the rule table

This table covers the listed combinations, not every possible finding. Step 2 handles decisive unknowns. The classification increment routes failed new acceptance criteria and breached operating requirements through Production, and material worsening through Introduced. Check this table again when you change a rule.

| Harm | Evidence | Origin | Rule |
|---|---|---|---|
| Any | Refuted | Any | 1 |
| Production | Verified | Introduced | 2 |
| Production: failed agreed new capability, breached operating requirement, or increased Production harm | Verified | Introduced by causal comparison | 2 |
| Production | Plausible | Introduced | 3 |
| Production | Verified or Plausible | Pre-existing | 4 |
| Production | Speculative | Any | 6 |
| Regression that users see | Verified | Introduced by definition | 5 |
| Regression that users see | Plausible | Introduced by definition | 5, then step 2 |
| Regression in tests or a record | Verified or Plausible | Introduced by definition | 7 |
| Regression | Speculative | Any | 6 |
| Health | Speculative | Any | 6 |
| Health, Precedent Yes | Verified | Introduced | 5a |
| Health | Verified or Plausible | Introduced, one remedy, S, or M with Grows | 8 |
| Health | Verified or Plausible | Pre-existing, one remedy, S, in an edited file | 9 |
| Health | Verified or Plausible | Any other row with a Design choice or Grows | 10 |
| Health | Verified or Plausible | Any other row | 11 |
| Production, failure harms only a declared Preview's audience and data, not One-way | Verified or Plausible | Introduced | 2 or 3, marked GA gate candidate |
| An open GA gate when exposure widens or GA is declared | As recorded | Introduced by the widening | 2 or 3 |

## Shared with `earn-its-place`

Shared definitions live in the principles below. Keep outcomes and exceptions in the workflow that decides them.

| Definition | In `earn-its-place` | Here |
|---|---|---|
| `principle-evidence` | Step 3, evidence of need | Step 2, evidence of harm |
| `principle-one-home` | Steps 5 and 7, placement | Step 2, observation required |
| `principle-precedent-risk` | Step 7, planning a fence | Steps 2 and 4, classification and fence. Rule 5a decides the Hold. |
| Evidence class names | Verified, Plausible, Redundant, Speculative, and Unknown until checked, about the need | Verified, Plausible, Speculative, Refuted, about the harm |
| Sizes S, M, and L | Step 4, from `principle-cost-of-change` | Step 2, from `principle-cost-of-change`. Here a deletion is S, and a restack does not raise the size |
| One-way door | Step 4, a flag, from `principle-cost-of-change` | Step 2, a cost fact, from `principle-cost-of-change` |
| Assumption that reopens | Step 7, for Defer and Decide, from `principle-reopen-condition` | Step 4, for Accept and Follow up, from `principle-reopen-condition` |
| Release type | Step 2, beside the profile | Step 2, a fact for rules 2 and 3 |
| GA gate | Step 7, a recommended Defer. `principle-release-type` defines it | Step 4, an accepted Follow up. `principle-release-type` defines it |

## Prior art

| Scheme | What it does | Taken from it |
|---|---|---|
| Google severity labels: Nit, Optional, FYI [G6] | Marks comments that the author may ignore. | Every comment says whether it holds the merge. |
| Conventional Comments [G7] | Labels plus `(blocking)`, `(non-blocking)`, and `(if-minor)`. | The decorations. The label set is left to the team. |
| Netlify Feedback Ladder [G8] | Five levels. Blocking is one axis, and required later action is a second. | The second axis: Follow up needs action, Accept does not. |
| Ship / Show / Ask [G10] | The author chooses whether review gates the merge. | The point that design talk belongs before the pull request. |
| Azure DevOps votes [G27] | Approve, Approve with suggestions, Wait for author, Reject. | The verdict names. |

No skill found on 2026-11-12 in the owner's installed set does this job. `code-review`, `thermo-nuclear-code-review`, `interrogate`, and `blast-radius` find. `retro` proposes changes to the environment after a session.

## Considered and not used

- **Severity levels and scores.** They describe a finding and leave the action open.
- **Personas and the omission question** from `earn-its-place`. They add rows.
- **SmartBear size and time limits** [G11]. One vendor-run study of one team, for human reviewers.
- **Rule of Three.** Not verified at a primary source.
- **Error budget** [G25]. The repo has no measure of debt to spend against.
- **Revisit dates.** No decision-record format in the research requires one.
- **Emergency profile** [G28]. No case has needed it.
- **Checklists.** One vendor claim and one small experiment that found no benefit.
- **A Preview harm class, or lowering Production on a Preview.** The class describes the harm, not the audience.
- **Automatic deferral on a Preview.** The owner chose to accept each GA gate candidate, 2026-11-17.
- **A required code gate for a Preview.** The owner ruled that a demo is a business decision that may be discarded or redone, 2026-11-17. Each candidate states when only that decision keeps other users out.
- **"Production gate" as the name.** It collides with the Production harm class.
- **Precedent as Fix only, with unmarked examples named in the verdict** (Fable). A Fix can be declined; the owner wants bad examples kept out of `dev`.
- **An effective fence lifting a Precedent Hold without the owner** (Astra). The owner decides each deferral, as for GA gates.
- **A fence as a remedy.** Every Precedent would then have an S fix and a second remedy.
- **"A responsibility's home, a single definition, an invariant's owner" as reusable units.** "A placement", "a boundary between modules or languages", and "the members of a type" already name them.
- **A failed placement clause as a fourth Precedent source, or "Copies" as one.** A principle would then source itself. The owner chose Fix and fence for copies, 2026-11-17.
- **Fix a first instance before merge at any size.** The scheduled deferral covers a fix that is needed but cannot land now.

## Changes after the dry runs

- Dry run 1 (first draft, blind): twelve problems. Changed the finding requirement, the evidence definitions, the door, the Unknown rule, rule 3, rules 8 to 11, the entry fields, and the output.
- Dry run 2 (second draft, blind): nineteen smaller problems, none of which changed the verdict. Changed the order of fact recording, the pass of the user-visible regression rule, rule 3, the Health and Verified definitions, the Design choice mark, and the Unknown rule.
- Dry run 3 (third draft, blind): eight problems, none of which changed the verdict. Changed five sentences: step 1 reads the work item, code that the change adds is Introduced, a down migration is not One-way, the default for an Unknown fix size, and the list of findings that went back to their finder. No blind run has tested these five.
- Review after dry run 3: a check of every combination of harm, evidence, and origin against the rule table added the evidence classes to rules 4 and 5. A contradiction between the lookup and the recurrence condition led to the Recorded, Reopened, and Recurrence marks. No blind run has tested these.
- At the end of the November 12 runs, rule 3 did not weigh likelihood, "wrong data" had no floor, and rules 3 and 5 turned on estimated fix size. These are historical limitations of those runs.
- On 2026-11-14, the approved uncertainty increment removed rule 3's cost-based disposition, required a supported consequence for wrong-data claims, preserved Unknown, and aligned uncertainty in rule 5 and the output. It adds no numeric likelihood threshold. Verified regression policy and other coverage gaps remain unresolved. See the increment record (`review-skill-research/uncertainty-increment/evaluation.md` in the owner's working notes) for verification.
- The next approved increment on 2026-11-14 restricted Recorded to established scoped decisions with known class and supported assumptions. Incomplete records receive normal triage; recurrence preserves the earlier decision's scope. See the current increment record (`review-skill-research/recorded-decision-increment/evaluation.md` in the owner's working notes). External sources were not re-fetched for this local policy correction.
- Its forward test exposed a literal pass-1 conflict and an assumption definition that could imply safe indefinite deferral. Recorded is now explicitly excluded from pass 1. Assumptions explain the disposition without declaring a known defect safe. Reopened records retain their history beside the new trigger and disposition; unresolved checks do not assert broken assumptions. These clarifications are [own].
- The classification increment on 2026-11-14 added agreed new-capability failures and breached operating requirements to Production, and materially worsened harm to Introduced. New evidence can reopen a decision within the same harm class. See the current evaluation (`review-skill-research/classification-increment/evaluation.md` in the owner's working notes). All three choices are local policy [own]; no external sources were re-fetched.
- Its forward test led to an explicit agreement-check boundary: a named applicable source and demonstrated violating behavior can justify a blocking Check while agreement is unknown; an unsupported new wish cannot. This clarification is local policy [own].
- Final completion separates technical verdict from execution, adds bounded lookup and evidence-only assessment, and defines proportionate prevention and record retirement. GPT-6.1 Terra XHigh identified and checked the evidence-only branch, trigger threshold, non-blocking label, current-state assumption, and resolution precedence. See completion (`review-skill-research/completion/checkpoint.md` in the owner's working notes) for final tests and limits. These are local choices [own].

- The Sol correction pass separates reconsideration from causal origin, assesses blocking uncertainty independently per finding, computes the verdict after both passes, routes late Production discoveries through pass 1, and removes automatic recurrence cost/retention. These are local workflow corrections [own], authorized 2026-11-14. See the correction record (`review-skill-research/sol-corrections/checkpoint.md` in the owner's working notes) and affected-case evaluation. No external sources were re-fetched.

- The release-type increment on 2026-11-17 added the Release fact, GA gate candidates, and GA gates after a demo-only merge needed an improvised re-triage. Drafted by a Fable consult and revised for two owner decisions. See `release-type-rubric/` in the owner's working notes. Local policy [own]. A blind dry run (Sonnet, 5 hold rows and 5 place cases) matched every expected outcome except place case 25, where "the failure needs a user or data that the Preview keeps out" read as false for a hang. The candidate test now reads "harms only the Preview's own audience and data", and widening origin applies in the widening change's review. A second blind run (Sonnet, 4 hold rows, 1 widening review, 3 place cases) matched every expected outcome except place case 25, which returned Defer instead of an Ask that recommends Defer. Afterwards: the place omission row says "the Ask recommends", the beyond-Preview examples apply always and appear in both skills, the agreed criterion must be cited, accepting a non-candidate Hold is an ordinary Accept, and "relaxes no gate" names the requirement and constraint gates. No blind run has tested these clarifications.
- The precedent increment on 2026-11-17 added the Precedent fact, rule 5a with its scheduled deferral, the fence, the restack sentence, and the release-flag gate. See `precedent-rubric/` in the owner's working notes. Local policy [own]. A blind dry run (Sonnet, 9 hold rows, 3 place cases) matched every expected outcome. Afterwards: newness is "not a source on its own", a fence's alternative counts as a documented convention, a lifted row becomes the Follow up, a person can be responsible, and a fence with open remedies says "ask before building a second one". No blind run has tested these clarifications.
- The contradiction fixes on 2026-11-17 followed a skill-review and pstack authoring review (`haytham-skills-review/summary.md` in the owner's working notes, C1 to C5). An Accept is always drafted, because rule 11 already decides that an entry is worth its cost. The size row in "Shared with `earn-its-place`" now states where the two scales differ instead of claiming one scale. `haytham-mode` now defers to the GA gate candidate test and the Precedent definition here. `earn-its-place` defines Unknown as an evidence class. No blind run has tested these fixes.
- The cost-of-change increment on 2026-11-21 moved the sizes and the one-way door to `principle-cost-of-change`, and the GA gate's definition and reopen triggers to `principle-release-type`. Until then the two size scales differed, as the contradiction fixes of 2026-11-17 recorded. Three things change in review: L now also names an external consumer and a security boundary; S and M now exclude a contract or persisted data; and a defect on a Preview is not One-way when a cited source shows that the data, contract, or name is discarded before GA. No blind run has tested this increment: the one that was started did not finish. Owner's decision, 2026-11-21, after a survey of rules written in two or more skills and a two-round consult with GPT-6.2 Astra (`eagle-v2/discuss-astra` in the owner's working notes).

## Shared principles, 2026-12-16

At the owner's request, `principle-evidence` now supplies the common evidence checks and `principle-precedent-risk` defines the source and fence. This skill still decides what blocks a merge. Blind runs of `evals/cases.md` cases 1 through 5 held the divergent Preview example under rule 5a, assigned the unfenced copy to rule 8, reused an inconclusive lookup, reopened it on new evidence, and kept a missing precedent source Unknown.

## Review checks, 2026-12-16

The review identified a conflict between case 2 and `principle-cost-of-change`. A blind run of cases 1–5 classified the two-file internal repair as M, with future cost growing because of live copies. It chose Fix under rule 8 and proposed a separate fence on the original. The divergent example still triggered rule 5a. The other cases preserved the distinction between blocking and non-blocking checks.

## Sources

- G1 Google Engineering Practices, The Standard of Code Review. https://google.github.io/eng-practices/review/reviewer/standard.html
- G2 Google Engineering Practices, Speed of Code Reviews. https://google.github.io/eng-practices/review/reviewer/speed.html
- G3 Google Engineering Practices, Handling pushback in code reviews. https://google.github.io/eng-practices/review/reviewer/pushback.html
- G4 Google Engineering Practices, What to look for in a code review. https://google.github.io/eng-practices/review/reviewer/looking-for.html
- G5 Google Engineering Practices, Navigating a CL in review. https://google.github.io/eng-practices/review/reviewer/navigate.html
- G6 Google Engineering Practices, How to write code review comments. https://google.github.io/eng-practices/review/reviewer/comments.html
- G7 Conventional Comments. https://conventionalcomments.org/
- G8 Netlify, Feedback Ladders (2020). https://www.netlify.com/blog/2020/03/05/feedback-ladders-how-we-encode-code-reviews-at-netlify/
- G9 GitLab Docs, Code Review Guidelines. https://docs.gitlab.com/development/code_review/
- G10 Rouan Wilsenach, Ship / Show / Ask (2021). https://martinfowler.com/articles/ship-show-ask.html
- G11 SmartBear, Best Practices for Code Review. https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/
- G12 DORA, Streamlining change approval. https://dora.dev/capabilities/streamlining-change-approval/
- G13 DORA, Accelerate State of DevOps 2023. https://dora.dev/research/2023/dora-report/2023-dora-accelerate-state-of-devops-report.pdf
- G14 Martin Fowler, TechnicalDebtQuadrant (2009). https://martinfowler.com/bliki/TechnicalDebtQuadrant.html
- G15 Martin Fowler, TechnicalDebt (2019). https://martinfowler.com/bliki/TechnicalDebt.html
- G16 Martin Fowler, Architecture Decision Record (2026). https://martinfowler.com/bliki/ArchitectureDecisionRecord.html
- G17 Bosu, Greiler, Bird, Characteristics of Useful Code Reviews (MSR 2015). https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/bosu2015useful.pdf
- G18 Kazman, Klein, Clements, ATAM: Method for Architecture Evaluation, CMU/SEI-2000-TR-004. https://www.sei.cmu.edu/documents/629/2000_005_001_13706.pdf
- G19 Kruchten, Nord, Ozkaya, Managing Technical Debt (2019), publisher sample. https://ptgmedia.pearsoncmg.com/images/9780135645932/samplepages/9780135645932_Sample.pdf
- G20 Sadowski and others, Lessons from Building Static Analysis Tools at Google (CACM 2018), read from a course-hosted copy. https://6826.csail.mit.edu/2020/papers/google-analysis-cacm.pdf
- G21 arc42, section 11, Risks and Technical Debt. https://docs.arc42.org/section-11/
- G22 Amazon.com, 2015 Letter to Shareholders. https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm
- G23 Arkes and Blumer, The Psychology of Sunk Cost (1985). https://econpapers.repec.org/article/eeejobhdp/v_3a35_3ay_3a1985_3ai_3a1_3ap_3a124-140.htm
- G24 Google SRE book, Postmortem Culture: Learning from Failure. https://sre.google/sre-book/postmortem-culture/
- G25 Google SRE book, Embracing Risk. https://sre.google/sre-book/embracing-risk/
- G26 AWS Well-Architected, Building mechanisms. https://docs.aws.amazon.com/wellarchitected/latest/operational-readiness-reviews/building-mechanisms.html
- G27 Microsoft Learn, Review pull requests, "Vote on PR changes". https://learn.microsoft.com/azure/devops/repos/git/review-pull-requests?view=azure-devops#vote-on-pr-changes
- G28 Google Engineering Practices, Emergencies. https://google.github.io/eng-practices/review/emergencies.html

## Review loop, 2026-12-17

Group related findings before assessing open questions. A blind simulation retained the five existing evidence and precedent decisions.

## Workshop mode, 2026-12-23

Three sentences were cut. "Editing, posting, voting, assigning work, and accepting risk each need authority" repeats the boundary table in `principle-decision-ownership`. "Never guess origin, harm, or size" repeats the Unknown rule in step 2. "One line is enough when nothing else needs explaining" is default behavior. See the [record](../../workshop-mode/references/grounding.md#workshop-mode-2026-12-23).

## Ask-the-wise in review, 2026-12-23

The owner asked to run ask-the-wise in the review stages, then to move the consultation out of triage into `full-review` and `finish-it-right`, where the naming decision is acted on. Step 1 used to apply ask-the-wise's consultation rule after grouping findings, and that pointer was dropped in 0.10.0 when ask-the-wise moved to the gang-of-design plugin. Step 1 now cites advice its caller supplies and does not consult. Advice counts as evidence only and establishes neither harm nor a Precedent. A drift review therefore no longer consults from triage, and `review-desk` was never affected.

Case 6 cites supplied advice and drops the open public name as Speculative Health under rule 6. Case 7 checks that triage does not consult when no advice is supplied. Blind Opus 5.5 and Haiku 5.5 readers matched case 7 on the new text. All four readers, on old and new text, dropped the name in case 6 under rule 6, which showed the earlier expectation ("triage as Health") was wrong, so the case now says so. See the [full-review record](../../full-review/references/grounding.md#ask-the-wise-before-triage-2026-12-23) for the run.

## Reopen condition as a principle, 2026-12-26

Haytham asked to extract the rule that a choice set aside carries its reason and what would reopen it. Six skills stated it in their own words: `find-the-wheel` for a source that doesn't fit, `workshop-mode` for candidates not taken and deferred redesigns, `earn-its-place` for Decide and Defer, this skill for Reopened and rule 5a, and `principle-release-type` for GA gates. `principle-reopen-condition` now holds the general rule. It asks for an observable condition, reopens only for a broken assumption, stronger evidence or materially greater harm, and reopens only the choices that premise held. Each skill keeps its own triggers, such as fences, milestones and the GA triggers. The drift-review and design-desk lines that reopen only affected choices agree with it and stay as they were.

**After the review.** A `drift-review` returned "Correct before continuing". The first draft replaced "what would make it worth another look", the words that took `workshop-mode` case 115 from 0 to 3 matches, so they are back beside the link. Its description also reached final Cuts and Drops, where no skill asked for a reopen condition, so a Cut or Drop for a failed gate or refuted or speculative evidence now needs only its reason. Case 8 now states that the owner made the decision, because an unauthorized Accept isn't Recorded.

**Blind readers.** Opus 5.6 and GPT-6.3 Astra, one run each, graded by the author, on `drift-review` cases 3 and 26, cases 8 and 9 here, `earn-its-place` cases 31 and 43, `find-the-wheel` case 17 and `workshop-mode` cases 114 and 115. On the first draft against the old text, without case 9, every reader matched all 8 on both texts. On the committed text both matched all 9: 18 / 0 / 0, match / partial / miss. Case 9, added as a control for the narrower scope, drops a speculative finding with its reason and no condition to look again, and both readers did.

**Not shown.** One run per model can't separate the text from chance. The old text already passed every case, so the run shows the move kept behavior, not that the principle improves it. Case 9 has no run on the old text.

## A chain of fixes reopens a design choice, 2026-12-28

Haytham asked for a principle that sends a design back for a deeper look when it causes bugs nobody intended, when a fix leaves the root cause in place, or when one design choice needs fix after fix. No eagle principle said so. pstack's `principle-fix-root-causes` asks why only up to the faulty code, and `principle-attack-the-premise` needs two failed fixes at the same gate. He chose to extend `principle-reopen-condition` over a new principle. That also settles its line "Repetition and age alone change nothing", which could otherwise be read as a reason not to reopen. The new paragraph treats each fix as an answer to a new failure, so a chain of fixes counts as stronger evidence. A repeated finding with no new failure still counts only as repetition, and case 8 here still keeps its Accept. It borrows the asking of why from Toyota's five whys and the habit of questioning the assumption behind repeated corrections from Argyris's double-loop learning [own, sources not re-fetched]. Who decides to keep, change or replace the choice follows `principle-decision-ownership`.

**Blind readers.** One run each, graded by the author, on `workshop-mode` principle cases P20 to P25 and case 8 here. On the first draft, Opus 5.5 matched P20 to P22 and case 8 on both the old and new texts. The old-text reader said the guidance doesn't cover repeated fixes and answered from its own judgment. On the committed text, Opus 5.6 matched all seven. GPT-6.3 Astra matched five and partly matched P20, where it left out who decides, and P22, where it fixed the cause without naming the choice behind the skip rules or its assumption: 12 / 2 / 0, match / partial / miss.

**After the review.** A `drift-review` by Opus 5.6 and GPT-6.3 Astra returned "Correct before continuing". The description named only a chain of fixes, and one of two readers who saw only descriptions didn't open the principle for a returning failure, so it now names all three triggers. A failure that came back reopened a sound design even when code had applied it wrongly, so the paragraph now asks why first and reopens only when the cause is the choice. A fix shown to miss the root cause had to fail again first, so other evidence now counts too. "That nobody accepted" keeps the owner's word "unintended", and decision ownership now says who decides. Cases P23 to P25 cover the first bug caused by a design, a repeated coding mistake that doesn't reopen it, and a missed root cause shown by the stored data.

**Not shown.** One run per model can't separate the text from chance. The old text already passed the first four cases on Opus 5.5, so those runs show the rule is now written down, not that it changes that model's answers. P23 to P25 have no run on the old text.

## Ask-the-falcon replaces ask-the-wise, 2026-12-27

The owner decided that design advice ships with this plugin, so the advice that step 1 cites now comes from `ask-the-falcon`. Only the name changed: triage still cites advice its caller supplies and does not consult. A blind Opus 5.5 reader passed cases 6 and 7 on the old text, and another passed both on the new. See the [record](../../workshop-mode/references/grounding.md#ask-the-falcon-replaces-ask-the-wise-2026-12-27).
