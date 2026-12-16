# seriously-good-software: ledger

The two lanes' ledgers merged. A body document counts as read in full when either lane read it in full. The Claude ledger is in `positions-claude.md` and the Codex ledger in `positions-codex.md`. The manifest lists 27 body documents.

| Document | Title | Claude | Codex | Merged |
|---|---|---|---|---|
| 006.txt | Foreword | read in full | read in full | read in full |
| 007.txt | Preface | read in full | read in full | read in full |
| 008.txt | Acknowledgments | read in full | read in full | read in full |
| 009.txt | About This Book | read in full | read in full | read in full |
| 010.txt | About the Author | read in full | read in full | read in full |
| 012.txt | Part 1. Preliminaries | read in full | read in full | read in full |
| 013.txt | Chapter 1. Software qualities and a problem to solve | read in full | read in full | read in full |
| 014.txt | Chapter 2. Reference implementation | read in part: opening, 2.1, 2.4, Summary, answers, and search hits in 2.2 and 2.3 | read in full | read in full |
| 015.txt | Part 2. Software Qualities | read in full | read in full | read in full |
| 016.txt | Chapter 3. Need for speed: Time efficiency | read in part: headings, 3.1 opening, 3.2.2 hits, exercise 3 and its answer, search hits | read in full | read in full |
| 017.txt | Chapter 4. Precious memory: Space efficiency | read in part: headings, 4.1, 4.3, 4.5 hits, Summary, answer hits | read in full | read in full |
| 018.txt | Chapter 5. Self-conscious code: Reliability through monitoring | read in full | read in full | read in full |
| 019.txt | Chapter 6. Lie to me: Reliability through testing | read in part: headings, opening, 6.1.2, 6.3, 6.4 opening, 6.4.1, Summary, quiz answers, other sections by search hits | read in full | read in full |
| 020.txt | Chapter 7. Coding aloud: Readability | read in full | read in full | read in full |
| 021.txt | Chapter 8. Many cooks in the kitchen: Thread safety | read in full | read in full | read in full |
| 022.txt | Chapter 9. Please recycle: Reusability | read in full | read in full | read in full |
| 023.txt | Appendix A. Code golf: Succinctness | read in full | read in full | read in full |
| 024.txt | A.1. The shortest I came up with [Golfing] | read in full | read in full | read in full |
| 025.txt | Further reading | read in full | read in full | read in full |
| 026.txt | Appendix B. The ultimate water container class | read in full | read in full | read in full |
| 027.txt | B.1. Readability enhancements | read in full | read in full | read in full |
| 028.txt | B.2. Reliability enhancements | read in full | read in full | read in full |
| 029.txt | The programmer's journey | read in full | read in full | read in full |
| 030.txt | A list of the main classes from each chapter | read in part: search hits | read in full | read in full |
| 032.txt | List of Figures | not read: captions only | read in full | read in full |
| 033.txt | List of Tables | not read: captions only | read in full | read in full |
| 034.txt | List of Listings | not read: captions only | read in full | read in full |

Every body document counts as read in full under the merge rule, so no body document is unread by both lanes.

## Check of the Codex ledger against its commands

The Codex ledger says "read in full" for all 27 body documents. Its 24 shell commands in `receipt-codex.json.stdout` support that claim:

- One `Get-Content` call printed 006 to 010, 012, 015, 023 to 030, and 032 to 034. A second printed 025 to 027 again.
- `Get-Content` printed 013 and 014 whole.
- Chapters 3 to 9 (016 to 022) were printed in line ranges with `Select-Object -Skip -First`. For each chapter the ranges reach past the file's last line: 016 to line 380 of 369, 017 to 442 of 435, 018 to 420 of 413, 019 to 501 of 490, 020 to 347 of 339, 021 to 318 of 311, and 022 to 395 of 390.

The receipt stores each command's full output (up to 54,377 characters for one command). It does not show whether the Codex harness cut any output before the model read it. That part is not verified.

## Check of the Claude ledger against its tool calls

The subagent transcript (`agent-ab9bb777ff7c36656.jsonl`) agrees with the Claude ledger. Chapter 7 was printed whole with `cat`, and chapter 9 with `sed` ranges that reach its end. Chapter 8 was printed with `sed` ranges up to line 310 of 311. Chapter 5 was opened with `Read`. Large outputs were saved to files and read back, so whether every long line reached the lane whole is not verified. Chapters 2, 3, 4, and 6 were read in line ranges and by `grep` hits, as the ledger says.
