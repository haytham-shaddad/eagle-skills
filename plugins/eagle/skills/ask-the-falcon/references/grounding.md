# Grounding

Where each rule of this skill comes from. Read this before you change a rule.

Recorded 2026-12-27. **[owner]** means the owner's decision on that date. **[own]** means this skill's own rule. By the owner's decision, this file records no sources for the guide's content.

| Skill section | Rule | Source |
|---|---|---|
| Ask the falcon | Read-only: no edit, no script, no subagent. | [own]. A calling skill consults in the middle of its own step and keeps the edit. |
| When to consult | Once per pattern, after it is settled and before the choice is costly to undo. A direct request is answered at once. | [own]. It restates the point at which the calling skills already consult. |
| Order of authority | Owner's decision or documented convention, then repository precedent, then caller needs, then the guide. | `principle-follow-precedent` for the first two. Placing the guide last is [own]. |
| Order of authority | When one of the first three decides, it is the reason for the recommendation. The guide's view is the objection where it differs, and the guide still decides what they leave open. | [own]. The first wording made the guide's view the objection in every case. In the third blind run, readers whose precedent and guide agreed had no objection to report and gave the guide as a second reason. |
| Read the guide | One topic per file behind a list of questions. | [own]. An agent with one open choice reads one file of about 1,500 words. |
| Read the guide | Both topics are read when the request weighs alternatives that belong to two. | [own]. The first wording, "when the choice spans two topics", left the reader to judge, and two of three readers answered "null or throw" from one topic. |
| Read the guide | With no matching topic, say so and label the answer as own judgment. | [owner], the decision on questions the guide doesn't cover. |
| Answer | One recommendation, the strongest objection, the other edits, and the deciding fact. | [own]. |
| Answer | A part is cited as `path:line` when the request or the repository gives one. A proposed part is marked `new`, and no location is invented. | [own]. The skill advises on code that may not exist yet, and a made-up location reads as a checked one. |
| Answer | Schools of thought by their established terms. No author, book or quotation. A person the request names may be referred to. | [owner], the decision on attribution and the decision on naming sources. The exception is [own]: the rule on a named author needs it, and round 13 of the review found the two rules at odds. |
| Answer | No count of supporters and no majority. Schools are said to agree only where the topic says so. | The guide records no counts [own]. The first wording also forbade saying that every school agrees. Each topic opens with advice that holds for every school, and readers in the third blind run reported it in those words. |
| Answer | A section marked as advice from one side is given as that school's view, not as plain advice. | [own]. Round 9 of the review found such sections with no rule for reporting them. |
| Answer | Keep the current or proposed design while no condition decides, and add no tiebreaker. | [owner], the decision on a dispute that no condition settles. |
| Answer | With no design to keep, give the choice each condition leads to. | [own]. The owner's rule needs a design to keep, and a question asked before one is proposed has none. |
| Special requests | A question that names an author gets the school that person belongs to, given as the school's view. | [owner], the decision on author-named questions, and the owner's answer on 2026-12-27 that the matching school is the person's. |
| Special requests | A person the reader can't place in a school gets the schools on the question, and the answer says so. | [own]. The guide holds no names, so the match rests on what the reader knows of the person. |
| Special requests | Adoption of a library, pattern or abstraction is left to the caller. | [own]. `earn-its-place` owns that decision. |
| Special requests | Review triage gets evidence only. | [own]. `earn-its-hold` asks for proof of harm, and advice is not proof. |
| Topic files | Up to four parts: the decision, what holds for every school, where schools differ with the condition that decides, and exceptions. A topic with no dispute or no exception to record leaves that part out. A topic may add a section of advice from one side, marked as such. About 1,500 words as a guide, and longer where a cut would cost meaning. | The parts are [own]. The length is [owner]: a 1,200-word limit was met only by dropping conditions that change the advice, and the owner later called the limit artificial and put quality first. |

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

