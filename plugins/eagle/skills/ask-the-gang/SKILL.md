---
name: ask-the-gang
description: "Shows what 16 authors each say about the types, functions, and names of the parts of one pattern, as one table with a column for each distinct answer and each author as a bullet under the answer: Martin Fowler, Robert C. Martin, John Ousterhout, David Farley, Michael Feathers, Jort Rodenburg, Christian Clausen, Tom Long, Matthias Noback, Vlad Riscutia, Chris Birchall, Mark Seemann, Marco Faella, Maurício Aniche, Tomasz Lelek and Jon Skeet, and Sedat Kapanoglu. Use when asked for a quad table, what the gang says, or what any of these authors, such as Uncle Bob, would say about a design, and to compare type and function design or naming inside an established or proposed pattern, such as a Mediator handler with its request, response, and POCOs, or a Blazor page with its code-behind, UI state, and view model. Changes no file and does not choose the design."
---

# Ask the gang

A pattern fixes the parts of a design: a handler, a request, a response. The pattern does not say how large each part is, what each part shows and hides, or what each part is called. Sixteen authors disagree on those points in ways that change the code. This skill puts their positions on one pattern in one table, so that the user can decide with the disagreements in view.

The authors are Martin Fowler, Robert C. Martin, John Ousterhout, David Farley, Michael Feathers, Jort Rodenburg, Christian Clausen, Tom Long, Matthias Noback, Vlad Riscutia, Chris Birchall, Mark Seemann, Marco Faella, Maurício Aniche, Tomasz Lelek and Jon Skeet, and Sedat Kapanoglu. Lelek and Skeet wrote one book together, and they count as one author.

The table is a view for a decision. The skill changes no file, starts no subagent, and does not choose the design. Its script reads the positions and writes nothing.

The pattern is a given. The table does not ask whether to use it. Three related skills ask other questions:

- `find-its-shape` asks what the codebase's own precedents and conventions say. A documented convention outranks every author, as its step 5 says.
- `earn-its-place` asks whether a pattern or a part is worth building.
- `vibe-it-fast` shows what the code would look like.

Run steps 1 to 5 in order.

## 1. Fix the pattern and its parts

1. Name the pattern, and say whether it is established or proposed. Established means that the codebase has an instance. Cite one instance of each part as `path:line`. A proposed part has no instance. Mark it "new", and do not invent a `path:line`.
2. List the parts, at most six. Give each part one line that states its job in the pattern. Mark each part **required** or **optional**. A part is required when the pattern's library or framework cannot run without it, or when a documented convention demands it. In a MediatR slice, the request and the handler are required, and so is the response when the request returns one. In a Blazor page, the page is required. Every other part is optional. When the request names more than six parts, take the six that the user's question is about, and name the parts you left out.
3. Read each part that exists: its type, its public members, and its names. For a proposed part, use the signatures the user gave, or ask `vibe-it-fast` for them as an offer in step 5.
4. Read the repository's documented conventions for the pattern, and note each rule with its `path:line`.

Done when each part has its job, the mark required or optional, and either a `path:line` or the mark "new".

## 2. Pick the rows

Each part has up to three aspects:

- **Type.** What the type holds, what it shows, and what it hides. Whether it is an object with behavior or a data structure. Whether it can change after construction.
- **Functions.** How large each function is, where it is split, what its signature asks of the caller, and how it reports errors.
- **Names.** The type name, the member names, and the affixes the pattern adds, such as `Handler`, `Request`, or `ViewModel`.

Make one row for each aspect that the part has. A type without functions has no Functions row. When the request asks about one part, one aspect, or one author, make only the rows that the request is about. Keep all 16 authors in every row: each one is a bullet in an answer column or a name in the line under the table.

When the request asks only whether to use the pattern, make no rows. Reply with the parts, the objections from step 4, and the offer to `earn-its-place`.

Done when each part in the request's scope has one to three rows, or the reply says why the table has none.

## 3. Find each author's answer with the script

The positions are in [references/index.md](references/index.md) and `references/positions.tsv`. `index.md` lists each author with an id prefix such as F or NOB and a count of positions per aspect, then the notes on the sources, the known splits, and the positions against a pattern. `positions.tsv` holds every position, and each position has an id such as F4 or NOB7. These two files are the only source for an answer.

