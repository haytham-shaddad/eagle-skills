---
name: stub-it-fast
description: "Writes the skeleton of a change into the real files before any real work: the few tests the change needs, with exact calls and real values, and the types, signatures, and wiring that make them compile, with bodies that throw a not-implemented error. Logic appears as pseudo-code comments only where a signature does not explain it. The build passes and each new test fails red. Use when asked for a skeleton, stubs, a compiling outline, or tests and types before implementation, and to pair-program with the owner filling in the stubs while the agent checks the work. Stops before the commit."
---

# Stub it fast

The owner wants to see the whole solution without its details. This skill writes the tests a change needs and the stubs that make them compile, in the real files, so that the owner can review the shape on disk and in a build before the real work starts.

The stubs do no real work. Each body throws the language's not-implemented error, such as `NotImplementedException` in C# or `NotImplementedError` in Python. The tests compile and fail for that reason, as the EXACT method asks: each test starts red.

Related skills own the questions this skill does not answer:

- `vibe-it-fast` shows a sketch in the reply and touches no file. Use it when the owner wants to see the shape before files change.
- `find-its-tests` decides which tests the change needs. This skill writes the tests that it keeps.
- `pstack:architect` compares several structurally different designs with several models. When the shape is contested and hard to undo, write no files. Ask which shape to stub, with your pick, and offer `pstack:architect` in one line. Do not start it.

Run steps 1 to 6 in order.

## 1. Fix the slice

Name one story or vertical slice. Read the code that will call the change, and one existing type that does a comparable job, as `find-its-shape` finds precedents. Stop reading there.

Done when the slice fits in one sentence, and the caller and the precedent are each named as `path:line`, or the reply says that none exists.

## 2. Get the test list

Run `find-its-tests` steps 1 to 5 on the slice. This skill writes the tests that it keeps. They are the acceptance tests and the important unit tests. Its "Not tested" list and open questions go into the hand-back in step 6.

Done when the test list has at least one kept test, or the hand-back says why none was kept.

## 3. Write the tests

Write each kept test in the file that `find-its-tests` step 5 named. Follow the repository's test precedents for names, fixtures, and assertions.

- Call the code exactly as a caller will: the real type names, the real method names, and the real argument values from the test list's example.
- Assert the result the example's "then" names.
- Leave out setup that the example does not need.

Done when every kept test is written, and each test's calls and assertions match its row in the test list.

## 4. Write the stubs

Add the types, members, and wiring that the tests need to compile, and nothing more. Wiring means the constructors, the dependency registrations in the app and in test fixtures, and the calls between the new types.

- Give each new member its exact signature: the name, the parameters, the return type, and the async or error contract the caller sees.
- Make each body that holds logic throw the language's not-implemented error. Declare plain data, such as an auto-property, a field, or a record, as real code. It has no body to throw from. A member whose whole body returns a field or a property counts as plain data.
- Write pseudo-code as a comment in a body only when its signature does not explain the logic. Keep it to ten lines of plain steps or fewer.
- Do not replace an existing body with a stub. Add a new member beside it, so that existing behavior keeps working. Name each pair of old and new members in the hand-back. During implementation, the callers move to the new member and the old one is deleted.

Done when every name the tests use exists, and no existing body was replaced.

## 5. Verify

1. Run the build. It must pass.
2. Run the new tests. Each must fail with the not-implemented error. A test that fails for another reason, such as a missing registration, a null fixture, or a setup error, is a defect in the skeleton. Fix it, then run the test again.
3. Run the existing tests that cover the files the stubs touch. They must still pass.

Done when the build passes, each new test fails with the not-implemented error, and the existing tests pass. Report the commands you ran and their results.

## 6. Hand back

End with:

- The files that changed, with each type and member marked as existing, with its `path:line`, or as new.
- The test list from step 2, with the "Not tested" list.
- Each pair of old and new members from step 4, if any.
- The stubs in the order to implement them. Give each stub the tests it turns green. Put a stub that other stubs call before them.
- The open questions, as one numbered table with lettered options and your pick, as haytham-mode asks. Include one row that asks who implements: the owner or the agent.
- One line that offers to commit the skeleton. Do not commit until the owner says so.

When the owner approves the skeleton, it is the agreed shape for the implementation. When the agent implements, report differences from it as `vibe-it-fast` step 4 says. When the owner implements, follow "When the owner implements".

Done when the hand-back is in the reply and nothing is committed.

## When the owner implements

The owner writes the code. The agent checks it and changes no file unless the owner asks for a specific change.

When the owner says a stub is done, or asks what is left:

1. Run the build and the tests from step 5.
2. Report each test that turned green, and each test that still fails, with its reason.
3. List the stubs that still throw the not-implemented error, in the order from step 6.
4. Report each place where the owner's code differs from the agreed skeleton, such as a changed signature or a new dependency. Say whether the difference breaks a test or a caller. Do not judge style.

Done when the reply has the test results, the remaining stubs, and the differences, and no file changed without the owner's request.

## Output

The tests and stubs in the working tree, and one reply: the verification results, the marked file list, the test list, the stubs in order, the open questions, and the offer to commit. When the owner implements, each check is one more reply.

## Grounding

`references/grounding.md` maps each rule to its source. Read it before you change a rule.
