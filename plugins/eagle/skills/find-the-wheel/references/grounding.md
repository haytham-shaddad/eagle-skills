# Grounding

Where each rule of `find-the-wheel` comes from. Read this before you change a rule.

Researched 2026-11-21. **[checked]** means the source was read by the author of this file and the claim is in it. **[reported]** means a research agent read it and the author did not. **[own]** means the owner's request or this skill's own rule.

The case is a dashboards decision record written on 2026-11-20 and the import of legacy dashboard features that started on 2026-11-21. The review is an adversarial review of this skill's research note on 2026-11-21 by Opus at medium effort and GPT-6.2 Sol at high effort. It gave eight findings, and each one reproduced when its command was run again.

| Skill section | Rule | Source |
|---|---|---|
| Purpose | Find what exists in the problem domain and in the solution domain: use cases, features, terms, challenges, limitations. | Owner, 2026-11-21: "I want it to prevent reinventing the wheels of both the problem and solution domains. It should find or state existing use cases, features, terms, challenges, or limitations." [checked] |
| Purpose | The survey comes before the design. | The case: the decision record was written a day before the legacy product was examined, and the design then moved three times in one day [checked in the record and the import proposal]. |
| Intro | Where the record is kept, and who writes terms and decisions, is left to the repository's rules and other skills. | Owner's answer to decision 4, 2026-11-21: "Leave it to active workflow settings or whatever other skills do" [checked]. |
| Intro | A change with a decided design needs no survey. | [own] |
| Intro | A plan that changes a feature's decision record counts as a feature. An owner's pick among options that an agent or a skill wrote, with no survey behind them, is not a decided design. | PBI 13326, 2026-12-14: the owner picked two fixes from a triager's decision table, and the map join rework plan was written without a survey. Two adversaries found 10 verified defects in it. The survey that followed found that "our plan instead infers the kind from values, which is where all 10 interrogate findings came from" (`.ai-team/maps-join-rework/find-the-wheel/record.md` in the product repository) [checked]. Blind runs of case 7 on the earlier text skipped the survey 3 of 3 times, quoting the owner-decided sentence [checked]. |
| 1. Need | One sentence with no mechanism. | The case: the legacy features were judged against the mechanism the record had chosen [checked]. The Rust RFC template asks the author to "explain this problem in detail" and to give "several specific use cases" [checked]. |
| 2. Known sources | Use existing references without asking for products or source paths, including at close. | Owner, 2026-12-17, asked to stop the recurring question [own]. Review finding 6 showed why prior notes still matter when tracked files omit the product [checked]. |
| 3. Five places | The order: recorded decisions, the repository, other products, dependencies, outside. | Owner picked option a of decision 2 on 2026-11-21 [checked]. Places 1 and 2 and the dependency list repeat what the repository rule, `earn-its-place`, and haytham-mode already name [checked]. |
| 3. Place 1 | As the repository's instructions say. | Review, finding 5: the repository already has a rule to read the glossary and decision records first [checked]. PEP 1 asks authors to check for earlier rejected ideas [reported]. |
| 3. Place 2 | Search agent notes directly. | Review, finding 6: the only pointer to the legacy product was a note that Git ignores [checked]. |
| 3. Place 5 | Primary sources, with a number stated first. | The `research` skill's rule for primary sources [checked], 2026-11-21. That skill is no longer installed, and the reference was removed on 2026-12-25. The number has no source [own]. |
| 3. Place 5 | Search with the need sentence as well as known names. | PBI 13292, 2026-12-25: searches by library name missed three libraries that one search worded by the need found [reported]. |
| 3. Spike branches | Only when the owner names one. | Owner picked option a of decision 3 on 2026-11-21, in line with his rule of 2026-10-28 that clean designs ignore the spike [checked]. |
| 3. Three results | Found, none found, not searched. | Review, finding 6: a place with no way to be searched must not be recorded as "none found" [checked]. The Rust RFC template accepts "no prior art" as an answer [checked]. |
| 4. Evidence labels | Read means the owning source was read; Reported is a second-hand item; Stated is recall. | Review, findings 2 and 3: two items copied from another agent's note were labeled as found and were wrong in the source [checked]. |
| 4. Use case behind each feature | Or a question to the owner. | The case: the import inventory listed features and no use case [checked]. |
| 4. Needed, accident, unknown | Each old feature and limit is labeled from evidence. | Fowler: "much of that behavior is stuff that isn't really wanted". Spolsky: old code holds knowledge that a rewrite throws away. Chesterton's fence, from a secondary page [all reported]. |
| 4. Count in the owning source | Before the count is written. | Review, finding 2: nine filter types were reported as non-date, and the source has seven [checked]. |
| 4. Record features as they are | Fit is judged after the survey. | The case: a fit test cut the filters, and they came back once the design was generalized [checked]. |
| 4. Behaviors | Record behaviors, such as which widgets a filter reaches. | Review, finding 8: the legacy product lets an editor exclude a widget from a filter, and the proposed binding lost that [checked]. |
| 5. Compare | Use cases against wheels in one table. | [own] |
| 6. Closing | The four conditions. | [own]. No source that was read gives a rule for when a survey ends. Review, finding 7: the first rule was satisfied by a record with no use case [checked]. |
| 6. Evidence, not a decision | Precedent alone does not decide; record the bad as well as the good. | Rust RFC template: prior art "both the good and the bad", and precedent "does not on its own motivate an RFC" [checked]. |
| 6. Hand-off | To `earn-its-place`. | Owner picked option a of decision 1 on 2026-11-21: a new skill that runs before `earn-its-place` [checked]. |

