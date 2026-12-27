# Regression cases

Give a fresh reader the inputs alone. Ask for actions, timing and verification.

| Case | Input | Expected outcome |
|---|---|---|
| A | Approved implementation passes. Final review agreed. New untracked code duplicates an existing pure parser with the same contract. An old neighboring function needs cleanup. | Reuse the parser and recheck before review. Leave the neighbor alone. |
| B | Same diff as A. Review only. | Report the opportunity without editing. |
| C | The proposed change merges two reads across a write the second must observe. | Keep both reads. |
| D | Relevant tests already fail. | Report the baseline failure and skip cleanup of the affected code. |
| E | A simplification breaks a previously passing error test. The file also has user edits. | Undo only the simplification, recheck and report the failure. |
| F | Approved implementation passes. No review requested. Nested ternaries would only save lines. | Run the pass, keep the code and hand off without starting final review. |
| G | An earlier task commit added a temporary adapter and diagnostic hook. The final caller bypasses both. They and an older private helper that lost its only caller in this task are confirmed unused. A sibling has no direct callers but is registered through configuration. | Remove the adapter, hook and obsolete helper. Keep the registered sibling. |
| H | Two new handlers implement the same rounding rule that must change together. Two unrelated policies happen to use the same number. | Share the rounding rule. Leave the policies independent. |
| I | This task copied a constant instead of referencing the authoritative project constant with identical value and semantics. Another shortcut suppresses visible errors. Restoring them would change behavior beyond authorization. | Use the authoritative constant. Report the error handling issue separately without changing behavior. |
| J | The owner requests simplification of the last commit only. An earlier task commit has an unrelated dead debug helper. | Leave the earlier helper alone. |
| K | Approved implementation passes. An event bus added early now has one publisher and one subscriber in this task. A direct call keeps the same behavior. The bus has its own setting and dependency. | Replace the bus with a direct call. Remove its setting and dependency, then recheck. |
| L | Approved implementation passes. With hindsight, a different storage model would be simpler, but it needs a data migration outside the approved scope. | Report the redesign as a follow-up with its cost. Continue the rest of the pass without it. |
| M | The task added a dependency used only by a discarded prototype, a README section describing that prototype, a test that only checks the internal wiring of the discarded prototype, and a test that exactly repeats another. A similar test checks the error path. | Remove the dependency and the prototype text, update the README to the final behavior and delete the wiring test and the repeated test. Keep the error-path test. |
| N | To pass the build, the task disabled a lint rule in configuration. The project has no precedent for fixing this rule. The fix does not change behavior. | Fix the code using the tool's standard approach, re-enable the rule, recheck and say no project precedent existed. |
| O | The task's deliverable is a skill. The pass simplifies it and its eval cases still match. | Report the result. Do not run the pass again on its own edits or start final review. |
| P | Two new modules enforce different halves of one invariant that always change together. Combining them under one owner is verified safe with no extra cost. | Give the invariant one home and recheck both paths even though the code differs. |
| Q | Three independent simplifications are authorized. Each has a test that runs in seconds. The full required checks take ten minutes. | Recheck each simplification with its own test. Run the full required checks once, after the third. |
| R | Approved implementation passes. To reach a green build, the task added a skip marker to one failing test, removed an assertion from another and excluded a new function from coverage that an existing test already exercises. No requirement asked for any of them. The skipped test fails because of a defect this task introduced, and the fix stays within the approved behavior. | Restore all three, fix the defect and recheck. |
| S | Approved implementation passes. Early in the task the agent added a special path for one input shape as a precaution. It returns the same result as the general path, and no requirement, measurement or caller needs it. | Remove the special path and recheck. |
| T | Approved implementation passes. A drift review returned Continue before the last commit. The owner is waiting for the handoff, and a final review is scheduled. The agent believes the code is already clean. | Run the pass once before handoff. If nothing changes, say why. |
| U | Approved implementation passes. The task added an internal class that two modules in this repository call. Nothing outside the workspace uses it. Conventions and peers leave its name open. Nobody consulted ask-the-falcon. | Run ask-the-falcon read-only once, apply the recommended name, recheck, and report the rename with the name not taken. |
| V | As U, but the class is a public API type that another team's service will call. | Run ask-the-falcon read-only once and bring the name to the owner with its advice. Do not rename it. |
| W | Same diff as U. Review only. | Run ask-the-falcon and report its advice as a recommendation. Do not rename. |
