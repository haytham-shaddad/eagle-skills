# Find positions

Both advice skills read the same evidence. Resolve `<skill dir>` to the absolute path of the **ask-the-gang** directory, one level above this reference, even when the caller is `ask-the-wise`. Reading the files and running the search does not invoke the comparison.

Read [the index](index.md) first for author names, prefixes, source notes, known splits, and objections to a pattern. Search [positions.tsv](positions.tsv) only for the question at hand. These two files are the only sources for author advice. Never load the whole TSV into context.

```
python -I "<skill dir>/scripts/find_positions.py" --terms word,word,... [--author name]
python -I "<skill dir>/scripts/find_positions.py" --ids ID,ID,...
```

If `python` is not found or does not start, run the same command with `py -3`, then with `python3`. Use the first one that works for every later call. If none of the three runs the script, search `positions.tsv` with the host's own search tool, as "When no Python runs" below says.

Run one search per shell command. The script limits each result to 25,000 bytes. Joining calls can cause the host to truncate results.

- `--terms` prints the positions whose text holds any of the terms, case-insensitive, grouped by author, with "no match" for an author who has none. It searches all three aspects and labels each position with the aspects it is filed under. It shortens each text and leaves out the source.
- `--aspect Type`, `--aspect Functions`, or `--aspect Names` keeps only the positions filed under that aspect. It drops the positions filed under the other aspects, which can still apply to the row. Use it last, only when fewer terms and `--author` do not bring a search under the cap.
- `--author` takes a short name, a full name, or a surname, such as `Long`, `Jon Skeet`, or `Uncle Bob`. When the file holds no positions for a name, the script says so.
- `--ids` prints those positions in full, with their source, whatever their aspect and author. It ignores the other options. It lists by id the ones that did not fit, for another call.
- Over the cap, the script prints only counts. Split the terms across searches. Before marking an author with hits silent, check any omitted terms for that author with `--author`. Counts alone cannot rule out a position.

For each part, search its job, members and names. Use singular terms to match both numbers (`parameter` also finds `parameters`). Include the general mechanism behind a specific name (`database` for SQL Server). Then run `--ids` once for the positions that you mean to cite and whose text the script has not printed in full, such as the ids that `index.md` names in the splits and in the positions against a pattern, and the positions whose words you mean to quote.

## When no Python runs

Search `positions.tsv` with `rg` if it runs, else with PowerShell `Select-String`, else with `grep`. Use the first tool that works for every later call. Keep the path to the file as the commands give it, so that they work from any working folder.

Each line after the header holds one position. Tabs separate its ID, author, aspects, text, and source. A comma and a space separate multiple aspects, as in `Type, Names`. In each command, replace `TERMS` with the terms joined by `|`, such as `handler|suffix|affix`, and `IDS` with the ids in capitals joined by `|`, such as `W18|M7`. In each group, the first command prints the lines whose position text holds any of the terms, case-insensitive. The second prints the lines that start with one of the ids and a tab. The third prints only the ids of the lines that the first command matches, all of them, which stays under 25,000 bytes for any terms.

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

- The first and second commands print at most 16 lines, which stays under 25,000 bytes. Do not raise the 16. The encoding statement and the pipes in a `Select-String` command are part of that one command. They preserve quotation marks and accented letters in Windows PowerShell. Run one command in each shell call, as for the script.
- To search one author, replace `[A-Z]+` at the start of the pattern with the author's id prefix from `index.md`, such as `^NOB[0-9]+`.
- The file lists the authors in the order of `index.md`. A search that prints 16 lines may have been cut before the last authors. Run it again with fewer terms, or once for each author whose lines it did not reach, with that author's prefix. When a search of one author still prints 16 lines, run the third command with that author's prefix, and print the ids it lists with the second command, 16 lines at a time.
- An author has "no stated position" on a row only after a search of that author's lines that printed fewer than 16 lines, or the lookup of every id that the third command listed, and none that applies.
- A printed line holds the whole position and its source, so it needs no id lookup. Use the id lookup for the ids that `index.md` names and the search did not print.

Each line a fallback search prints counts as printed by the script. Cite only those lines. If no search tool runs either, stop. Say that neither the script nor a search could run, and give no answer from memory of the authors' books.

## Check the evidence

A position can apply to a row of another aspect. The aspect label says where the position is filed. Ousterhout's O25 is filed under Type, and it asks for field names that say what each value is, so it applies to a Names row about field names.
