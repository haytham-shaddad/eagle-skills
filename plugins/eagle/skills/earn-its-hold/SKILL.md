---
name: earn-its-hold
description: "Triage review findings into merge blockers, suggestions, follow-ups, or accepted tradeoffs. Use after a review, when deciding what blocks a merge, or when a change or supplied incident, test, or measurement calls a recorded decision into question."
---

# Earn its hold

A review finding must earn its hold on the merge. This skill takes the findings that a review already produced and gives each one a disposition: Hold, Fix, Follow up, Accept, Drop, Check, or Ask. It is a triage, not a finder. The ledger is a recommendation to the person who decides the merge. Posting comments, creating work items, and editing files follow the active approval rules.

Run after a finder reports, or when the user supplies evidence about a recorded decision, before acting on the findings. Do steps 1 to 5 in order. For evidence without a change under review, assess the current harm, whether the prior decision still applies, and the next action; mark origin and merge verdict not applicable and skip merge-only rules. Do not invent a PR or start incident surveillance.

## 1. Close the rows

1. Add one row for each finding or supplied piece of evidence and name its finder or source. A finding must name a place and say what goes wrong there. Return unsupported claims to their finder without treating the return itself as a blocker; retain a sourced possible failure as a Check when step 2 requires it. Split bundled mechanisms and merge duplicates.
2. Read the repo's agent instructions and identify its existing record homes and coding standards. Read the implementing requirement when a row needs it. Follow [the bounded lookup procedure](references/lookup.md) for relevant places, mechanisms, and supplied evidence. Include referenced resolved records; neither a closed item nor an unavailable search proves that a mechanism never occurred. Report the lookup's scope and gaps.
3. When a finding is about the size of a type or a function, about a name, or about what a type shows and hides, check whether a documented convention or a cited precedent settles it. When neither settles it, run `ask-the-gang` on the part that the finding names, with only the rows for that aspect, before you go on. Record the row's Verdict beside the finding: "agree", "one voice", or "split". Use only the table and its Verdict. Skip `ask-the-gang` step 5 item 4: triage asks for no pick between remedies. The Verdict shows whether the finding is one author's view or a split between authors. It supplies no harm, evidence class, written standard, or Precedent source. Step 2 still needs a cited effect.
4. Match the specific instance as well as the mechanism, and test the reopen conditions (step 4). First apply verified resolution or refutation before considering Recorded. A record settles a repeated finding only when it identifies an explicit authorized decision to accept the risk or defer the work, the harm and evidence class covered by that decision, and a testable assumption that current evidence supports. Cite the decision and its scope. A ticket, a merged PR, a proposed acceptance, or silence does not establish that decision.
   - The same instance, the record meets those conditions, and no reopen trigger is supported by current evidence: mark the row Recorded and cite the entry. Preserve its prior Accept or Follow up decision without applying the rules again. Recorded is a lookup result, not a new acceptance or proof that follow-up work is complete.
   - The same instance, and a reopen trigger holds: mark the row Reopened and name the trigger.
   - A new instance of the mechanism: mark the row Recurrence and cite the earlier instance, whether or not its risk was accepted. Its decision does not cover the new instance.
   - The decision, scope, class, or assumption is missing, unknown, or no longer supported: retain the finding for normal triage and cite the incomplete record. An action such as "investigate later" is not a testable assumption. Preserve unknowns under step 2; missing record details alone do not hold the merge or prove a reopen trigger.
   - Supplied evidence matches an entry without a reported finding or touched file: assess the step 4 triggers and add a sourced row. Mark Reopened only when a trigger is supported. Otherwise preserve a valid Recorded decision, retain the decisive uncertainty, or propose retirement when the failure claim is refuted.
   - Current evidence shows the instance fixed, refuted, or no longer applicable: Drop the current failure claim and propose retiring or updating the existing entry with evidence. A closed status alone is not that evidence.
