# five-lines: ledger

The two lanes' ledgers merged. A body document counts as read in full when either lane read it in full. The Claude ledger is in `positions-claude.md` and the Codex ledger in `positions-codex.md`.

| Document | Title | Claude | Codex | Merged |
|---|---|---|---|---|
| 003.txt | Five Lines of Code (title page) | read in full | read in full | read in full |
| 009.txt | 1 Refactoring refactoring | read in full | read in full | read in full |
| 010.txt | 2 Looking under the hood of refactoring | read in full | read in full | read in full |
| 011.txt | Part 1. Learn by refactoring a computer game | read in full | read in full | read in full |
| 012.txt | 3 Shatter long functions | read in full | read in full | read in full |
| 013.txt | 4 Make type codes work | read in full | read in full | read in full |
| 014.txt | 5 Fuse similar code together | read in full | read in full | read in full |
| 015.txt | 6 Defend the data | read in full | read in full | read in full |
| 016.txt | Part 2. Taking what you have learned into the real world | read in full | read in full | read in full |
| 017.txt | 7 Collaborate with the compiler | read in full | read in full | read in full |
| 018.txt | 8 Stay away from comments | read in full | read in full | read in full |
| 019.txt | 9 Love deleting code | read in full | read in full | read in full |
| 020.txt | 10 Never be afraid to add code | read in full | read in full | read in full |
| 021.txt | 11 Follow the structure in the code | read in full | read in full | read in full |
| 022.txt | 12 Avoid optimizations and generality | read in full | read in full | read in full |
| 023.txt | 13 Make bad code look bad | read in full | read in full | read in full |
| 024.txt | 14 Wrapping up | read in full | read in full | read in full |
| 025.txt | Appendix A. Installing the tools for part 1 | read in part: headings only | read in full | read in full |

Every body document was read in full by at least one lane.

## How the claims were checked

- **Codex.** Its command log (`receipt-codex.json.stdout`) shows `Get-Content` on 003, 009, 010, 011, 016, and 025, and on 012 to 015, 017, 018, and 020 to 024 in consecutive slices. It read 019 in two `rg` passes, one printing the lines that match its topic terms and one printing the lines that do not, which together cover the file.
- **Claude.** Its transcript shows `Read` without offset or limit on 009, 010, 012 to 015, 017, 018, and 021 to 024, and on 019. It read 020 (157 lines) in pieces that together cover every line: `Read` of lines 1 to 36 and 72 to 151, and `sed` of lines 37 to 68, 69 to 72, and 148 to 157. It first wrote 019 and 020 as "read in part" and changed both to "read in full" after these reads.

## Left out by each lane

Each lane's "Left out" lines are kept in its own file. Where the other lane coded the same passage and the reconciler confirmed it, the position is in `positions.md` and the reason is in `reconcile.md`: 6.3 (setTile, CLA52), 4.1.3 (is methods, CLA23), 12.3.5 (caching, CLA77), and the single-responsibility statement in 6.2.1 (CLA49). The reconciler agreed with Claude on the rest of the passages that only Codex coded, such as chapter 13's methods for making bad code stand out, null and bounds checks, and 11.5.5.
