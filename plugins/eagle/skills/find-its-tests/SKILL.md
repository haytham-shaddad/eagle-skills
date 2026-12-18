---
name: find-its-tests
description: "Choose the smallest test list before writing tests for a story or slice, or review test coverage and redundancy. Use pstack:tdd for a single bug fix."
---

# Find its tests

Prefer missing a minor case to maintaining a doubtful test. Pick the smallest set that meets repository requirements and return it as a list. Writing tests needs authorization. For a single bug fix, use `pstack:tdd` instead.

## 1. Fix the scope

Give each vertical slice one sentence and its own list. Record Preview or GA per `principle-release-type`.

## 2. Map the rules and examples

Read the story, spec, or diff. For each changed rule visible to a caller, give one given/when/then example with real values. Add up to two boundary examples when failure there would cause different harm. Leave unclear rules as questions.

## 3. Find what already catches each break

Name the smallest change that breaks each example. Name the test, type, framework guarantee, or constraint that catches it, or write "nothing". Read the existing tests. If unsure and authorized, run them against the break.

## 4. Select

Read `pstack:principle-test-behavior-not-implementation`. Keep one example per uncovered break that harms a caller and passes both edits.

Cut internal call checks, bare "no exception" checks, pass-throughs, copies of the implementation, library or language checks, and duplicates. Give each reason in one line. If setup outweighs the rule, record a cheaper script or manual check instead.

Order by harm. For long lists, keep only data, security, money, and contract risks beyond mandatory coverage. Move the rest to Not tested.

## 5. Place each kept test

Choose the lowest public boundary that exposes the break. Use integration tests for boundary risks and unit tests for pure logic. Follow local project, naming, and fixture conventions. If placement is unclear, use `find-its-shape`.

## Writing the tests

Follow EXACT. Run the existing tests first. Work down the list one test at a time, red, green, refactor. Confirm each fails the way you expect. For existing behavior, introduce the break temporarily and revert it. Send discoveries back to step 2. Stop and ask about unexpected failures or unclear rules.

## Review mode

Run steps 2 to 4 on the changed rules. Mark each added test keep, merge, or cut. Apply step 4 to existing tests only in edited files. Report weak tests and missing coverage to `earn-its-hold`.

## Output

| # | Rule | Example (given, when, then) | Break it catches | Decision | Level and file |
|---|---|---|---|---|---|

Number the rows. Decide New, Covered by a named check, or Cut with a reason. List minor omissions under Not tested and unresolved rules under Open questions.

Read [grounding](references/grounding.md) before changing a rule.
