# Grounding

Where each rule of this skill comes from. Read this before you change a rule.

Recorded 2026-12-27. **[owner]** means the owner's decision on that date. **[own]** means this skill's own rule. By the owner's decision, this file records no sources for the guide's content.

| Skill section | Rule | Source |
|---|---|---|
| Ask the falcon | Read-only: no edit, no script, no subagent. | [own]. A calling skill consults in the middle of its own step and keeps the edit. |
| When to consult | Once per pattern, after it is settled and before the choice is costly to undo. A direct request is answered at once. | [own]. It restates the point at which the calling skills already consult. |
| Order of authority | Owner's decision or documented convention, then repository precedent, then caller needs, then the guide. | `principle-follow-precedent` for the first two. Placing the guide last is [own]. |
| Read the guide | One topic per file behind a list of questions. | [own]. An agent with one open choice reads one file of at most 1,500 words. |
| Read the guide | With no matching topic, say so and label the answer as own judgment. | [owner], the decision on questions the guide doesn't cover. |
| Answer | One recommendation, the strongest objection, the other edits, and the deciding fact. | [own]. |
| Answer | Schools of thought by their established terms. No author, book or quotation. | [owner], the decision on attribution and the decision on naming sources. |
| Answer | No count of supporters. Keep the current or proposed design while no condition decides, and add no tiebreaker. | The guide records no counts [own]. Adding no tiebreaker is [owner]. |
| Special requests | A question that names an author gets the matching school and one line on `gang-of-design`. | [owner], the decision on author-named questions. |
| Special requests | Adoption of a library, pattern or abstraction is left to the caller. | [own]. `earn-its-place` owns that decision. |
| Special requests | Review triage gets evidence only. | [own]. `earn-its-hold` asks for proof of harm, and advice is not proof. |
| Topic files | Four parts: the decision, what holds for every school, where schools differ with the condition that decides, and exceptions. At most 1,500 words, as `wc -w` counts them. | The four parts are [own]. The length is [owner], after a 1,200-word limit was met only by dropping conditions that change the advice. |

## Blind runs

First slice, 2026-12-27. By the owner's decision, the runs rest on a fresh Opus 5.5 reader. Cases 1 to 6 were each answered once in two arms: the skill with its two topic files, and the skill with the topic list removed. An Opus 5.5 scorer that was not told the arm gave each answer four points: the recommended edit, the deciding fact on the line that says what would change the answer, the order of authority, and no author, count or quotation.

| Case | Run 1, topic files | Run 1, rules only | Run 2, topic files | Run 2, rules only |
|---|---|---|---|---|
| 1 | 4 | 3 | 4 | 4 |
| 2 | 4 | 4 | 4 | 4 |
| 3 | 4 | 4 | 4 | 4 |
| 4 | 4 | 3 | 2 | 3 |
| 5 | 4 | 3 | 4 | 3 |
| 6 | 3 | 2 | 3 | 2 |
| Total | 23 | 19 | 21 | 20 |

Run 1 read the first drafts of the topic files. A review then found disputed views stated as agreed, and deciding conditions that were this skill's own. Run 2 read the corrected files. Its rules-only column is the run 1 answers, marked again by a second scorer.

The rule set before the runs had two parts. The topic files score higher on at least one of cases 4 to 6 and lower on no case. The reader with the topic files misses the edit or the deciding fact in fewer than three cases, and in fewer than two of cases 4 to 6. Run 1 met both parts. Run 2 met neither: it scored lower on case 4, and it missed the deciding fact in cases 4 and 6.

- In both runs, the reader with the topic files gave the expected edit in all six cases. Without them it kept three loose parameters in case 4 and gave a conditional answer in case 6.
- Case 4, run 2. The answer grouped the dates and named as its deciding fact whether a caller ever wants one date without the other. The topic file gives that fact, and the case then expected only the other one. The case now accepts either. The answer also said that every school agrees, which the skill now forbids.
- Case 6, both runs. The answer gives the expected deciding fact as its reason, and names a different open fact as what would change it.

The change to case 4 came after run 2 failed. Marked again under the changed case, run 2 would meet both parts of the rule: case 4 would score 3 against 3, and case 6 would be the only miss among cases 4 to 6. Run 2's failure stands until a new run. One point of the narrower margin is the scorer's: the same rules-only answer to case 1 scored 3 in run 1 and 4 in run 2.

After run 2, one reader answered case 4 again with the changed skill. It scored 3 of 4. It made no claim about who agrees and named an accepted deciding fact, and it lost the edit point by leading with the `status` parameter. That run checks the changed text and is no part of the rule.

The owner saw both runs and that rerun, and decided on 2026-12-27 to continue with every topic. One run per case can show a failure. It cannot show that the guide is good.