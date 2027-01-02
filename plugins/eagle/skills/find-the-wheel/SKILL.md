---
name: find-the-wheel
description: "Survey prior art before feature plans, carry-overs, and design decisions or for open-ended discovery. Also answers a bounded lookup at any stage, including design, implementation and review: one question about a solution, library, convention, example, test, or prior investigation that may already exist."
---

# Find the wheel

Survey what people need and what already serves them. Leave code, configuration, and design decisions alone. Keep the survey where the caller and repository say. Open a page in full before you cite it, because a search result shows only an excerpt and can hide the section you need, such as a list of sample apps. When the need uses a library, package, platform or service, read the official samples, SDKs and cookbook code that its maintainers link from its docs or repository, because they show working use that the docs leave out.

## Bounded lookup

For a single question at any stage, such as a design choice or how to call a library during implementation, reuse applicable evidence or check the nearest authoritative source. For a design choice, look wherever that kind of choice has been solved: products, vendor guidance, standards, research, code or a sibling feature. Follow `principle-follow-precedent` for repository examples. Widen the search only while it could change the choice. Give the caller the source, its fit and the remaining gap, or say where you looked, with no separate report. For a source that doesn't fit, say why and what would make it worth another look, under `principle-reopen-condition`. Then stop.

## Full survey

Run a full survey for feature discovery, open-ended prior art and explicit survey requests, even with a local match. Before drafting a feature plan, decision record or work item, planning a carry-over or revising a decision, survey unless current research covers the need or the owner supplied the design independently. Picking an agent's unresearched option still requires a survey, or a bounded lookup when a current survey already covers the need.

## 1. State the need

Write who needs what in one sentence without naming a mechanism. If you don't know who, write "not stated" for the people and ask who they are first.

## 2. Use known sources for other products

Use references from the conversation, the repository, and prior notes. Never ask for products or paths, even at close. Continue without them.

## 3. Search the five places, nearest first

1. Decisions, rejected ideas, glossary, and product notes, as repository instructions locate them.
2. Code, docs, and prior notes on this need. Search ignored notes directly.
3. Known products and legacy systems, read-only.
4. Installed dependencies and the platforms the need uses: their interfaces, docs, and official samples, SDKs, and cookbook code.
5. Outside products, standards, and methods. State a primary-source limit first. Search with the need sentence as well as the names you know. Count only sources you read.

Search spike or experiment branches only when the owner names them. Mention exclusions once. Give each place one result. **Found** names the matches. **None found** names where you looked, or cites the owner's explicit "none" for place 3. **Not searched** says why.

## 4. Record what each wheel shows

Keep problem records apart from solution records. Compare use cases, features and behavior, terms, challenges, and limits. Name each product, feature, term, or mechanism directly. Include drawbacks. For an empty entry, give "none found" and the search scope.

Label each claim **Read** with the owning source at `path:line` or URL, **Reported** with the secondhand note, or **Stated** for recall or owner input. Verify counts at the source.

Record legacy behavior before judging fit. Tie each feature to a use case or a question. Classify each legacy feature and limit as **needed**, **accident**, or **unknown** from evidence.

## 5. Compare

Use one matrix with use cases as rows and every candidate as a column. Show gaps and features without a use case. Check each candidate's terms against the glossary and flag missing terms.

## 6. Close the survey

Give all five results. Reach the outside limit, exhaust the sources, or explain why you couldn't search. List the Reported and Stated items. Number the owner's questions in one list, including every unknown and any missing use case. Hand the evidence to `earn-its-place`.

Read [grounding](references/grounding.md) before changing a rule.
