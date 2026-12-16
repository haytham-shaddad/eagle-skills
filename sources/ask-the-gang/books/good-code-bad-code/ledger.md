# good-code-bad-code: ledger

The merged ledger of both extractors for the 18 body documents in `extract/manifest.json`. A document counts as read in full when either lane read it in full. Claude's column is its own ledger in `positions-claude.md`. Codex's column is its own ledger in `positions-codex.md`, checked against the commands in `receipt-codex.json.stdout`.

| Document | Title | Claude | Codex (own ledger) | Codex (commands) | Merged |
|---|---|---|---|---|---|
| 003 | Good Code, Bad Code (title page) | read in full | read in full | search hits only | read in full |
| 007 | Part 1 In theory | read in full | read in full | search hits only | read in full |
| 008 | 1 Code quality | read in full | read in full | read in full | read in full |
| 009 | 2 Layers of abstraction | read in full | read in full | read in full | read in full |
| 010 | 3 Other engineers and code contracts | read in full | read in full | read in full | read in full |
| 011 | 4 Errors | read in full | read in full | read in full | read in full |
| 012 | Part 2 In practice | read in full | read in full | search hits only | read in full |
| 013 | 5 Make code readable | read in full | read in full | read in full | read in full |
| 014 | 6 Avoid surprises | read in full | read in full | read in full | read in full |
| 015 | 7 Make code hard to misuse | read in full | read in full | read in full | read in full |
| 016 | 8 Make code modular | read in full | read in full | read in full | read in full |
| 017 | 9 Make code reusable and generalizable | read in full | read in full | read in full | read in full |
| 018 | Part 3 Unit testing | read in full | read in full | search hits only | read in full |
| 019 | 10 Unit testing principles | read in full | read in full | read in full | read in full |
| 020 | 11 Unit testing practices | read in part: all sections except 11.5 (assertion matchers), whose long lines were read to 400 characters | read in full | read in full | read in full |
| 021 | Appendix A. Chocolate brownie recipe | read in full | read in full | search hits only | read in full |
| 022 | Appendix B. Null safety and optionals | read in full | read in full | search hits only | read in full |
| 023 | Appendix C. Extra code examples | read in full | read in full | search hits only | read in full |

Every body document was read in full by at least one lane. For seven documents (003, 007, 012, 018, 021, 022, 023) that rests on Claude's ledger alone. Codex's ledger says it read them in full, but its commands opened them only through one keyword search, which printed the matching lines. The Claude ledger is the agent's own report; this session did not check it against the agent's transcript.

The Codex sidecar holds the full output of each command. Whether the Codex model saw all of each long file, or a truncated part, is not recorded.