Read `index.md` first. Do not read `positions.tsv` whole: it is larger than a host lets a model read. Run the script by its path in this skill's folder. `<skill dir>` is the folder that holds this `SKILL.md`. The command works from any working folder:

```
python -I <skill dir>/scripts/find_positions.py --terms word,word,... [--author name]
python -I <skill dir>/scripts/find_positions.py --ids ID,ID,...
```

If `python` is not found or does not start, run the same command with `py -3`, then with `python3`. Use the first one that works for every later call. If none of the three runs the script, search `positions.tsv` with the host's own search tool, as "When no Python runs" below says.

Run one search in each shell command. Do not join two calls with `;`, `&&`, or a pipe: the script keeps its own output under 25,000 bytes, and the host cuts long output or moves it to a file.

- `--terms` prints the positions whose text holds any of the terms, case-insensitive, grouped by author, with "no match" for an author who has none. It searches all three aspects and labels each position with the aspects it is filed under. It shortens each text and leaves out the source.
- `--aspect Type`, `--aspect Functions`, or `--aspect Names` keeps only the positions filed under that aspect. It drops the positions filed under the other aspects, which can still apply to the row. Use it last, only when fewer terms and `--author` do not bring a search under the cap.
- `--author` takes a short name, a full name, or a surname, such as `Long`, `Jon Skeet`, or `Uncle Bob`. When the file holds no positions for a name, the script says so.
- `--ids` prints those positions in full, with their source, whatever their aspect and author. It ignores the other options. It lists by id the ones that did not fit, for another call.
- When a search would print more than the cap, the script prints only the counts per author and per term. Then run it again with fewer or more specific terms, or with `--author` for the authors with the most matches.

For each part in scope, run one search. Take the terms from the part's job, its members, its names, and the request. Use several terms, with synonyms: for a handler's name, `handler,suffix,affix,role,pattern`. Then run `--ids` once for the positions that you mean to cite and whose text the script has not printed in full, such as the ids that `index.md` names in the splits and in the positions against a pattern, and the positions whose words you mean to quote.

**When no Python runs.** Search `positions.tsv` with `rg` if it runs, else with PowerShell `Select-String`, else with `grep`. Use the first tool that works for every later call. Keep the path to the file as the commands give it, so that they work from any working folder.

Each line of the file is one position: the id, the author, the aspects it is filed under, joined by a comma and a space, such as `Type, Names`, the position, and the source, separated by tabs. Each position has one line. In each command, replace `TERMS` with the terms joined by `|`, such as `handler|suffix|affix`, and `IDS` with the ids in capitals joined by `|`, such as `W18|M7`. In each group, the first command prints the lines whose position text holds any of the terms, case-insensitive. The second prints the lines that start with one of the ids and a tab. The third prints only the ids of the lines that the first command matches, all of them, which stays under 25,000 bytes for any terms.

```
rg -i -m 16 '^[A-Z]+[0-9]+\t[^\t]*\t[^\t]*\t[^\t]*(TERMS)' '<skill dir>/references/positions.tsv'
rg -m 16 '^(IDS)\t' '<skill dir>/references/positions.tsv'
rg -i -o -r '$1' '^([A-Z]+[0-9]+)\t[^\t]*\t[^\t]*\t[^\t]*(TERMS)' '<skill dir>/references/positions.tsv'
```

```
[Console]::OutputEncoding = [Text.Encoding]::UTF8; Select-String -LiteralPath '<skill dir>/references/positions.tsv' -Encoding utf8 -Pattern '^[A-Z]+[0-9]+\t[^\t]*\t[^\t]*\t[^\t]*(TERMS)' | Select-Object -First 16 | ForEach-Object Line
[Console]::OutputEncoding = [Text.Encoding]::UTF8; Select-String -LiteralPath '<skill dir>/references/positions.tsv' -Encoding utf8 -CaseSensitive -Pattern '^(IDS)\t' | Select-Object -First 16 | ForEach-Object Line
Select-String -LiteralPath '<skill dir>/references/positions.tsv' -Encoding utf8 -Pattern '^([A-Z]+[0-9]+)\t[^\t]*\t[^\t]*\t[^\t]*(TERMS)' | ForEach-Object { $_.Matches[0].Groups[1].Value }
```