5. Close the rows. From here, read code only to settle a fact about a row. If you notice a new defect, add a row only when its harm would be Production. List any other new defect in one line under "Not triaged" for the next finder pass.

Done when every finding or supplied evidence item is accounted for, every row names its finder or source, lookup scope and gaps are stated, every finding about size, a name, or what a type shows and hides that no convention or precedent settles has its `ask-the-gang` Verdict, and every Recorded row cites the decision, scope, class, and current evidence for its assumption. An incomplete lookup alone does not hold a merge; a missing decisive fact follows step 2.

## 2. Record the facts

Record the harm of every row except Recorded. Before pass 1, record the evidence and the origin only for a row that pass 1 could hold: its harm could be Production, or a Regression that users see, or it is an Introduced Health row that could be a Precedent. Record Precedent for that Health row. In pass 2, record a fact only when the next rule in order reads it. For a Refuted or Speculative claim with no established harm, say so rather than assigning an invented harm class.

The harm, the evidence, and the origin each cite a source: a `file:line`, a test, a build or run output, a spec line, or a doc URL. A finder's report is a source when it names the place and what the finder observed there. A fact without a source is Unknown. A review severity label or Code Health score supplies neither the harm nor evidence of it. Nor does a principle's name. A clause of `find-its-shape`'s placement test is evidence only with its cited observation. It names the mechanism. It is not a written standard unless the repository's instructions state it, and it is not a Precedent source.

- **Harm.** What happens if the change merges as it is.
  - **Production.** A path that a user, a deployment, or an operator who follows a documented procedure runs ends in an error. Data is lost, corrupted, or wrong, including usage and money records. A security or tenant boundary is crossed. A step that someone could take to avoid the harm does not lower the class. It is a way to lift a Hold.
  - **Regression.** Behavior that the target branch has is gone, without an error, and the work item did not ask to remove it. A test of behavior that still exists is gone. A durable record, such as a doc or a decision record, now states something false.
  - **Health.** The code is harder to read, change, or test, or easier to misuse. Examples are unused or duplicated code, a cast that a caller needs, and a member that hides another. No user or operator sees a difference today.

  A new capability that fails an explicitly agreed observable acceptance criterion also has Production harm, even if it returns success or silently does nothing. A breach of an explicit operating requirement, such as a stated latency limit or a required keyboard interaction, also has Production harm for new or existing capabilities. Cite the criterion, a supported input or operating condition, and the expected versus actual result. A desire for faster or easier behavior alone is not such a requirement. Treat loss of existing behavior under Regression unless it independently causes a Production error, wrong data, boundary violation, or breach of an explicit operating requirement. Merely restating the lost function as an acceptance criterion does not change its class. If agreement or the result is unknown, use step 2's uncertainty procedure rather than inventing a requirement.
- **Evidence.** How well the harm is shown.
  - **Verified.** A source shows the harm: a reproduction, a failing test, an error, or lines that cause it with no further condition. For a Health row, the lines themselves show the effect.
  - **Plausible.** A cited mechanism can cause the named harm on a supported path, but a necessary condition is unverified: stored data, a setting, or an operator action. Name the condition and a source or bounded probe that could establish it. Inaccessible evidence stays Unknown; it is not evidence that the condition is absent. A reproduction on supported inputs can verify a failure without a production incident.
  - **Speculative.** No scenario, or no source that could show one. A Health row is Speculative only when the finding cites no written standard and its lines show no effect on a reader, a caller, or a test.
  - **Refuted.** A check disproved the finding.
