---
name: find-its-tests
description: "Choose the smallest test list for a story or slice and write it test-first, or review test coverage and redundancy. Use before writing tests, and for TDD or EXACT on a story. Use pstack:tdd for a single bug fix."
---

# Find its tests

Prefer missing a minor case to maintaining a doubtful test. Pick the smallest set that meets repository requirements and return it as a list. Writing tests needs authorization. For a single bug fix, use `pstack:tdd` instead.

## 1. Fix the scope

Give each vertical slice one sentence and its own list. Record Preview or GA per `principle-release-type`.

## 2. Map the rules and examples

Read the story, spec, or diff and reuse agreed examples. An agreed example that no stated rule explains is still a gap. For each changed rule visible to a caller, give one given/when/then example with real values. Add up to two boundary examples when failure there would cause different harm. Settle every gap, including a missing rule or expected result, through [find-its-rules](../find-its-rules/SKILL.md). In a review, report it as an open question.

## 3. Find what already catches each break

Name the smallest change that breaks each example. Name the test, type, framework guarantee, or constraint that catches it, or write "nothing". Read the existing tests. If unsure and authorized, run them against the break.

## 4. Select

Read `pstack:principle-test-behavior-not-implementation`. Keep one example per uncovered break that harms a caller and passes both edits.

Cut internal call checks, bare "no exception" checks, pass-throughs, copies of the implementation, library or language checks, and duplicates. Give each reason in one line. If setup outweighs the rule, record a cheaper script or manual check instead.

Rank by harm. For long lists, keep only data, security, money, and contract risks beyond mandatory coverage. Move the rest to Not tested.

## 5. Place each kept test

Choose the lowest public boundary that exposes the break. Use integration tests for boundary risks and unit tests for pure logic. Follow local project, naming, and fixture conventions. If placement is unclear, use `find-its-shape`.

## 6. Order the new tests

Go through the kept examples from simple to complex. Mark one **Drives** when it needs code that no earlier row forces, including a combination with its own rule. Mark it **Protects** when existing code or earlier rows you name should already make it pass. List the Drives rows first.

## Writing the tests

Run the existing tests first. Take the Drives rows one at a time through red, green and refactor, then the Protects rows. Send discoveries back to step 2.

- **Red.** State the result you expect before each run. Only a failure caused by the missing behavior counts.
- **Unexpected result.** Find the cause before you edit. Ask the owner about a missing rule or requirements that conflict. Code that disagrees with a confirmed rule doesn't reopen the rule. When a Protects row fails because behavior is missing, take it through red, green and refactor before the next row.
- **First-run pass.** Name the code that covers the test. When the request includes implementation, break it temporarily to see the test fail, and restore it. Otherwise report that the test hasn't been seen failing. Then keep the test or cut it as a duplicate.
- **Refactor.** After each green, apply "One reason" from [one home](../principle-one-home/SKILL.md) to the code you changed. When it finds rules that change independently, try the smallest split and rerun the tests. Undo it if ownership is no clearer.
- **Mutation check.** When every row is green and the request includes implementation, run a mutation tool, such as Stryker.NET, on the files the change touched: `--since` the slice's base, or `--mutate` with only the fix's files for a recheck. Include the tests that reach that code, integration tests too, so a mutant no test reaches is a real gap. Judge only mutants on lines the change touched. Each surviving or uncovered one is a break that nothing catches: take it through steps 3 and 4. Add a Protects row for one that harms a caller, and see its test fail against that mutant. List the others under Not tested, and mark one that can't change behavior as equivalent. Skip the check and say so when no mutation tool can run here. Adding one to the repository is the owner's decision.

When the owner asks to check every step, stop with the evidence at each red or first-run pass, and again after each refactor with its green run, even when nothing needed refactoring. Stop at the list only while it isn't approved. When the owner names the steps to check, stop only at those. Carry on past a first-run pass they didn't name, and report it at the next stop or at the end.

## Review mode

Run steps 2 to 4 on the changed rules. Mark each added test keep, merge, or cut. Apply step 4 to existing tests only in edited files. Report weak tests and missing coverage to `earn-its-hold`.

## Output

| # | Rule | Example (given, when, then) | Break it catches | Decision | Level and file |
|---|---|---|---|---|---|

Number the rows. Decide New (Drives or Protects), Covered by a named check, or Cut with a reason. List minor omissions under Not tested and unresolved rules under Open questions.

Read [grounding](references/grounding.md) before changing a rule.