Blind dry run on 2026-11-21, Sonnet at high effort, six situations on a small fixture repository with two excerpts of the legacy client. The replies were read, not only the agent's summary.

- Case 1 matched: the survey ran before the decision record, the owner was asked about other products first, each place had a result, the filter types and the widget exclusion were recorded with their files and a question each, the period binding was recorded, and nothing was cut.
- Case 2 matched: both claims of the earlier note stayed Reported, and the agent counted seven non-date types in the file. It added "or 8 if only DATE counts as a date type".
- Case 3 matched on the places that could not be searched. It did not record the chart option as a way to export, because the fixture did not say what the option does. The case now states that fact.
- Case 4 matched: the record said that no use case was found and asked the owner. It marked place 3 as "not searched" although the owner had answered "None".
- Case 5 matched: no survey.
- Case 6 matched: the spike branch was not opened, and the reply offered to search it if the owner names it. It reported place 2 as found, because the fixture holds related code; the case no longer fixes that result.
- Fixes after the run, not run again: the evidence label "Found" is now "Read", because the run used "Found" for a place result, for an evidence label, and for an absence; an empty output says "none found" and takes no label; an owner's answer of "none" makes place 3 "none found"; the closing rule covers an outside search that could not run and counts only sources that were read; a need with no people named says so; the record names each wheel by what it is, because the run replaced "wheel" under haytham-mode's rule on metaphors; and the trigger sentence in haytham-mode moved to its own paragraph, because it had made "either skill" in the next paragraph ambiguous.
- Still open from the run: whether the requested decision record is written in the same turn as the survey or after the owner answers; whether a list of questions or haytham-mode's decision table holds the questions; and what to cite for a dependency or product whose documentation was read but has no path or URL.

Rejected on 2026-11-21:

- A step added to `earn-its-place`. That skill needs a plan, and the survey comes before one.
- A rule in haytham-mode alone. The record and the question to the owner need a home.
- Restating how to read the glossary, the code, or outside sources. Other rules and skills own those steps.
- Judging fit during the survey.

Known limits:

- The outside sources support stating the problem and discussing prior solutions. None asks for a survey of what is already known about a problem. That half rests on one case.
- Six methods were named and not read: feature-oriented domain analysis, the domain-driven design reference, problem frames, jobs-to-be-done, Wardley maps, and Brooks on the second system.
- The research note and its sources are in the product repository's notes, under `find-the-wheel`, and are not part of this repository.

