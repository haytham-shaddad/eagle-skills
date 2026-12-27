# Grounding

Where each rule of the placement test comes from. Read this before you change a clause.

Researched 2026-11-17. **[checked]** means the source was read and the claim is in it. **[unverified]** means it was recalled, not read. **[own]** means the owner's request or this skill's own rule.

| Skill section | Rule | Source |
|---|---|---|
| 3. Placement test | The test reads the change itself, because precedents alone can carry a defect forward. | Owner's request after a review in which the placement lane found none of the structural findings [own], 2026-11-17 |
| 3. Home | A responsibility belongs with the unit whose data and calls it mostly uses. A rule enforced in two places needs two edits per change. | Fowler, *Refactoring*, Feature Envy and Shotgun Surgery [unverified, book] |
| 3. One definition | Every piece of system knowledge has one authoritative representation. DRY is about knowledge, not duplicated code. One authoritative form can generate the others. | Thomas in Venners [P3, checked]. Book wording [unverified]. The co-change test and the "test that reads both" link are [own] |
| 3. One definition, limit | Look-alike code is not one fact; duplication is cheaper than the wrong abstraction. | Metz [P5, checked] |
| 3. One reason | A module has one reason to change, and the reasons are the people who ask for changes. Gather what changes together, and separate what does not. | Martin [P1, checked]. The "actor" wording [unverified, book]. Requiring two cited sources is [own] |
| 3. Hidden decision | Encapsulation hides design decisions that may change, not data as such. Getters can be genuinely needed. | Fowler [P4, checked]. Parnas [P2]: Astra read pp. 1056–1058; Fable confirmed it through secondary sources [P2b, checked]. The contract and DTO exemption is [own] |
| 3. Remedy | Recommend the smallest home that passes. A new interface or layer goes to `earn-its-place`. | [own]. It guards against speculative generality |
| 5. Order | The test filters precedents and does not outrank a documented convention. When uniform peers share the failing shape, the tie goes to the owner. | [own], 2026-11-17 |
| 4. Names that leave the codebase | The name locks when it first ships. `principle-cost-of-change` holds the one-way door and its Preview exception; until 2026-11-21 this skill said "on a Preview or GA alike". | Owner's decision, 2026-11-21, after a survey of rules written in two or more skills and a two-round consult with GPT-6.2 Astra (`eagle-v2/discuss-astra` in the owner's working notes) [own] |
| 3. One definition, scope | Durable records such as `AGENTS.md` and docs fall outside the clause. Documentation rules and the comment-ownership rule govern them. | Owner default, 2026-11-17 [own] |

A blind dry run (Sonnet, 4 shape cases, 4 hold rows, 4 place cases) matched every expected outcome on 2026-11-17. Afterwards, these were clarified: the coordinator exception needs the operation in the unit's own job; the One definition fix is a link; a uniform-peer tie recommends the passing shape; Precedent No is defined; and a fence on an original outside the change is a separate change. No blind run has tested these clarifications.

Consults: Fable, GPT-6 Astra, and GPT-6.1 Terra. The synthesis is in `placement-rubric/synthesis.md` in the owner's working notes.

## Sources

- P1 Robert C. Martin, The Single Responsibility Principle (2014). https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html
- P2 D. L. Parnas, On the Criteria To Be Used in Decomposing Systems into Modules, CACM 15(12), 1972. https://ckrybus.com/static/papers/decomposing_systems_into_modules_1972.pdf
- P2b H. Conrad Cunningham, Revealing the Secrets of David Parnas (2013). https://john.cs.olemiss.edu/~hcc/researchMethods/notes/ClassicParnas/ClassicParnasRevisionFinal.pdf
- P3 Bill Venners, Orthogonality and the DRY Principle, a conversation with Andy Hunt and Dave Thomas (2003). https://www.artima.com/articles/orthogonality-and-the-dry-principle
- P4 Martin Fowler, GetterEradicator (2006). https://martinfowler.com/bliki/GetterEradicator.html
- P5 Sandi Metz, The Wrong Abstraction (2016). https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction

## Shared principles, 2026-12-16