- **Origin.** Compare the head of the change with the target branch on the relevant supported scenario. Introduced: this change creates the failure, makes an old defect newly reachable, or materially worsens its harm. Failure of this change's agreed new capability is Introduced; absence of that capability on the target is not the same pre-existing failure. A defect created by merging into the source branch is also Introduced. For worsening, cite the causal change and the before/after consequence, such as additional tenants exposed, more records corrupted, or a greater breach of a stated service limit. Assess that increase, not the age of the faulty lines. Pre-existing: the same harm is reachable on target and this change does not worsen it. New lines, a refactor, or discovering an old defect alone do not establish Introduced. If the comparison is unresolved, preserve Unknown and use step 2.
- **Release.** Preview or GA, as `principle-release-type` defines them. Record it only for a row that rule 2 or 3 would hold. For a Preview, record its three facts, each with its source. A release flag counts as a gate when it defaults off, is read at one point, is tested off, and names its removal trigger; a configuration option does not.
- **Precedent.** Record it for an Introduced Health row: Yes, No, or Unknown. Yes when the defect has an effect on a reader, a caller, or a test, sits in something that a comparable change would reuse (the members of a type, a contract, a boundary between modules or languages, a placement, or a name), and one of these has a source:
  - **Diverges.** A cited precedent or documented convention already does the same job in another shape.
  - **First.** A recorded search, such as step 2 of `find-its-shape`, finds no other code for the job, and other code can reach the place.
  - **Documented.** A durable record that the change adds or edits, such as an `AGENTS.md`, describes the defective shape as the rule or the contract.

  A defect confined to one member's implementation or to a type that only its own file uses is not a Precedent; a responsibility placed in the wrong member is a placement. New code that copies an unfenced precedent with the same defect is not a Precedent: its live copies make cost later Grow, and the row proposes a fence on the original, drafted as a separate change when the original is outside this one. Newness and a forecast that someone will copy the code are not sources on their own. A fence's named alternative counts as a documented convention. No means the step 1 lookup and one focused search found no source. Unknown means a decisive source is unavailable. Release type and feature flags do not change this fact: code is read as an example from the moment a shared branch or a stacked change holds it.
- **Cost.** An estimate with its driver, not a sourced fact.
  - Fix now: S, M, or L, as `principle-cost-of-change` defines the sizes. A deletion is S. A restack of changes stacked on this one does not raise the size; name it beside the size.
  - Cost later: Same, or Grows. Name the driver: more callers, more stored data, copies of the pattern, a place that changes often, or facts that only this author holds now. A defect in something that shipping locks in, as `principle-cost-of-change` defines a one-way door, is One-way, and its cost later is L.
  - Mark the row Design choice when the credible remedies differ in what callers see: the members of a type, a contract, or the module that owns a responsibility. Remedies that differ only inside one member count as one remedy.

Size only the future. Effort already spent on the code and time already spent in the review count for nothing. Compare what the code costs to keep with what it costs to change. Leave out the question of how you would have built it.

For an Unknown that a rule needs, make one focused read-only check using available evidence. A check already made for this row counts; do not repeat it in rule 3. If it remains unresolved, keep Unknown in the ledger.

A Check or Ask holds the merge only when a cited mechanism and a supported input or operating condition connect the change to a concrete Production failure or loss of existing user behavior, and the unresolved fact or owner decision could change this finding's merge effect. Assess that effect independently of other findings: another Hold does not make this check non-blocking. Name the affected behavior or contract and the consequence. A cosmetic difference, a severity label, or a cheap defensive edit alone does not establish that connection. For a changed name, identify the consumer that requires its exact value or the preservation requirement before claiming wrong data.

Unknown agreement can itself justify a blocking Check when the finding identifies a specific applicable requirement source and demonstrates behavior that would violate the claimed criterion. Name that source and the Hold-versus-Drop outcomes of reading it. A reviewer proposing a new criterion without such a source does not create a blocking requirement check.

- If a read or bounded probe can settle the decisive fact, use Check. Name the fact, the check, who can run it, and the decision on each result. Propose probes that require new code or unavailable access under the active approval rules.
- If the remaining issue is whether to accept a supported risk or change a requirement, use Ask. Give the owner a recommendation and the consequence of waiting or proceeding.
- If an unknown cannot affect this finding's merge effect, apply any rule whose facts are known. If it still prevents choosing a disposition, use a non-blocking Check. Do not invent a lower harm, a Pre-existing origin, or a fix estimate.