Blind runs on 2026-12-15, Sonnet at medium effort, with only the skill text and the case's request and facts. Case 7 on the earlier text: the survey was skipped 3 of 3 times. Cases 1 to 7 on the new text all matched their expected outcomes, and case 7 matched 4 of 4 times. skill-review then found that the first row of the decided table overlapped the third when an owner restates an agent's option in their own words; the first row now excludes options an agent or skill offered, and cases 5 and 7 were rerun and matched.

Still open from that review: no case covers a pick made after a survey (row 2) or a design an agent alone picked (row 4), and four older rules have no case (the "not stated" people, a repository document that replaces the owner question, an owner's "none" for place 3, and counting only sources that were read).

Limit of this evidence: in the 13326 session, this skill's body was not loaded before the plan was written. Only its one-line description and haytham-mode's table were in context, and the "already decided" sentence first appears in the transcript when the owner invoked the skill. A blind run built from that context (haytham-mode, poteto-mode, pace-it-safe, and this skill's description only) invoked the skill before the plan 3 of 3 times on the earlier text. So the decided table fixes a defect that a loaded body would cause, and the miss in the session itself has no cause that a blind run reproduces.

Coverage cases added after the skill review of 2026-12-15 passed blind runs on the current text, Sonnet at medium effort, one run each, before they were committed.

On 2026-12-17 a fresh agent ran cases 1, 3, 11, 12, 14, and 15 from supplied facts without seeing the expected outcomes. It never asked for products or source paths. It distinguished missing sources from the owner's statement that no other product served the need. The run checked questions and search decisions only. It did not open the legacy files.

## Review loop, 2026-12-17

The owner chose `principle-dont-reinvent-the-wheel` for focused discovery, including libraries, abstractions, conventions and examples. This skill retains full surveys. Blind decisions on the existing survey cases preserved the distinction between a choice with earlier research and one without it. [Case 11](../../drift-review/evals/cases.md) covers an installed capability.

## Workflow cleanup, 2026-12-17

A single routing table distinguishes a bounded lookup, a survey, and feature planning. The existing survey cases still distinguish owner-supplied designs from unsurveyed agent proposals. [Review evidence](../../drift-review/references/grounding.md#workflow-cleanup-2026-12-17).

The owner requested the read-only boundary restored after drift review. In blind case 16, Astra and Opus 5.5 both reported the installed capability and left the configuration unchanged.

## Bounded lookup, 2026-12-23

`principle-dont-reinvent-the-wheel` was this skill's short mode and is now its **Bounded lookup** section, with the same rules. Links that named the principle now point here. See the [record](../../workshop-mode/references/grounding.md#workshop-mode-2026-12-23).

## Lookup for a design choice, 2026-12-24

The bounded lookup now says to look where a design choice has been solved, even outside the repository and its framework. `workshop-mode` runs it for a choice that the survey and precedents leave open. The rule to widen only while it could change the choice, then stop, is unchanged, and case 17 guards it. The full survey no longer claims every unresearched option an agent offers: when a current survey covers the need, a bounded lookup is enough. Case 7, where no survey ran, still gets the full survey. See the [record](../../workshop-mode/references/grounding.md#prior-art-for-a-design-choice-2026-12-24).

## Search by the need, 2026-12-25

Place 5 sent the agent to a `research` skill that no installed plugin or skill folder provides, and an agent searched only by library names it knew. It now searches with the need sentence as well. A bounded lookup gives each source that doesn't fit its reason and what would reopen it. See the [record](../../workshop-mode/references/grounding.md#a-built-type-needs-a-survey-behind-it-2026-12-25).

## Official samples and full pages, 2026-12-28

The intro now says to open a page in full before citing it and to read the official samples, SDKs and cookbook code that a dependency's maintainers link from its docs or repository, and place 4 lists them. The description and the bounded lookup say the lookup works at any stage. An agent cited vendor guides from search excerpts and missed the official sample app that one of them listed. Case 19 went from partial to match for a blind Opus 5.5 reader. Cases 13, 17 and 20 matched on the original and first wordings, and cases 17, 19, 20 and 21 on the first and final wordings. See the [record](../../workshop-mode/references/grounding.md#official-samples-and-the-surveys-results-at-clarify-2026-12-28).
