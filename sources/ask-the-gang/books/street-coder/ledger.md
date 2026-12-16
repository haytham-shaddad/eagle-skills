# street-coder: merged ledger

A body document counts as read in full when either lane read it in full. Every body document of the manifest (kind `body`) is listed. The Claude column is checked against the line ranges of the lane's Read calls in its subagent transcript. The Codex column is checked against the `command_execution` items in `receipt-codex.json.stdout`: the command numbers below count those items in order, and their line ranges cover each file. The sidecar records what each command printed, not how much of a long output the model was shown.

| Document | Title | Claude | Codex | Codex evidence | Merged |
|---|---|---|---|---|---|
| 003.txt | Street Coder (title page) | read in full | read in full | cmd 4 (exit 1 from a later rg path; Get-Content printed the page) | read in full |
| 008.txt | ch 1, To the streets | read in part: headings; 1.4.2 to 1.6 | read in full | cmd 23 | read in full |
| 009.txt | ch 2, Practical theory | read in full | read in full | cmd 6, again 7 and 8 | read in full |
| 010.txt | ch 3, Useful anti-patterns | read in full | read in full | cmds 9 to 11 | read in full |
| 011.txt | ch 4, Tasty testing | read in full | read in full | cmds 12 and 13 | read in full |
| 012.txt | ch 5, Rewarding refactoring | read in full | read in full | cmd 14 | read in full |
| 013.txt | ch 6, Security by scrutiny | read in part: headings; 6.3 to 6.3.4; 6.3.5 from listing 6.4 to listing 6.6; search hits in 6.4.3, 6.5, 6.5.1 | read in full | cmds 15 to 17 | read in full |
| 014.txt | ch 7, Opinionated optimization | read in part: headings; 7.2 to 7.4.1; 7.5.4 to 7.6; search hits in 7.1 and 7.4.3 to 7.5.3 | read in full | cmds 18 and 19 | read in full |
| 015.txt | ch 8, Palatable scalability | read in part: headings; 8.1 and 8.1.1; 8.4 to 8.5 | read in full | cmds 20 and 21 | read in full |
| 016.txt | ch 9, Living with bugs | read in full | read in full | cmds 22 and 23 | read in full |

Body documents that neither lane read in full: none.

Front matter (002, 004 to 007, 018) and the index (017) are not body documents. Both lanes read the index in full.

## Left out by the Claude lane

Left out: ch 3, "Don’t use inheritance" (sidebar "On SOLID principles"), the Liskov principle restated as "Stick to the contract" gives no design rule beyond keeping contracts.
Left out: ch 3, "Leverage functions", one statement per line is formatting, not type, function, or name design.
Left out: ch 2, "Proof of validity", the brace-style and arrow-syntax sidebars are formatting and readability remarks without a design rule.
Left out: ch 2, "To be nullable or non-nullable", the String.Empty sidebar is about literal notation; unsure that it is a type rule.
Left out: ch 4, "Naming tests", test names are testing practice.
Left out: ch 4, "Eliminate null checks", the nameof operator is a technique.
Left out: ch 5, "Why do we refactor?", grouping complex data types into smaller atomic parts is given as a benefit of refactoring, not as a rule.
Left out: ch 5, "The final stretch", weighing elegance against cost is process advice.
Left out: ch 2, "List", "Dictionary", and "HashSet", the choices between data structures are performance tuning.
Left out: ch 7, "Evaluating 2b or not 2b" {#s014.9} and "Don’t pack data", operand ordering and member sizes are performance tuning.
Left out: ch 8, "Don’t use locks", a private lock object and pure functions are a concurrency technique and a definition.
Left out: ch 8, "Double-checked locking", LimitedList leaves out an indexer in an example; not stated as a rule.
Left out: ch 8, "The gotchas of async code", "Don’t mix sync and async" is a calling rule; unsure that it is about function design.
Left out: ch 6, "Cross-site scripting", a named tuple in place of a view-model class is offered as a shortcut that loses reuse; unsure that it is a position, and it would oppose O25.
Left out: ch 6, "SQL injection attacks", the FormattableString parameter type is a technique for one library.

## Left out by the Codex lane

Left out: 1.4.2 Paragliding on paradigms, general criticism of adopting paradigms without examining their costs gives no specific rule for a design part.
Left out: 2.2 Inside data structures, collection-selection advice based solely on lookup, insertion, traversal or allocation performance gives no additional rule for a production type’s interface.
Left out: 2.3.2 Proof of validity, arrow syntax and brace placement concern formatting rather than function design.
Left out: 2.3.5 To be nullable or non-nullable, Tony Hoare’s characterization of null and the suggested alternative name for nullable references concern language design.
Left out: 2.3.5 To be nullable or non-nullable, spelling empty strings with `String.Empty` and choosing `is null` concern expression syntax.
Left out: 3.4.1 Reuse or copy?, Leon Bambrick’s variation on Phil Karlton’s quotation identifies naming as difficult without prescribing a naming rule.
Left out: 3.6 Don’t use inheritance, the unnamed formulations of SOLID principles are accounts of the principles under discussion, with no individual speaker identified except Barbara Liskov.
Left out: 3.8.2 Use goto, the discussion of Dijkstra and Wirth concerns a paper’s title and the history of a control-flow construct.
Left out: 4.1.2 Automated tests, the preference for testing public functions describes test selection without requiring changes to production visibility.
Left out: 4.8 Naming tests, the `A_B_C` scheme and test suffixes apply specifically to tests.
Left out: 5.2.4 Refactor to make refactoring easier, the pass-through `BlabStorage` implementation is expressly accepted for the example and gives no general rule on retaining delegators.
Left out: 5.4 When not to refactor, the criteria concern prioritizing refactoring work.
Left out: 6.3.4 SQL injection attacks, query parameterization and input sanitization concern database operations rather than the design of function parameters.
Left out: 6.5.1 Keeping secrets in source code, returning a hash and salt together in a record is an implementation step without a stated general rule for multiple return values.
Left out: 7.1.1 Simple benchmarking, the `DivRem` comparison measures performance without prescribing output parameters.
Left out: 7.3.3 Evaluating 2b || !2b, expression ordering is a performance technique without a function-design rule.
Left out: 8.1 Don’t use locks, the discussion of pure functions defines purity and describes its thread-safety benefit without prescribing that functions be pure.
Left out: 8.1.1 Double-checked locking, `Instance`, `LazyInitializer` and double-checked locking illustrate synchronization techniques without prescribing singleton use or naming.
Left out: 8.5 Respect the monolith, the recommendation concerns deployment architecture rather than the number of types.
Left out: 9.2.3 Exception resiliency, the conventional statement about GET and POST is an unattributed account that the author qualifies.
Left out: 9.3 Don’t debug, tracing, crash dumps and rubber-duck debugging are diagnostic practices.

## Rows rejected at reconciliation

`reconcile.md` lists 23 Codex rows that are not in `positions.md` (Match `b-only`, Note starting "Rejected"), each with its reason. One of them, KAPX49, is an account of Barbara Liskov.