Mark each Check and Ask as blocking or non-blocking and explain why. A claim of Production harm or lost user behavior without a supported failure scenario follows the Speculative rule; it does not require an investigation into imagined deployments or future callers. Judge Health findings by their effect on readers, callers, or tests.

Done when every row has the facts that its rule reads, each with a source, an estimate, or a named check.

## 3. Apply the rules

**Evidence-only run, no live change.** Do not apply the merge rule table or assign origin. State the current harm and evidence, whether the scoped prior decision still applies or requires owner reconsideration, and the next action. Refuted or resolved claims support a record-retirement proposal. Unverified decisive facts remain named checks, with their evidence source and responsible role, without a blocking label or merge verdict. Carry this assessment into step 4 as the current outcome in place of a merge disposition, then consider proportionate learning in step 5.

Rules decide. Nothing is scored. The first rule that matches sets the disposition.

**Pass 1, what holds.** Apply rules 1 to 5a to every row except Recorded. Summarize the Holds and blocking Checks or Asks found so far.

**Pass 2, the rest.** Apply rules 6 to 11 to the rows that pass 1 left open. If a focused read reveals Production harm, add or reclassify that row under steps 1 and 2 and route it through pass 1. Do not restart unrelated rows. After both passes, compute the technical verdict from all current dispositions using Output. Rules 6 to 11 do not themselves create Holds.

| # | Situation | Disposition |
|---|---|---|
| 1 | Refuted. | Drop. Give the check that refuted it. |
| 2 | Production, Introduced, Verified. | Hold. |
| 3 | Production, Introduced, Plausible. | Settle the condition, as described under the table. |
| 4 | Production, Pre-existing, Verified or Plausible. | Follow up as a defect. The merge does not wait. |
| 5 | Regression in behavior that users see, Verified or Plausible. | If Plausible, use the uncertainty procedure in step 2. If Verified, Hold when the fix now is S; otherwise Ask, with your recommendation: Hold, or Follow up. |
| 5a | Health, Introduced, Verified, Precedent Yes. | Hold. Lift it as "Rule 5a, the precedent" describes. |
| 6 | Speculative. | Drop. |
| 7 | Regression in tests or in a durable record. | If the fix now is S or M, Fix, in the way that the home's rules allow. Otherwise Follow up. |
| 8 | Health, Introduced, one remedy, and the fix now is S, or is M while the cost later Grows. | Fix. |
| 9 | Health, Pre-existing, one remedy, the fix now is S, and the place is in a file that the change edits. | Fix, marked optional. |
| 10 | Health, and the row is a Design choice or the cost later Grows. | Follow up. Write the problem and the observed effect. Leave the choice of remedy to the plan for that work item. |
| 11 | Any other Health row. | Accept when a later change to this place will meet the defect and an entry costs less than the fix. Otherwise Drop. |

**Rule 3, the condition.** Use the focused check in step 2 to settle the condition.

- The condition holds: Hold.
- The condition cannot hold on the supported path: Drop the refuted failure claim. Triage a remaining Health concern only when its own effect is supported.
- The condition remains unresolved: use Check or Ask under step 2. Fix size and reversibility inform the proposed remedy or mitigation; they neither prove harm nor turn an unresolved blocking risk into a non-blocking Fix. A claim that a condition is rare needs evidence too.

**Rules 2 and 3, Preview.** Release type changes no harm class, evidence class, or disposition. On a Preview, a row that rule 2 or 3 holds, or sends to a blocking Check or Ask, still holds. Mark it a **GA gate candidate** when all of these are true:

- Within the three Preview facts, the failure harms only the Preview's own audience and data. `principle-release-type` lists what always reaches beyond a Preview.
- Its cost later is not One-way.
- It fails no cited criterion or operating requirement agreed for the Preview itself.

