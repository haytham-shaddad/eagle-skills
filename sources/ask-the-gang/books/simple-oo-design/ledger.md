# simple-oo-design: ledger

The two lanes' ledgers merged. A body document counts as read in full when either lane read it in full. The Claude ledger is in `positions-claude.md` and the Codex ledger in `positions-codex.md`. The manifest lists 9 body documents.

| Document | Title | Claude | Codex | Merged |
|---|---|---|---|---|
| 002.txt | Simple Object-Oriented Design (title page) | read in full | read in full | read in full |
| 007.txt | 1 It's all about managing complexity | read in full | read in full | read in full |
| 008.txt | 2 Making code small | read in full | read in full | read in full |
| 009.txt | 3 Keeping objects consistent | read in full | read in full | read in full |
| 010.txt | 4 Managing dependencies | read in full | read in full | read in full |
| 011.txt | 5 Designing good abstractions | read in full | read in full | read in full |
| 012.txt | 6 Handling external dependencies and infrastructure | read in full | read in full | read in full |
| 013.txt | 7 Achieving modularization | read in full | read in full | read in full |
| 014.txt | 8 Being pragmatic | read in full | read in full | read in full |

Every body document was read in full by both lanes. No body document is left unread.

## How the ledgers were checked

- **Claude.** The subagent transcript (`agent-a79720089d43a96c4.jsonl`) has one `Read` call without offset or limit for each of the nine documents, and for the index document `015.txt`. Each file is under the tool's default read size.
- **Codex.** `receipt-codex.json.stdout` has a `Get-Content` command that prints each whole document: `002.txt`, `007.txt`, and `014.txt` in command 4, `008.txt` in command 5, `009.txt` in command 6, `010.txt` in command 8, `011.txt` in command 9, `012.txt` in command 10, and `013.txt` in command 12. The index document `015.txt` is in command 3. The stdout records the full command output; it does not record how much of that output the Codex harness passed to the model.

## Left out by either lane

The lanes' "Left out" lines are kept in their own files. Where a Codex row that Claude left out was carried or rejected, `reconcile.md` gives the reason.
