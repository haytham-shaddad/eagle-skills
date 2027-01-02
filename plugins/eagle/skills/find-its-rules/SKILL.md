---
name: find-its-rules
description: "Settle what a story means with its owner through concrete examples, before design. Use to work out acceptance criteria, for Example Mapping or EXACT discovery, or when a story lacks a rule or an expected result. Skip it for settled rules and in reviews."
---

# Find its rules

Rules and expected results come from the spec or the owner. When you plan a feature, finish any research required by [pave-the-road](../pave-the-road/SKILL.md) step 2 first. Only the question about who needs the feature may come earlier. Otherwise look in the story, the project's decisions and documents, the code and its tests. Ask only about what they leave open.

1. Ask about the gaps that would change the design or a test in the [decision ownership](../principle-decision-ownership/SKILL.md) table. Give each an ordinary input with lettered outcomes and, where the rule has an edge, a second input there that differs in one condition. Leave a gap that depends on another answer for the next round, and say so. Stop when no gap left would change the design or a test.
2. When an example doesn't follow from the stated rules, say what is missing. Ask whether another rule applies or the example is wrong, and rely on neither until the owner answers.
3. Read back every rule with its examples and the edge where the outcome changes. Design and tests start from the version the owner confirms, and the plan keeps its examples with their values.

When the project's sources show that the story fixes one case of a wider problem, such as one of several crash reports with the same cause, add one row: (a) this case only, or (b) the wider problem, with the evidence and your recommendation. Work on this case until the owner picks (b). Ask nothing when no source shows a wider problem.

Note a separate request in one line as its own story and carry on with this one. List what the owner can't settle under Open questions, and leave out the design and tests that depend on it.

Read [grounding](references/grounding.md) before changing a rule.
