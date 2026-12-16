# software-mistakes-tradeoffs: ledger

The merged reading record of both extractors. A body document counts as read in full when either lane read it in full. Each lane's claim was checked against its tool calls: the Codex commands in `receipt-codex.json.stdout` (`command_execution` items), and the Read calls in the Claude subagent transcript (`agent-a1b46b9c009a380c2.jsonl`).

| Document | Title | Merged | Claude lane | Codex lane |
|---|---|---|---|---|
| 003 | Software Mistakes and Tradeoffs (title page) | read in full | read in full (`cat`) | read in full (`Get-Content text/003.txt,text/008.txt`) |
| 008 | 1 Introduction | read in full | read in full (`cat -n`, 116 lines) | read in full |
| 009 | 2 Code duplication is not always bad | read in full | read in full (Read, lines 1 to 213) | read in full (`Get-Content -Raw`) |
| 010 | 3 Exceptions vs. other patterns of handling errors | read in full | read in full (Read, lines 1 to 309) | read in full |
| 011 | 4 Balancing flexibility and complexity | read in full | read in full (Read, lines 1 to 206) | read in full |
| 012 | 5 Premature optimization vs. optimizing the hot path | read in full | read in part: all headings; search hits, including 5.1.2 and 5.3.1 | read in full |
| 013 | 6 Simplicity vs. cost of maintenance for your API | read in full | read in full (Read, lines 1 to 260) | read in full |
| 014 | 7 Working effectively with date and time data | read in full | read in full (three Reads: lines 1 to 230, 230 to 429, 430 to 559) | read in full |
| 015 | 8 Leveraging data locality and memory of your machines | read in full | read in part: all headings; search hits | read in full |
| 016 | 9 Third-party libraries | read in full | read in part: all headings; 9.1, 9.2.1, 9.3 to 9.3.2, 9.4 to 9.4.2, 9.5 to 9.5.7; search hits | read in full |
| 017 | 10 Consistency and atomicity in distributed systems | read in full | read in part: all headings; 10.1.3, 10.1.4, 10.2, 10.3 to 10.3.2, 10.4; search hits | read in full |
| 018 | 11 Delivery semantics in distributed systems | read in full | read in part: all headings; search hits | read in full |
| 019 | 12 Managing versioning and compatibility | read in full | read in full (three Reads: lines 1 to 240, 240 to 489, 490 to 620) | read in full |
| 020 | 13 Keeping up to date with trends vs. cost of maintenance | read in full | read in full (Read, lines 1 to 217) | read in full |

Every body document was read in full by at least one lane. No body document is unread.

The Codex ledger says "read in full" for all 14 body documents, and its commands confirm it: one `Get-Content` per document, each returning the whole file (output length at least the file length; no truncation marker). The stdout sidecar cannot show whether Codex's own context dropped part of a long output, such as the 135,334 characters of document 014. The Claude ledger matches its tool calls.

Both lanes also read the index document (021), `phase0\schema.md`, `phase0\baseline\positions.md`, and the manifest.

## Left out by either lane

Each lane listed what it left out under its own ledger, in `positions-claude.md` (18 lines) and `positions-codex.md` (28 lines). The reconciler's verdicts on the Codex-only rows that are not carried are in `reconcile.md`.