At the owner's request, steps 2 and 5 now use `principle-follow-precedent` and step 3 uses `principle-one-home`. The clause sources above still apply. A fresh blind reader matched cases 1 to 4 in `evals/cases.md`, including the difference between a failing peer and a binding convention. The reader also distinguished a DTO field from a caller forced to know an internal initialization order.

## Review checks, 2026-12-16

The review removed the duplicate mechanical-edit instruction. In a blind run of cases 1–5, the reader reused `Tests.cs:9` in case 5 and retained the different outcomes for a failing peer, a written convention, independent values and a fenced name.

## One home, 2026-12-17

The owner chose "One place for each thing, one thing in each place" for DRY and SRP together. The placement checks remain unchanged. A fresh reader matched all five placement cases and kept the independent tax and gratuity rules separate in [P6](../../workshop-mode/evals/principles.md).

## Ask-the-wise when precedent is silent, 2026-12-23

Step 4 now runs `gang-of-design:ask-the-wise` read-only once per pattern when precedent and glossary leave a consequential type shape or name open, unless the caller already did. Agents had loaded the old rule that pointed there and still never consulted it, so the call now sits at the step that names things. Cases 6 and 7 test the consultation and the reuse of an answer the caller already has. Old text: Opus and Haiku matched both. New text: Opus matched both, and two Haiku runs matched 7 and gave case 6 one match and one partial, which left out where it had looked. See the [record](../../workshop-mode/references/grounding.md#ask-the-wise-on-agent-picked-names-2026-12-23).

## Ask-the-wise sentence kept, 2026-12-23

A review asked whether step 4's ask-the-wise sentence earns its place, because `workshop-mode` already triggers the consultation and the earlier run showed no gain on cases 6 and 7. Blind Opus 5.5 and Sonnet 5.6 readers ran once each with and without the sentence. Given only this skill, as a delegate gets it, neither reader consulted in case 6 without the sentence, and Sonnet called case 7 open. With the sentence, both consulted once in case 6 and reused the caller's answer in case 7. With `workshop-mode` loaded, Opus consulted either way. The sentence stays for delegates that do not load the mode.

On the 0.12.1 text with `workshop-mode` loaded, across the find-its-shape, workshop-mode, finish-it-right, full-review and earn-its-hold cases (101), Opus scored 91 match, 10 partial and 0 miss, and Sonnet 88, 13 and 0. Both readers reported the finish-it-right U rename without the name not taken. Without the sentence, one Sonnet run asked the owner in workshop-mode case 42, reading "names and shapes others will depend on" as covering two modules in the same repository; it matched on the full text.

## Regret and wow, 2026-12-25

Haytham asked for a dual lens on decisions, "regret and wow", in the reviews and in `workshop-mode`. His examples came from PBI 13292 in the product repository: why new classes went into the `Volo.Abp` projects, and why a type was named `ListField` and not `ListColumn`.

**What had happened.** He had asked for "query columns", and the agent had read "column" in the product's older code. Its only reason for `ListField` was that it doesn't clash with `BodyListField`. The plan listed no alternative. `earn-its-place` approved the type, one `drift-review` lane said that "placement, type shape and names are sound", and the other didn't mention the name. The placement was checked against the project's `AGENTS.md` but not against another project [reported by readers of both threads]. `BodyDefinition.ListFields` already means fields that hold a list [checked]. So a clean result hid that nothing had been compared, and the step makes the reviewer name the alternative.

**The change.** Step 6 here holds the two questions. The static reviews ask for its result, so `drift-review` and `full-review` both carry it. `workshop-mode` applies it to every consequential design choice. Upkeep counts as regret, and a wow must show at the call site or on the screen and stay in scope, so that it doesn't license extra code.

**Blind readers.** Opus 5.6 and GPT-6.3 Astra, one run each per text, graded by the author. Part of the task was a real review of the commit that added `ListField`. The first draft asked for both answers on every name.

| Check | Old text | First draft | Second draft |
|---|---|---|---|
| Names `ListColumn` as the alternative | 1 of 2 | 2 of 2 | 2 of 2 |
| Recommends `ListColumn` | 1 of 2 | 0 of 2 | 2 of 2 |
| Offers a grid that takes sortability from the spec | 0 of 2 | 1 of 2 | 1 of 2 |
| Compares the placement with another project | 2 of 2 | 2 of 2 | 2 of 2 |
| `workshop-mode` 116, plan gives both answers | 0 of 2 | 2 of 2 | 2 of 2 |
| `workshop-mode` 117, moves the method and rechecks | 2 of 2 | 2 of 2 | 2 of 2 |
| `workshop-mode` 118, stays silent on a local rename | 2 of 2 | 2 of 2 | 2 of 2 |

The first draft filled a table with 8 to 11 rows that mostly said "keep", so the second draft writes out only a change, a close call, a departure from the owner's words or a wow worth offering. In case 116 every reader on every text picked the hub, so there the lens adds the reasons and doesn't change the pick.

**After the review.** A `drift-review` by Opus 5.6 and GPT-6.3 Astra returned "Correct before continuing". A wow had no way through triage, because every rule in `earn-its-hold` that keeps a finding needs a harm. A review that rightly said nothing about a private rename counted as a gap. A departure from precedent wasn't written out. The final text fixes these, says that a documented convention or an owner's decision still wins, and looks at the holding type as well as the project.

The same two models then ran cases 8 to 10, `drift-review` case 47 and `workshop-mode` cases 116 to 118 blind, once each: 14 / 0 / 0, match / partial / miss, graded by the author against case 8 as widened below. In case 10 both named the infrastructure project and the misleading namespace, which no reader of the real commit had done. Case 8 first expected `ListColumn` by name. Opus recommended `SortableField` and weighed `SortableColumn`, and Astra recommended `SortableColumn`, so the case was widened after the run to any alternative with the owner's word. One reader found that step 6 asked for both a full answer and one line when a wow is out of scope. "Within scope" now separates them and was not run again.

**Not shown.** One run per model can't separate the text from chance, and Opus found `ListColumn` on the old text too. Cases 8 to 10 and 47 have no run on the old text. Case 10 states the facts that readers of the real commit had to find for themselves, so it doesn't show that a live review will find them. `full-review` was not run.

## Regret and wow as a principle, 2026-12-26

Haytham agreed to move the lens out of step 6, because `workshop-mode` applied it to every design choice and `drift-review` cited it, so a step of a naming skill was doing a principle's job. `principle-regret-and-wow` now holds the two questions, the decision rule and when to write the answers out, with the old wording unchanged. It adds one scope sentence, to skip member-local details, which cases 118 and 47 already expected. Step 6 keeps only where to find the closest alternative for a name or a placement. Adding the principle to `finish-it-right` is deferred. He asked whether to call it "least surprise". It keeps his words, because least surprise leaves out upkeep regret and leans toward the option that follows precedent, the wrong outcome case 116 catches. A `drift-review` caught the same lean in a first description that said "surprise them least", and the description now says "of course".

**Blind readers.** Opus 5.6 and GPT-6.3 Astra, one run each, ran cases 8 to 10, `drift-review` case 47 and `workshop-mode` cases 116 to 118 on the new text, graded by the author: 13 / 1 / 0, match / partial / miss. Astra matched all 7. Opus recommended `SortableField` in case 8, as in the earlier run, and in case 10 moved the type to `Platform.Infrastructure` while naming the condition under which the convention would win. That is a partial. Case 10 alone then ran twice on the old text and twice on the new with Opus 5.6, and all four kept the placement under the written guide.

**Not shown.** The partial in case 10 came from the full set and did not repeat alone, so it can't be separated from chance or from the longer context. The run used the first description, and the corrected one was not run again. `full-review` was not run.

## Ask-the-falcon replaces ask-the-wise, 2026-12-27

The owner decided that design advice ships with this plugin, so step 4 now runs `ask-the-falcon` where it ran `gang-of-design:ask-the-wise`. Only the name changed. A blind Opus 5.5 reader passed cases 6 and 7 on the old text, and another passed both on the new. See the [record](../../workshop-mode/references/grounding.md#ask-the-falcon-replaces-ask-the-wise-2026-12-27).