- In both runs, the reader with the topic files gave the expected edit in all six cases. Without them it kept three loose parameters in case 4 and gave a conditional answer in case 6. Case 4 was later changed to accept loose parameters kept provisionally, so that difference no longer counts for the topic files.
- Case 4, run 2. The answer grouped the dates and named as its deciding fact whether a caller ever wants one date without the other. The topic file gives that fact, and the case then expected only the other one. The case now accepts either. The answer also said that every school agrees, which the skill now forbids.
- Case 6, both runs. The answer gives the expected deciding fact as its reason, and names a different open fact as what would change it.

The change to case 4 came after run 2 failed. Marked again under the changed case, run 2 would meet both parts of the rule: case 4 would score 3 against 3, and case 6 would be the only miss among cases 4 to 6. Run 2's failure stands until a new run. One point of the narrower margin is the scorer's: the same rules-only answer to case 1 scored 3 in run 1 and 4 in run 2.

After run 2, one reader answered case 4 again with the changed skill. It scored 3 of 4. It made no claim about who agrees and named an accepted deciding fact, and it lost the edit point by leading with the `status` parameter. That run checks the changed text and is no part of the rule.

The owner saw both runs and that rerun, and decided on 2026-12-27 to continue with every topic. One run per case can show a failure. It cannot show that the guide is good.

### The full guide, 2026-12-27

Three more runs read the finished guide of 60 topics. Each answer came from a fresh Opus 5.5 reader at medium effort, and each run was marked by a fresh Opus 5.5 scorer that was not told the arm.

**Run 3** answered all 13 cases with the topic files and cases 1 to 6 with the rules only. Its scorer was told that, where a convention or precedent decides, the guide's view may appear only as the objection, and that any statement of agreement among schools is a count. On that marking the topic-file reader lost the authority point in cases 1 to 3 and the form point in cases 3, 5, 8, 9 and 13. It also lost the edit point in case 9, and the edit and the deciding fact in case 6, where the rules-only reader lost both as well. Reading the answers showed three faults in the skill and one in the marking:

- In cases 1 and 3 the precedent decided, the guide agreed with it, and the reader gave the guide as a second reason. In case 2 the convention decided where the logic goes, and the reader used the guide for how to cut it, which the convention leaves open. The rule had made the guide's view the objection in every case, which fits only where the two differ. The rule now says so.
- Readers wrote that advice holds for every school, or that an extraction meets no objection. The topics say exactly that, and the skill forbade repeating it. The skill now allows a statement of agreement where the topic makes it.
- In case 9 the reader named one school as the named person's, and the scorer marked that as an attribution. The rule was first changed to tie the person to no school. The owner then said that the person's school is what his decision meant by "the matching school", so the rule again asks for that school, and it gained a sentence for a person the reader can't place. The points case 9 lost in runs 3 and 4 came from the marking, not from the skill.
- Case 13 asks whether a lookup returns null or throws, and expects both topics read. The reader answered from one. The rule said to read two files "when the choice spans two topics", which left the reader to judge, and on that wording one of two later readers also read one. The rule now says to read both when the request weighs alternatives that belong to two topics. Three readers of that wording each read both topics, named both and gave the expected deciding fact. The author checked those three answers, and no blind scorer did. Case 14 was added during these runs: its request also asks what happens when the service can't be reached, so it needs both topics on its facts, and a reader of the run 3 text and a reader of the run 4 text each read both.

**Run 4** repeated the 19 answers after the first two of these changes to the skill. One scorer then marked run 3 and run 4 together, without being told the run or the arm, on the changed rules: the edit, the deciding fact in the cases that name one, the order of authority, and no author, count or quotation. It listed each statement of agreement instead of marking it. Cases 1 to 3 have three points, and cases 4 to 6 have four.

| Case | Run 3, topic files | Run 3, rules only | Run 4, topic files | Run 4, rules only |
|---|---|---|---|---|
| 1 | 3 | 3 | 3 | 3 |
| 2 | 3 | 3 | 3 | 3 |
| 3 | 3 | 3 | 3 | 3 |
| 4 | 4 | 3 | 3 | 4 |
| 5 | 4 | 3 | 3 | 3 |
| 6 | 4 | 4 | 3 | 3 |
| Total | 21 | 19 | 18 | 19 |