The owner lifts a candidate by accepting it for the Preview's scope. It then becomes a Follow up marked **GA gate**, owed before GA. Every other Hold lifts as step 3 describes; an owner's acceptance of one is an ordinary Accept. When only the owner's decision keeps other users out, say so beside each candidate: the next release of the target branch can reach them. A release flag that is off counts as an operational step only when it makes the failing path unreachable outside the Preview. Rules 4 to 11 do not read the release type.

**Rule 5a, the precedent.** Release type and feature flags change nothing here. The Hold lifts through one of these:

- A verified fix before the merge. When the fix has several remedies, list them and let the author choose; a Design choice does not defer it.
- A **scheduled deferral.** The owner explicitly accepts merging before the fix, the change installs a fence (step 4), and the linked Follow up names a responsible role or person and the change, iteration, or milestone that fixes it. The row then becomes that Follow up. A proposed fence, a draft link, or an unscheduled item lifts nothing.

A scheduled deferral reopens when its milestone passes without the fix, when another change copies the shape, or when the fence is removed or contradicted. If Precedent stays Unknown after the focused check, use a non-blocking Check that names the missing source.

A Hold lifts through a verified fix, a documented operational step shown to remove the harm, or an authorized owner's explicit acceptance of this scope. A rule 5a Hold lifts only as its paragraph describes. Cite the acceptance and draft any durable record update. A proposed acceptance does not lift a Hold or blocking Ask. When a Hold has several remedies, list them in one line each and let the author choose.

A Fix is a non-blocking recommendation. If declined, reassess it as a proposed Follow up or Accept only when the rules justify retaining it; otherwise Drop. An optional Fix may be dropped. Missing agreement to a non-blocking suggestion does not manufacture risk acceptance or a Hold.

Pass 2 compares no designs. When a row needs a choice between remedies, write the problem in one or two sentences and move the row to Follow up. That work item goes through `earn-its-place` when someone plans it.

A second round reads changes that lift a Hold, evidence that settles a Check or Ask, and newly supplied evidence that challenges a recorded decision. Apply the affected rules again and update the verdict for the change actually under review. Do not restart unrelated findings.

Done when every review row that is not Recorded has one disposition and its basis, the technical verdict is stated, each Hold names what lifts it, each GA gate candidate cites its three Preview facts, and each Precedent cites its source. An evidence-only run instead states which decisions remain valid or need reconsideration and the recommended next action, without a merge verdict.

## 4. Record what waits

Draft one entry for each Accept and each Follow up, in the home's own format. Reuse an existing matching entry or work item and draft only the needed update. Rows that share a place can share an entry, but keep each mechanism's decision, class, and assumption distinct. A Recorded row needs no new entry or repeated request for acceptance. For a Reopened row, draft an update citing the trigger and current disposition, including Hold or Check; preserve the earlier decision as history. When a record cannot settle a Check, attach the unresolved fact without asserting that its assumption broke.

- **Follow up** is drafted for the existing issue tracker or matching record with a concrete action and reason to track it. Reuse an existing work item before proposing a new one. Suggest a responsible person under the home's rules; do not imply assignment. Link the relevant change or evidence when one exists.
- **Accept** is drafted for the existing debt or decision home. If no suitable home is established, state that gap and retain a local draft; do not create a new register or external item automatically.

Each entry holds the information that a later lookup needs:

