---
name: find-the-wheel
description: "Finds what already exists for a need before it is designed, so that neither the problem nor the solution is reinvented: use cases, features, terms, challenges, and limitations, in this repository, in the owner's other products, in installed dependencies, and outside. Use before writing a decision record, design, plan, or work item for a feature, before carrying features over from another system, and when asked what exists already or for prior art."
---

# Find the wheel

A **wheel** is anything that already exists for the need: a recorded use case, a feature of another product, a term in the glossary, a mechanism in the code, a published method. Find the wheels first. The design step judges them afterward.

The skill produces a record. It changes no code and makes no design decision. Where the record is kept, and who writes terms and decisions into the repository, are for the repository's rules and the skills that own those files.

Use it for a feature or a carry-over. A plan that changes a feature's decision record, such as a rework after review findings, counts as a feature. Skip the survey only when the design is decided:

| Where the design came from | Decided |
|---|---|
| The owner stated it in their own words, and no agent or skill had offered it as an option | Yes |
| The owner picked it after a survey of this need | Yes |
| The owner picked it from options that an agent or a skill wrote, with no survey behind them | No |
| An agent or a skill picked it | No |

## 1. State the need

Write one sentence: who needs what. If the request names a solution, write the need behind it. If the request does not say who, write "not stated" for the people and make that the first question to the owner.

Done when the sentence names the people, or says they are not stated, and names their need and no mechanism.

## 2. Ask the owner about other products

Ask once, at the start: "Which other products or legacy systems serve this need, and where is their source?" A repository document that lists them for this need replaces the question. Go on with the places that do not depend on the answer.

Done when the answer is in the record, or the record says that no answer was available.

## 3. Search the five places, nearest first

| # | Place | How |
|---|---|---|
| 1 | The repository's recorded decisions, rejected ideas, glossary, and product notes | As the repository's instructions say |
| 2 | The repository's code and documents, and earlier agent notes on the same need | Read them. Agent notes are often ignored by Git, so search their folder directly |
| 3 | The owner's other products and legacy systems | Read-only, at the places the owner named in step 2 |
| 4 | Installed dependencies and the platform | Their own documentation and interfaces |
| 5 | Outside products, standards, and published methods | Primary sources, up to a number of sources that you state before you start. Use `research` when it is installed |

A spike or experiment branch is a place to look only when the owner names it.

Give each place exactly one result:

- **Found**, with the wheels.
- **None found**, with where you searched.
- **Not searched**, with the reason, such as no answer in step 2 or no network.

When the owner answers that no other product serves the need, place 3 is "none found", with that answer as its source.

Done when each of the five places has one of the three results.

## 4. Record what each wheel shows

Keep one record for the problem and one for the solution.

| Output | Problem | Solution |
|---|---|---|
| Use cases | Who needs what, and when | Which use cases each wheel serves |
| Features | What users must be able to do | What each wheel offers, behaviors included, such as which widgets a filter reaches |
| Terms | What the people with the need call things | What each wheel calls them, beside the glossary's term |
| Challenges | What makes the need hard | What each wheel had to solve |
| Limitations | Limits that come from the need | Limits of each wheel |

Give every item one evidence label:

- **Read**: you read the owning source, which is the code, the product, or the primary document. Cite a path and line, or a URL.
- **Reported**: the item comes from someone else's note or summary. Cite the note.
- **Stated**: the item comes from recall or from the owner.

An output with nothing in it says "none found" and where you searched. It takes no evidence label.

Read an old system for the problem it solved:

- For each of its features, write the use case behind it, or a question to the owner about which work needs it.
- Label each of its features and limits **needed**, **accident**, or **unknown**, from evidence. An unknown item becomes a question to the owner.
- Count a thing in the owning source before you write the count.
- Record each feature as it is. Whether it fits the current design is judged after the survey.

Done when every item has an evidence label, every feature has a use case or a question, and every feature and limit of an old system has one of the three labels.

## 5. Compare

Make one table with the use cases as rows and the wheels as columns. Mark which wheel serves which use case. The table shows a use case that no wheel serves and a feature that serves no recorded use case.

List the terms beside it: each wheel's term, the glossary's term, and the terms the glossary lacks.

Done when every use case and every wheel is in the table.

## 6. Close the survey

The survey ends when all four hold:

1. Each place has a result.
2. The record has at least one use case, or it says that none was found and asks the owner.
3. Each unknown item is a question to the owner.
4. The outside search reached its stated number of sources, ran out of them, or is recorded as not searched. Only a source that you read counts toward the number.

A wheel is evidence for the design, and precedent alone does not decide it. Record what is bad about a wheel as well as what is good. Hand the record to the design step: `earn-its-place` judges what is worth building.

Done when the four conditions hold and the questions for the owner are in one numbered list.

## Output

The need, the five places with their results, the two records, the comparison table, the numbered questions for the owner, and the list of items that are Reported or Stated. In the record, name each wheel by what it is: a product, a feature, a term, a mechanism.

## Grounding

`references/grounding.md` maps each rule to its source. Read it before you change a rule.
