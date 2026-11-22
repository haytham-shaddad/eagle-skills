---
name: find-its-tests
description: "Finds the few tests a change needs, from its rules and concrete examples, and cuts the rest. Use before writing tests for a story or slice, when asked which tests to add, or when reviewing whether a change's tests add value. Prefers missing a minor case over a large suite that costs tokens and reader attention."
---

# Find its tests

A test earns its place when it fails because a rule a caller depends on broke, and no other check would catch that break. This skill finds those tests and leaves out the rest. It follows the EXACT method: examples come before code, a test list comes before tests, and each test starts red.

Missing a minor case is acceptable. Every test costs tokens for each agent that loads it and attention for each person who reads it. When the value of a test is in doubt, leave it out and list it under "Not tested".

The result is a test list. Writing the tests follows the active approval rules. `earn-its-place` asks whether a design is worth building, `find-its-shape` asks where code belongs, and this skill asks which tests the change needs. For a single bug fix, use `pstack:tdd` instead. It owns the regression test. `pstack:principle-test-behavior-not-implementation` judges whether each test asserts behavior; read it before step 4.

When the repository's rules require tests for a kind of change, those rules win. This skill then picks the smallest set that meets them.

Run steps 1 to 5 in order.

## 1. Fix the scope

Name the story or slice, and the release type, Preview or GA, as `earn-its-hold` step 2 defines it. Keep the scope small enough that one test list covers it. Split a larger change into vertical slices and give each its own list.

Done when the scope fits in one sentence.

## 2. Map the rules and examples

Read the work item, spec, or diff. List each rule that the change adds or changes. A rule is behavior a caller can observe: a user, an API client, another module, or persisted data.

For each rule, write one to three concrete examples as "given, when, then", with real values. Add a second or third example only for a boundary where a different result causes different harm. Write an unclear rule as an open question instead of a test.

Done when every rule has at least one example or an open question.

## 3. Find what already catches each break

For each example, name the **break**: the smallest code change that would make the rule false, such as an inverted condition, a dropped filter, an off-by-one boundary, or a missing tenant check.

Then find what would already fail on that break:

- An existing test. Read it, or run it against the break when reading cannot settle it.
- The compiler or type system. A type that makes the bad state unrepresentable needs no test.
- A framework guarantee or a constraint, such as a database unique index or a validation attribute that the framework enforces.

Done when each example has its break and either the check that catches it or "nothing".

## 4. Select

Keep an example as a test only when all of these hold:

1. Nothing from step 3 catches its break.
2. The break would harm a caller: wrong data, a wrong decision, a security or tenant leak, a lost write, or a broken contract.
3. It is the only kept example for that break. Two examples that one break makes fail are one test.
4. It passes the principle's two edits: it fails when the behavior breaks, and it keeps passing when only the internals change.

Cut these, and give the reason in one line:

- Tests that only check a call to an internal collaborator, that no exception was thrown, or that a value passed through unchanged.
- Tests that restate the implementation, such as a one-to-one mapping, a property getter, or a constant.
- Tests of the framework, the language, or a library.
- Tests of a private helper whose behavior a kept test already observes.
- A second example of the same break at a boundary with the same harm.

When a kept test would need broad harness setup, timing, slow infrastructure, or large fixtures for a small rule, use the closest cheap check instead, such as a focused script or a manual run. Record that check as the test's decision. No new test is better than a bad one.

Order the kept tests by harm. If the list is long, stop at the tests whose break harms data, security, money, or a contract. Move the rest to "Not tested".

Done when every example is kept, covered, cut, or moved to "Not tested".

## 5. Place each kept test

Test at the lowest level that observes the rule through a public seam. Use an integration test when the risk is in a boundary, such as a query, serialization, or a tenant filter. Use a unit test when the rule is pure logic. Follow the repository's test precedents for project, file, naming, and fixtures. Use `find-its-shape` when the home is unclear.

Done when each kept test has a level and a file.

## Writing the tests

Write the kept tests one at a time, red, green, then refactor. Each test must first fail for the reason its break names. For behavior that already exists, apply the break, see the test fail, and revert the break. A new rule found while writing goes back to step 2 as a list entry. Stop and ask when a test fails for an unexpected reason or a rule turns out to be unclear.

## Review mode

To review a change's tests, run steps 2 to 4 on the rules the diff changes, then compare with the tests the diff adds. Report each added test as keep, merge, or cut, and each missing kept test as a gap. Also apply step 4 to the existing tests in files the change edits, and report each that fails it. Leave tests in other files alone. Report gaps and weak tests as findings for `earn-its-hold`.

## Output

One table, numbered so that the user can answer by row:

| # | Rule | Example (given, when, then) | Break it catches | Decision | Level and file |
|---|---|---|---|---|---|

The decision is New, Covered by a named check, or Cut with a reason. Under the table, list:

- **Not tested.** The minor cases left out, one line each.
- **Open questions.** Rules that need the user or the work item before they can be tested.

## Grounding

`references/grounding.md` maps each rule to its source. Read it before you change a rule.