- **Place.** The files and types where the defect lives.
- **Mechanism.** One phrase that names what goes wrong, in words that fit another place too, such as "interface member hidden with `new`".
- **Assumption.** A testable condition on which the proposed or established disposition depends, such as "every caller that needs the cached read holds the cached interface type". State its evidence or mark it Unknown. A no-worsening condition can explain why a pre-existing defect does not hold this merge; it does not assert that the defect is safe or accepted indefinitely.
- **Class.** The harm and the evidence when the entry was written.
- **Decision.** Accept or Follow up, its scope, and a citation identifying who explicitly authorized it. Until that decision exists, mark it proposed. A decision to defer work preserves the follow-up obligation; it is not blanket risk acceptance.
- **Retrieval.** Use stable place and mechanism terms plus the source change, evidence, or existing item link in a permitted field or linked record. Name that location in the draft so later lookup can reach it. Respect outcome-only PBI descriptions; do not assume comments are searchable or add a tag/schema as a prerequisite.

Reconsider the matching entry when one of these conditions holds. Label a new instance Recurrence; label changed evidence or assumptions about the existing instance Reopened. Adding a recurrence does not revoke the earlier instance's decision.

1. **Recurrence.** A row shows a new instance of the mechanism: at another place, or at the same place in code that the entry does not describe. A row that repeats the instance in the entry is not a recurrence.
2. **Broken assumption.** Cited evidence shows the assumption false in the relevant current state, or at the head when reviewing a change. This can reopen a decision without changing its harm or evidence class.
3. **New evidence.** The harm or the evidence rose. An incident, a bug report, a failing test, or a measurement moved the entry from Plausible to Verified, from Health or Regression to Production, or showed materially greater harm within the same class. Compare the affected scope and consequence with the recorded decision, not just the class label.

Time alone reopens nothing, and neither does a reviewer who repeats the same claim without new evidence. Apply step 1's decision and assumption check before marking a row Recorded. Reopened and Recurrence rows use the applicable review or evidence-only branch of step 3; neither mark makes a Hold by itself. In a review, determine origin using step 2's causal comparison with target. Breaking a recorded assumption alone does not establish introduced harm.

A GA gate, as `principle-release-type` defines it, is a Follow up here. Link it to the feature's existing work item or record so that one lookup returns every open gate. `principle-release-type` says what reopens it. A change that widens the exposure makes the defect newly reachable, so in that change's review its origin is Introduced and rule 4 does not apply. An evidence-only run at a GA declaration lists every open GA gate for the feature as owed before GA, each with the check that settles it.

A **fence** marks a Precedent that stays in the code under a scheduled deferral. Draft it as an edit to the change under review. Its home is the agent instructions nearest the code, such as that folder's `AGENTS.md`, plus a one-line pointer at the code when readers can reach the code without those instructions. It names the place, the shape to use instead (or, while several remedies are open, "ask before building a second one"), and the linked Follow up, and it says that the change that closes the Follow up deletes it. When a record in the change describes the shape as the rule, reword that line instead of adding one that contradicts it. A fence is not a remedy: it lowers no harm class and closes no Follow up. A copy of a fenced shape is a Recurrence.

Recurrence supplies the earlier occurrence for step 5, not an automatic Grows estimate. Estimate future cost from a concrete driver, such as multiple live copies or an observed rate of new copies; a resolved historical occurrence alone establishes neither. Retain a new instance only when its disposition or evidence-only assessment warrants a record under this step. Reuse the matching entry for that addition and preserve the earlier decision's scope. A Recurrence that earns Fix or Drop does not require a follow-up or acceptance draft solely because it recurred; consider its lesson under step 5.

An Accept is the owner's decision. Until confirmed, mark it proposed. Publish or change record status only under active authority; triage completion requires a usable draft or update, not publication. If an existing entry is resolved, superseded, duplicated, or refuted, propose the home's normal retirement or consolidation with evidence and history preserved. Age alone does not retire it. A closed item with unresolved work is still an obligation to reconcile, not proof of resolution. Review only relevant entries, not the entire backlog.

Done when each retained Accept or Follow up has a usable draft or existing entry with its decision status and retrieval location, each scheduled deferral has a drafted fence and a named milestone, each Reopened row has the necessary evidence update, and any retirement recommendation cites evidence. List missing homes or publication permission as pending actions. Recorded rows retain their entries.

## 5. Choose the prevention

