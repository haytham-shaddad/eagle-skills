# code-like-a-pro-csharp: ledger

The two lanes' ledgers, merged. A body document counts as read in full when either lane read it in full. The Claude ledger is in `positions-claude.md` and the Codex ledger in `positions-codex.md`; each also lists the passages it left out, with a reason.

Both ledgers were checked against what each lane ran. Codex opened every body document whole with `Get-Content -Raw` (`receipt-codex.json.stdout`, commands 4 to 30). Claude opened 15 body documents with the Read tool and printed the six part openers and the title page with `cat`; it read 009, 029, 030, and 031 only in part, as its ledger says (subagent transcript `agent-a691075a3a605f824.jsonl`). The only line over 2,000 characters, a code listing in 012, reached Claude whole.

| Document | Title | Claude | Codex | Merged |
|---|---|---|---|---|
| 003.txt | Code like a Pro in C# | read in full | read in full | read in full |
| 007.txt | Part 1 Using C# and .NET | read in full | read in full | read in full |
| 008.txt | 1 Introducing C# and .NET | read in full | read in full | read in full |
| 009.txt | 2 .NET and how it compiles | read in part: headings, section 2.3.1 with its access-modifier sidebar, and the search hits | read in full | read in full |
| 010.txt | Part 2 The existing codebase | read in full | read in full | read in full |
| 011.txt | 3 How bad is this code? | read in full | read in full | read in full |
| 012.txt | 4 Manage your unmanaged resources! | read in full | read in full | read in full |
| 013.txt | Part 3 The database access layer | read in full | read in full | read in full |
| 014.txt | 5 Setting up a project and database with Entity Framework Core | read in full | read in full | read in full |
| 015.txt | Part 4 The repository layer | read in full | read in full | read in full |
| 016.txt | 6 Test-driven development and dependency injection | read in full | read in full | read in full |
| 017.txt | 7 Comparing objects | read in full | read in full | read in full |
| 018.txt | 8 Stubbing, generics, and coupling | read in full | read in full | read in full |
| 019.txt | 9 Extension methods, streams, and abstract classes | read in full | read in full | read in full |
| 020.txt | Part 5 The service layer | read in full | read in full | read in full |
| 021.txt | 10 Reflection and mocks | read in full | read in full | read in full |
| 022.txt | 11 Runtime type checking revisited and error handling | read in full | read in full | read in full |
| 023.txt | 12 Using IAsyncEnumerable<T> and yield return | read in full | read in full | read in full |
| 024.txt | Part 6 The controller layer | read in full | read in full | read in full |
| 025.txt | 13 Middleware, HTTP routing, and HTTP responses | read in full | read in full | read in full |
| 026.txt | 14 JSON serialization/ deserialization and custom model binding | read in full | read in full | read in full |
| 027.txt | appendix A Exercise answers | read in full | read in full | read in full |
| 028.txt | appendix B Clean code checklist | read in full | read in full | read in full |
| 029.txt | appendix C Installation guides | read in part: headings and search hits (none on the topics) | read in full | read in full |
| 030.txt | appendix D OpenAPI FlyTomorrow | read in part: headings and search hits (none on the topics) | read in full | read in full |
| 031.txt | appendix E Reading list | read in part: headings and search hits (no position found) | read in full | read in full |

Every body document was read in full by at least one lane. No body document is unread.