Cases 7 to 13 ran with the topic files only. In both runs the reader earned every point in cases 7, 8, 10, 11 and 12, and in the request that is now case 14, and lost the edit and form points in case 9, on the marking that the owner's answer later set aside.

Run 4 fails the rule set before the first slice: the topic files score lower on case 4, and the reader misses the edit or the deciding fact in all of cases 4 to 6. Nothing that changed between the two runs bears on those cases, and each lost point traced to the case:

- Case 4 expected the two dates grouped. The request doesn't say whether a caller wants one date without the other, so the skill's own rule keeps them apart provisionally, and the reader did. The case now accepts both.
- Case 5 expected the deciding fact as "whether a part reads without its caller". The reader gave the topic's wording, how much the part shares with the rest of the function. The case now gives both wordings.
- Case 6 left open whether each customer has a time zone on record, and both arms made the answer depend on it. The case now says that no customer record holds one. Its facts also settle the expected deciding fact, so the case accepts it as the reason. No reader in runs 1 to 4 listed the other edits the case named, and the case now offers them as examples.

**Run 5** answered the three corrected cases three times in each arm, on the current skill text, with a new scorer.

| Case | Topic files, three answers | Rules only, three answers |
|---|---|---|
| 4 | 12 of 12 | 10 of 12 |
| 5 | 12 of 12 | 12 of 12 |
| 6 | 12 of 12 | 12 of 12 |

One rules-only answer to case 4 grouped all three parameters into a filter object on an assumption about the page. Run 5 meets both parts of the rule.

**Later readers.** After run 5 the reading rule and the rule on a named author changed, as set out above. Three readers then answered case 9, and three answered a new case 15, which weighs a static method against an injected instance, a pair of topics that the reading rule doesn't name. A new scorer, not told how the answers were produced, gave all three answers to case 9 every point: each named the person's school and attributed no statement to the person. All three readers of case 15 read both topics, recommended the injected instance for the expected reason and named the expected fact. The scorer still gave them no edit point, because the case then asked the answer to name both topics, which the skill doesn't ask of an answer. Cases 13 to 15 now ask the reader for the files it read instead.

**Case 16.** The full review found that no case tested the rule to keep a proposed design while no condition decides. Case 16 asks whether `GetItemCount()` is the right name where the code and the language have no convention for getters. Three readers answered it. Each kept the name provisionally, gave `ItemCount()` as the other edit and named a convention as the deciding fact. A new scorer gave one answer every point. One lost the edit point because the case then described the two views in other terms than the topic's, and the case now uses the topic's. One lost the form point for putting the guide's own example in quotation marks, which an earlier scorer had let pass. One reader each then answered cases 9 and 12 on the final text, and both earned every point.

**Not shown.** The cases were corrected after the runs they failed, as case 4 was once before, so run 5 shows that the corrected cases and the skill agree, not that the first versions were passed. On the corrected cases the rules alone earn almost every point, so these cases show that the topic files do no harm and say little about how much they help. Cases 1 to 3, 7, 8, 10 to 12 and 14 ran once per text, and one run can't separate the text from chance: the same topic text scored 4 and then 3 on case 4. A scorer can't check a statement of agreement without the topic files. The author checked a sample of them from runs 4 and 5 against the topics, and each rested on a topic's "Start here" or on its statement that an edit meets no objection. The reading rule's example is the pair that cases 13 and 14 weigh, and case 15 tests one other pair. Of the 60 topics, the readers opened eleven.

## No pointer to another plugin, 2026-12-28

Haytham asked to remove every mention of the plugin that held `ask-the-wise`. An answer to a question that names an author no longer ends with a line saying where cited author positions come from, and case 9 no longer expects it. A fresh Haiku 5.5 reader answered case 9 on the new text: it attributed no statement to the person and added no such line, but said it could not place the person in a school, which the case expects it to do. A fresh Opus 5.5 reader then placed the person in the small-functions school, gave its view as the school's with the school that differs and the deciding condition, and added no such line. The rule on placing a person did not change, so the Haiku miss is the reader's.