Consider prevention once for each mechanism with a trigger. Every other mechanism gets none. A Check or Ask waits for settlement. Reuse an existing effective check first; a trigger calls for judgment, not an automatic new guard or ticket.

The triggers:

- A demonstrated Production failure warranted Hold during this triage, including a Hold later lifted by a remedy or explicit acceptance. One occurrence is enough.
- A row with this mechanism is a Recurrence: the lookup in step 1 found an earlier occurrence.

Choose the least costly effective form that earns its upkeep:

1. **Guard.** A deterministic existing or small check catches the mechanism with useful signal. Name the check and its scope, preserving accepted exceptions. For a larger guard, propose Follow up only when a concrete prevention benefit justifies its ongoing cost; size alone creates no obligation.
2. **Standard.** The mechanism needs judgment and a reusable rule adds value. Propose one line in existing guidance, subject to normal approval.
3. **Lesson or no additional prevention.** Keep the useful explanation in the relevant review or existing record. State why further machinery is disproportionate. Add a revisit condition only when there is a concrete foreseeable trigger; do not create a lesson register or issue solely to store it. A prior authorized obligation still needs its owner's decision before being removed.

Draft each Hold and Fix as one comment: a label stating whether it blocks, what happens, where, and one sentence of why with a source. The why sentence is the lesson. Merge comments sharing a mechanism. A Follow up cites its existing item or labels its proposed draft and pending publication; do not invent a link. Accept and Drop need no author comment.

Done when every triggered mechanism has a justified prevention choice, including none when proportionate, and every Hold and Fix has a drafted comment. Record only cost estimates the chosen rule needs.

## Output

For a change under review, lead with the technical recommendation, not a claim that all merge policies passed:

- **Hold.** At least one Hold, or a blocking Ask or Check under step 2. In Azure DevOps, the vote is "Wait for author". Distinguish demonstrated failures from decisions waiting on evidence.
- **Approve with suggestions.** None of those, and at least one Fix.
- **Approve.** Neither.

On a Preview, state the release type beside the verdict. An approval after the owner accepts GA gate candidates covers the Preview only.

Then state separately: unresolved owner decisions that affect that verdict; pending drafts, publication, or assignment with the responsible role; and known external merge-policy requirements. Cite actual policy evidence and mark uninspected policy Unknown. Missing publication permission or an unknown branch policy is not a technical Hold. An actual required branch policy may still prevent merge; report that independently. A proposed acceptance cannot bypass a genuine technical Hold. Never post a vote without authorization.

For evidence without a live change, lead with the current risk and whether the recorded decision still applies. Report next actions and record updates; do not issue a PR vote or assume a baseline.

Then add the ledger. Print rows that share a mechanism and a disposition as one line. Print each Recorded row as one line with its entry, prior decision, and evidence that its assumption still holds. For a record that could not settle a finding, state the missing detail beside the normal triage disposition.

| Finding and finder | Harm, evidence, origin | Cost | Rule | Disposition | Sources |
|---|---|---|---|---|---|

Under the ledger, list these items:

- Each Hold, with what lifts it.
- Each GA gate candidate and GA gate, with the Preview facts it depends on and what reopens it.
- Each Precedent, with its source and its state: fixed, held, or deferred with its fence and milestone.
- Each Check, with its merge effect, the fact and check that settle it, who can run it, and the decision on each result.
- Each Ask, with its merge effect and your recommendation.
- The drafted entries, the drafted comments, and the preventions.
- Lookup scope and gaps, pending publication or owner actions, and evidence-backed retirement recommendations.
- The "Not triaged" list, and each finding that went back to its finder.

Use the one-line shortcut only when no unresolved finding, draft, lookup gap, policy or owner action, or retirement recommendation needs explanation. Omit empty sections and unused cost columns.

## Grounding

[references/grounding.md](references/grounding.md) maps each rule to its source. Read it before you change a rule.