```
grep -i -m 16 -E $'^[A-Z]+[0-9]+\t[^\t]*\t[^\t]*\t[^\t]*(TERMS)' '<skill dir>/references/positions.tsv'
grep -m 16 -E $'^(IDS)\t' '<skill dir>/references/positions.tsv'
grep -i -o -E $'^[A-Z]+[0-9]+\t[^\t]*\t[^\t]*\t[^\t]*(TERMS)' '<skill dir>/references/positions.tsv' | cut -f1
```

- The first and second commands print at most 16 lines, which stays under 25,000 bytes. Do not raise the 16. The encoding statement and the pipes in a `Select-String` command are part of that one command: without the statement, Windows PowerShell can replace quotation marks and accented letters in the output. Run one command in each shell call, as for the script.
- To search one author, replace `[A-Z]+` at the start of the pattern with the author's id prefix from `index.md`, such as `^NOB[0-9]+`.
- The file lists the authors in the order of `index.md`. A search that prints 16 lines may have been cut before the last authors. Run it again with fewer terms, or once for each author whose lines it did not reach, with that author's prefix. When a search of one author still prints 16 lines, run the third command with that author's prefix, and print the ids it lists with the second command, 16 lines at a time.
- An author has "no stated position" on a row only after a search of that author's lines that printed fewer than 16 lines, or the lookup of every id that the third command listed, and none that applies.
- A printed line holds the whole position and its source, so it needs no id lookup. Use the id lookup for the ids that `index.md` names and the search did not print.

The rules for the answers stay the same. Each line that a fallback search printed counts as printed by the script, and an answer cites only those lines. If no search tool runs either, stop. Say that neither the script nor a search could run, and give no answer from memory of the authors' books.

A position can apply to a row of another aspect. The aspect label says where the position is filed, not where it applies. Ousterhout's O25 is filed under Type, and it asks for field names that say what each value is, so it applies to a Names row about field names.

For each row and each author, find the positions that apply to that part and aspect. Then give the author one answer:

- **Keep**, when the part as it stands or as proposed agrees with the position.
- **Change**, with the change in a few words, when it does not.
- **Depends**, with the missing fact, when a position applies and the answer turns on a fact that the request does not give, such as whether a word is the business's own term. Name the missing fact in the bullet. Do not guess the fact to give Keep or Change.
- **No stated position**, when no position that the script printed applies. Do not give an answer from memory of the author's books.

An author has one answer in each row. When the author's positions give different answers, the answer is Change if any of them asks for a change, else Depends, else Keep. Name the other positions in the same bullet, as "also ID" with their answer. When two positions of one author ask for different changes, the answer is the change that the author states for this exact case, and the bullet names the other.

An answer cites only positions that the script printed. Each Keep or Change cites its position ids and the observation that decides it. For an existing part, the observation is a `path:line`. Use the line of the member when you have it, and the line of the type otherwise. For a proposed part, the observation is the signature or the name. The Part cell of the table holds the part's `path:line` or "new". A bullet adds a `path:line` only when it is about a member on another line.

A position that would remove a required part is an objection to the pattern. Step 4 puts it under the table. Do not use it in an answer. A position that would remove an optional part, or merge it into another part, is a Change.

When the request names an author who has no line in `index.md`, such as Kent Beck, add no bullet. Say that the file holds no positions for that author, and point to the gaps in `grounding.md`.

An answer applies an author's general rule to this part. The authors did not write about this codebase, and most of them did not write about this pattern. Say so in one line under the table.

Put words in quotation marks only when they are an author's words and are in quotation marks in the position text that the bullet or line cites. Write a code name, or a term of the business or the team, in backticks, such as `get order` or `GetOrderHandler`. Write a paraphrase, a summary, or a term of your own without quotation marks, even when it is close to the author's words.

Done when every author in every row has Keep, Change, Depends, or "no stated position", every Keep, Change, and Depends cites a position id that the script printed, and every quotation is in quotation marks in the position it cites.

