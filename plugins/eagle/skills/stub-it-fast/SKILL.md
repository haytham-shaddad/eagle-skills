---
name: stub-it-fast
description: "Use for a requested compiling skeleton, stubs, tests and types before implementation, or pairing while the owner fills in the stubs. Write real files. Stop before committing."
---

# Stub it fast

The build passes. Every new test reaches a stub and fails with the language's not-implemented error. Existing behavior still works.

For a sketch in chat, use `vibe-it-fast`. If the design is contested and hard to undo, write nothing. Ask in the `principle-decision-ownership` table which shape to stub, give your pick, and offer `pstack:architect` without starting it.

1. Limit the work to one story or vertical slice. Read the caller and one comparable type per `principle-follow-precedent`. Cite each as `path:line` or report that it's absent.
2. Use `find-its-tests` to select acceptance tests and important unit tests. If none qualify, say why.
3. Write only the selected tests, in the agreed files. Follow local fixtures and conventions. Use the exact calls, values, and expected results from the examples.
4. Add only the types, signatures, and wiring those tests need. Preserve async and error contracts. Wire constructors, registrations, fixtures, and calls. Implement plain data and field accessors. Throw the not-implemented error in every logic body. Only where the signature leaves the logic unclear, add a temporary pseudo-code comment of at most ten lines. Remove it during implementation.
5. Build, run the new tests, then run the affected existing tests. Fix and rerun any test that fails for the wrong reason. Report commands and results.

Keep existing implementations intact. Add replacements next to them and list each pair. Migrate callers and delete old members during implementation.

## Hand back the skeleton

Show the changed files, existing types and members with `path:line`, and new ones marked `new`. Include the test list and "Not tested". Order stubs with dependencies first and name the tests each one turns green.

Use `principle-decision-ownership` for open questions, including who implements. Offer to commit the skeleton and wait for approval.

Treat the approved skeleton as agreed. Report deviations and why. Ask before going beyond scope.

## When the owner implements

On each completion or progress request, rerun the build and both test sets. Report newly passing tests, failures with reasons, remaining stubs in dependency order, and every deviation from the skeleton. Say whether each deviation breaks a test or caller. Skip style judgments. Edit only what the owner specifically asks for.

[Read before changing a rule](references/grounding.md).
