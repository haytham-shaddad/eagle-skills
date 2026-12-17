---
name: find-the-wheel
description: "Survey prior art for a feature, a carry-over, or an open-ended question about what exists. Use before feature plans and design decisions. For one specific library capability, abstraction, convention, or example use principle-dont-reinvent-the-wheel."
---

# Find the wheel

A **wheel** is anything that already serves the need, including a use case, glossary term, feature, or mechanism. Record the evidence. Do not change code or configuration or choose a design. The caller and repository rules determine where to keep the survey.

| Request | Action |
|---|---|
| Explicit survey or open-ended discovery | Run the survey below. |
| One bounded lookup | Apply `principle-dont-reinvent-the-wheel` and stop. |
| Feature design, carry-over, or revision to a feature decision | Reuse a current survey of this need. Otherwise survey before planning unless the owner supplied the design independently. |

An owner choice from agent-proposed options still needs the survey if those options lacked research. An agent's pick or a single local match never settles discovery.

## 1. State the need

Write one sentence: who needs what. If the request names a solution, write the need behind it. If the request does not say who, write "not stated" for the people and make that the first question to the owner.

Done when the sentence names the people, or says they are not stated, and names their need and no mechanism.

## 2. Use known sources for other products

Use product and legacy system references from the conversation, repository documents, and prior notes on this need. Do not ask the owner to name products or locate their source, even in the closing questions.

Continue with the survey even if no source is available.

## 3. Search the five places, nearest first

| # | Place | How |
|---|---|---|
| 1 | The repository's recorded decisions, rejected ideas, glossary, and product notes | As the repository's instructions say |
| 2 | The repository's code and documents, and earlier agent notes on the same need | Read them. Agent notes are often ignored by Git, so search their folder directly |
| 3 | The owner's other products and legacy systems | Read the sources identified in step 2 without changing them |
| 4 | Installed dependencies and the platform | Their own documentation and interfaces |
| 5 | Outside products, standards, and published methods | Primary sources, up to a number of sources that you state before you start. Use `research` when it is installed |

Search a spike or experiment branch only when the owner names it. Mention a known exclusion once.

Give each place exactly one result:

- **Found**, with the wheels.
- **None found**, with where you searched.
- **Not searched**, with the reason, such as no known source or no network.

If the owner already stated that no other product serves the need, record place 3 as "none found" and cite that statement.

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