## 4. Mark the splits, the conventions, and the objections

1. **Splits.** Add a last column, Verdict. Write "agree" when two or more authors have a position and all give the same answer. Write "one voice" when only one author has a position. Write "split", and who stands against whom, when the answers differ. Two Change answers that ask for different code are different answers. A Depends answer joins neither side. `index.md` lists the known splits, S1 to S4. Cite the split id when one applies. An author whom the split does not name can still stand on one side of it.
2. **Conventions.** Compare each Change with the conventions from step 1 and with the precedent that `find-its-shape` would cite. When a Change goes against a documented convention, mark the bullet "against convention" with the convention's `path:line`. The convention wins unless the owner decides otherwise.
3. **Objections to the pattern.** List each objection that step 3 kept out of the answers in one line under the table, as "Against the pattern", with its position id and the fact that triggers it. Offer it to `earn-its-place`. Do not start that skill.

Done when each row has a verdict, each Change is compared with the conventions, and each objection to the pattern is under the table.

## 5. Hand it back

Reply with these parts, in this order:

1. The pattern, its state (established or proposed), and its parts with their sources.
2. The table. Each row is a part and an aspect. Its columns are Part, Aspect, Keep, Change 1, Change 2, and so on up to the most distinct changes that any row has, Depends, and Verdict. Two Change answers are distinct when they ask for different code. Each Change cell starts with its change in bold. Inside an answer column, write one bullet for each author who gives that answer: the author, the position id, and a few words of the suggestion, or, in the Depends column, the missing fact, as `• Noback, NOB24: drop the Exception suffix`. Each author has one bullet in a row. Put `<br>` between bullets, since a Markdown cell cannot hold a line break. Write a dash in a cell that no author fills. Keep each bullet to about 15 words.

   Every one of the 16 authors appears once in every row: as one bullet in exactly one answer column, or by name in that row's "no stated position" line under the table. This holds when the request names one author or one part: the other authors still appear. An author whose only position on the row is an objection to the pattern goes in the "no stated position" line, and the objection goes under the table. A name in the Verdict cell or under "Against the pattern" does not count as an appearance. No author has two bullets in a row, sits in two answer columns, or is both a bullet and in the "no stated position" line. Before you reply, count each row: its bullets and the names in its line make 16.
3. Under the table, one line for each row that names the authors with no stated position on it. Then the line that says the answers apply general rules, then the objections to the pattern, then the parts and aspects that the table leaves out.
4. The decisions, in one numbered table, as `haytham-mode` asks. Make one row for each split, for each Change outside a split that is not against a convention, and for each Depends answer. Depends answers that turn on the same missing fact share one row. Each row has the finding, its evidence, lettered options (a, b, c) with the cost of each, and your pick. A convention can add an option that no author names. Take the pick from the repository first: a documented convention, then the closest precedent. When the repository says nothing, pick the option that most of the authors with a position support, and say that the pick is a count. Count the authors for each option on its own. Do not add two different Changes together. Count each author once, by the answer in the author's bullet, and only when that answer rests on a position in the author's own words. A position that the positions file marks as another writer's account does not count. On a tie, pick what exists or what the user proposed, and say that it is a tie. A row for a missing fact also has a pick: keep what exists or what the user proposed until the fact is known, and say which answer to the fact would change the pick. Never leave a row without a pick. When no row is needed, write "No decisions". This skill applies no pick. In the work that follows, `pace-it-safe` step 1 says which picks are applied and reported without a second table.
5. One line that offers the next step and does not take it: a sketch with `vibe-it-fast`, the precedents with `find-its-shape`, or the pattern question with `earn-its-place`.

Done when the table, the lines under it, the decisions, and the offer are in the reply, each row accounts for all 16 authors once, and nothing on disk has changed.

## Output

One reply: the pattern and its parts, the table, the notes under it, the numbered decisions, and the offer.

## Grounding

[references/grounding.md](references/grounding.md) maps each rule and each source to its origin. Read it before you change a rule or add a position. Positions are added in the source folder `sources/ask-the-gang/` at the root of the repository, not in this folder, as `grounding.md` says. `evals/cases.md` holds the cases that a blind dry run must pass after an edit.
