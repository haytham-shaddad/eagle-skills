# Grounding

Where each rule in `SKILL.md` comes from. Read this when changing a rule, or when a rule's outcome looks wrong and you need its intent.

Researched 2026-11-06. **[checked]** means the source was read. **[inferred]** means a reading of a partial source, a table of contents, or a listing.

## Rules and their sources

| Skill section | Rule | Source |
|---|---|---|
| 2. Classify | Walking skeleton: "a tiny implementation of the system that performs a small end-to-end function". Tracer bullets name the same idea. | Cockburn [F7, checked]. Hunt and Thomas [F8, table of contents only] |
| 2. Classify | Release type is separate from the profile. The owner declares a Preview for a purpose that may be discarded or redone; its facts are audience, data, and how other users stay out, and the owner's decision alone counts. An undeclared release is GA. It relaxes no gate. | Owner's request and decisions [own], 2026-11-17. Mirrors `earn-its-hold` step 2; when you change one, read the other. |
| 2. Classify | Quality names follow ISO/IEC 25010:2023. Observability and operations is an addition. 25010's "operability" sits under usability. | iso25000.com [F6]: five of nine characteristics checked, the rest inferred |
| 3. Gates | Enabler exemption. Yagni "does not apply to effort to make the software easier to modify". Fowler exempts the practice, not every proposed test or refactor, so the skill bounds it to this increment. | Fowler, Yagni [F1, checked]. Bound added after review 2 |
| 3. Gates | Speculative needs are cut. A speculative feature costs build, delay, carry, and repair. | Fowler, Yagni [F1, checked] |
| 3. Gates | Redundant needs are cut: "re-implementing what's a few files over is the most common slop". The reuse ladder lists where existing capability lives. | gstack `plan-eng-review` [S1, checked]. Redundant class added after review 3 |
| 3. Gates | A quality name alone, such as "production-ready", is not a requirement. ATAM turns each quality into a concrete scenario before rating it. | ATAM utility tree [F5, checked]. Rule added after review 3 |
| 4. Cost of change | Irreversible decisions need care. Reversible ones "can and should be made quickly". Heavy process on reversible decisions slows the work. | Amazon 2015 letter [F2, checked] |
| 4. Cost of change | "Shipping locks in" stands on a Preview unless a source shows the data, contract, or name is discarded before GA. A purpose that may be discarded is not that source. | Amazon 2015 letter [F2, checked]. Application to a Preview is [own], from an external resource name that locks at first deploy, 2026-11-17. |
| 4. Cost of change | The sizes, the two flags, and the Preview exception live in `principle-cost-of-change`. A migration is L, except an edit to a migration that has not merged. | Owner's decision, 2026-11-21, after a survey of rules written in two or more skills and a two-round consult with GPT-6.2 Astra (`eagle-v2/discuss-astra` in the owner's working notes) [own] |
| 7. Recommend | The GA gate's assumption and what reopens it live in `principle-release-type`. | Owner's decision, 2026-11-21, after a survey of rules written in two or more skills and a two-round consult with GPT-6.2 Astra (`eagle-v2/discuss-astra` in the owner's working notes) [own] |
| 4. Cost of change | Waiting can be irreversible too. Decide before a delay removes an important option. | Last Responsible Moment [F3, table of contents only, reading inferred] |
| 4. Cost of change | A deliberately throwaway component behind a seam lowers replace-later cost. | Fowler, Sacrificial Architecture [F15, checked] |
| 7. Recommend | An optional decision that is expensive to remove or replace needs Verified evidence before Build, because a costly reversal is close to a one-way door. | Amazon 2015 letter [F2, checked]. Application inferred |
| 5. Personas | Speculative generality. Delete it and inline it back until a real need shows. Rule of three. Build no abstraction before its third use. | mattpocock `code-review` [S9, checked]. Addyosmani `incremental-implementation` [S7, checked] |
| 5. Personas | Hardening walks quality attributes as observable scenarios. | ATAM utility tree [F5, checked] |
| 6. Scores | Coarse scores. ATAM found stakeholders cannot reliably rank utility-tree scenarios finer than High, Medium, Low. Applying that to these lenses is an analogy. | ATAM §5.3 [F5, checked]. Application inferred |
| 6. Scores | Reuse ladder for "Simplest option": a helper in the repo, the standard library, a platform feature, an installed dependency. | gstack `plan-eng-review` [S1, checked] |
| 7. Recommend | Defer and Decide record the assumption that makes waiting safe, so a broken assumption reopens the decision. Deferred items stay visible to prevent informal reintroduction. | ATAM non-risks [F5, checked]. MoSCoW [F12, checked] |
| 2. Classify and 7. Recommend | Release type and flags change no cost. A divergent option is not the smaller one unless `find-its-shape` records a justified deviation. A deferred Precedent shape gets a fence and a replacement milestone. A release flag is its own row with a removal trigger. | Owner decisions and three consults [own], 2026-11-17. Mirrors `earn-its-hold` step 2 and rule 5a. Flag shape from citation footnote TDR 2026-10-08. |
| 5. Personas and 7. Recommend | The novice leaves a responsibility in the open file and retypes a fact. The mid-level splits, wraps, or merges under a principle's name. The flow inventory lists unnamed homes and facts stated on both sides of a boundary. An option that fails a placement clause is not the smaller option. | Owner's request [own], 2026-11-17, from the Fable consult. `principle-one-home` defines the clauses. Their sources remain in the grounding for `find-its-shape`. |
| 5. Personas | Open GA gates are rows when an increment moves a Preview toward GA. | [own], 2026-11-17. |
| 5. Personas | For every entity or stored record that the plan adds, the flow inventory asks what deletes it and what the delete of its parent does to it, including data kept in another store. Each record with a gap is one row, which names every store. | Owner decision, 2026-12-11, ingestion-quality session [own]. A soft delete disabled the database cascades, and a feature shipped records that the parent's delete left behind. This was found only after the build. "One row, which names every store" is the owner's pick of 2026-12-12, after the blind dry run of case 37 found one row or two both readable. |
| 7. Recommend | For a Build row that cannot be undone and that deletes or overwrites data, one more reader is a model from a different provider family. It runs before code is written, reads the ledger row, the cited sources, and the plan's text for the step, and is asked only in what state the step destroys data that something live still uses. With no such model available, the row is an Ask. | Owner decision, 2026-12-11, ingestion-quality session [own]. A guard for an irreversible delete was reworked three times, after an advisor, a same-family reader, and then a cross-family reader each found a different hole, all after the code was committed. "Each state is a row" and "do not substitute" are the drafting session's additions; the second follows `haytham-mode`. The owner picked "one more reader, asked only the question" and "Ask when none is available" on 2026-12-12, after an interrogate run, and "the plan's text for that step" as this reader's input the same day. The second reader still gets only the ledger row and the cited sources. "The step does not keep Build until those rows are settled" is the owner's pick of 2026-12-12, after the blind dry run of case 39. |
| 7. Recommend | On a Preview, an omission that costs more than S and harms only the Preview's own audience and data stays an Ask, with Defer as a GA gate as the recommendation. The owner decides each one. | Owner decision that Preview blockers stay with the owner [own], 2026-11-17. Deferred items stay visible [F12, checked]. |
| Output | One batched row when every decision gets Build and none is a one-way door. gstack stops for a scope review at 8 or more files or 2 or more new classes or services. Review 3 found that a file-count shortcut let decisions skip step 7, so the skill shortens only the output. | gstack `review-sections.md` [S2, checked]. Change after review 3 |

## Prior art

No published skill found on 2026-11-06 combines per-decision gates, add, remove, and replace costs, and a two-direction persona challenge.

| Skill | What it does | Taken from it |
|---|---|---|
| gstack `plan-eng-review` [S1, S2] (MIT) | Reviews a plan before build: scope tripwire, "what already exists", reuse ladder, "not in scope" with reasons. | Reuse ladder, file tripwire |
| gstack `plan-ceo-review` [S3a] (MIT) | Whole-plan scope modes: expansion, selective, hold, reduction. | Nothing. It reviews the whole plan, not each decision. |
| addyosmani `incremental-implementation` [S7], `idea-refine` [S8] (MIT) | Small verified increments. A "Not Doing (and Why)" list. | Rule of three, risk-first slicing |
| mattpocock `code-review` [S9] (MIT) | Post-change review against standards and spec. | Speculative-generality smell |
| FlorianBruniaux `review-plan` [S4] (no license stated) | Plan review that flags under- and over-engineering, with a do-nothing option. | Nothing new |
| obra/superpowers `writing-plans` [S5] (MIT) | One line: "DRY. YAGNI. TDD." | Nothing. The line has no mechanism behind it. |
| mintuz `yagni` [S11], lev-os `yagni-principle` [S12] | YAGNI skills. Lev-os separates features from foundational architecture. | Nothing. The raw files were unreachable [inferred]. |

## Considered and not used

- **WSJF and Cost of Delay** [F4]. Sequences backlog items, not design choices within one increment.
- **Dreyfus model** [F10]. Skill stages. The personas here are failure archetypes, not stages.
- **Kano** [F11] and **RICE** [F13]. Product backlog prioritization.
- **Beck's simple design rules** [F9], **Cunningham's "simplest thing"** [F14], **Design Stamina Hypothesis** [F16]. These agree with the skill and add no new rule. Fowler judges that skipping design usually stops paying within weeks, which is a counterweight to cutting maintainability in hardening.
- **A release-type weight column.** The weights are uncalibrated and scores only rank.
- **Folding release type into the profile.** A skeleton can ship as GA, and hardening often happens on a Preview.
- **A required code gate for a Preview.** The owner ruled that a demo is a business decision that may be discarded or redone, 2026-11-17.

## Shared principles, 2026-12-16

The owner requested shared rules where they reduce maintenance or size. The shared principles cover evidence, placement and precedent risk. This skill still asks whether a plan needs the change. Evidence that a defect causes harm belongs to review.

Blind runs covered all 40 cases in `evals/cases.md`. Case 26 now makes shared pool starvation explicit and case 28 states why option B passes. Fresh readers recommended fixing the shared failure now and building only the isolated option.

## Review checks, 2026-12-16

The review asked for the earlier inputs and a planning lookup independent of merge triage. Blind cases 1–43 distinguished one held connection in 41 from demonstrated starvation in 26. The reader checked exposure before recommending deferral, cut the only invalid option and asked in 42, and cited the peer in 43 for the fence and milestone. An independent replay of the original cases 26 and 28 also identified missing evidence for isolation and for a passing alternative.

## Sources

- S1 https://github.com/garrytan/gstack/blob/main/plan-eng-review/SKILL.md
- S2 https://github.com/garrytan/gstack/blob/main/plan-eng-review/sections/review-sections.md
- S3a https://github.com/garrytan/gstack/blob/main/plan-ceo-review/SKILL.md
- S4 https://github.com/FlorianBruniaux/claude-code-ultimate-guide/blob/main/examples/skills/review-plan/SKILL.md
- S5 https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md
- S7 https://github.com/addyosmani/agent-skills/blob/main/skills/incremental-implementation/SKILL.md
- S8 https://github.com/addyosmani/agent-skills/blob/main/skills/idea-refine/SKILL.md
- S9 https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md
- S11 https://www.skills.sh/mintuz/skills/yagni
- S12 https://mcpmarket.com/tools/skills/yagni-engineering-principle
- F1 https://martinfowler.com/bliki/Yagni.html
- F2 https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm
- F3 https://www.informit.com/store/lean-software-development-an-agile-toolkit-9780321150783
- F4 https://framework.scaledagile.com/wsjf
- F5 https://www.sei.cmu.edu/library/atam-method-for-architecture-evaluation/ (CMU/SEI-2000-TR-004)
- F6 https://iso25000.com/en/iso-25000-standards/iso-25010
- F7 https://imode.gitlab.io/projects/c2/WalkingSkeleton (mirror of Cockburn's c2 entry)
- F8 https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/
- F9 https://martinfowler.com/bliki/BeckDesignRules.html
- F10 https://apps.dtic.mil/sti/citations/ADA084551 (not reachable)
- F11 https://www.jstage.jst.go.jp/article/quality/14/2/14_KJ00002952366/_article/-char/en
- F12 https://www.agilebusiness.org/resource/video-mastering-moscow-prioritisation.html
- F13 https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/
- F14 https://www.artima.com/articles/the-simplest-thing-that-could-possibly-work
- F15 https://martinfowler.com/bliki/SacrificialArchitecture.html
- F16 https://martinfowler.com/bliki/DesignStaminaHypothesis.html

## Review loop, 2026-12-17

The design review identified step 7 as the last point to check open design questions before making a recommendation.

## Workshop mode, 2026-12-23

The consolidation plan judged the step 5 slop prompts default behavior. The **Slop** paragraph is gone and step 5 is now "Find omissions". Cases 34 and 36 still reach Cut through the gates and the decision table. The sentence routing long or unattended work to `show-me-your-work` was cut because poteto-mode already routes it there. See the [record](../../workshop-mode/references/grounding.md#workshop-mode-2026-12-23).

## A new type needs its comparison, 2026-12-25

Step 3 makes a new reusable type, helper or abstraction that a current caller needs a Check when the plan compares it with no library or feature and doesn't say where a search looked and found none. The first wording made the need Unknown and caught a speculative interface that the Speculative row cuts, so it applies only to a type a current caller needs. See the [record](../../workshop-mode/references/grounding.md#a-built-type-needs-a-survey-behind-it-2026-12-25).

## Expected result per decision, 2026-12-30

Each Build row now states its expected result, in a form someone can check later, and a batched row keeps one for each decision it holds. A Check or Ask gets one when it becomes Build, and Decide and Defer keep their reopen condition instead. `connect-the-dots` compares each decision with what happened once the work is built, and the design review of that skill judged that an expectation can't be rebuilt honestly once the outcome is known. Azure's ADR guidance also records a confidence level; that is left out until two real runs can't tell a sound call from a lucky one without it. The owner chose to build this on 2026-12-30. See the [record](../../connect-the-dots/references/grounding.md).

Fresh Claude Opus 5.6 and GPT-6.3 Astra readers at medium effort answered cases 44, 46, 47 and 48 from the skill alone. Both matched the outcomes of 44, 46 and 47. Claude added an expected result to each, while GPT gave checks to run instead. The first case 48 gave a cache whose only reason was "for performance". Both readers rightly reached Ask through step 7 rule 1 before the new field mattered, so the case now gives an index with an agreed one-second scenario. The review of this change found that the case still allowed Check, since nothing showed the index met the scenario, so it now adds a trial on a copy of the data and says no existing index covers the query. It also found that the batching sentence didn't say each decision keeps its result and that readers invented results for a Cut and a Defer, which cases 49 and 50 now cover. Fresh readers on both models then matched 48, 49 and 50. Case 50(c) later gained "neither importer needs it today", after both readers flagged that step 3 could read it as a Check; it had no rerun on that wording.
