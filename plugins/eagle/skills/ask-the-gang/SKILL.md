---
name: ask-the-gang
description: "Shows what Martin Fowler, Robert C. Martin, John Ousterhout, David Farley, and Michael Feathers each say about the types, functions, and names of the parts of one pattern, as one table with a column for each author. Use when asked for a quad table, what the gang says, or what Fowler, Uncle Bob, Ousterhout, Farley, and Feathers would say about a design, and to compare type and function design or naming inside an established or proposed pattern, such as a Mediator handler with its request, response, and POCOs, or a Blazor page with its code-behind, UI state, and view model. Changes no file and does not choose the design."
---

# Ask the gang

A pattern fixes the parts of a design: a handler, a request, a response. The pattern does not say how large each part is, what each part shows and hides, or what each part is called. Five authors disagree on those points in ways that change the code. This skill puts their positions on one pattern in one table, so that the user can decide with the disagreements in view.

The table is a view for a decision. The skill changes no file, starts no subagent, and does not choose the design.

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

Make one row for each aspect that the part has. A type without functions has no Functions row. When the request asks about one part, one aspect, or one author, make only the rows that the request is about. Keep all five author columns in every table.

When the request asks only whether to use the pattern, make no rows. Reply with the parts, the objections from step 4, and the offer to `earn-its-place`.

Done when each part in the request's scope has one to three rows, or the reply says why the table has none.

## 3. Fill the cells from the positions file

[references/positions.md](references/positions.md) holds each author's positions, each with an id such as F4 or O1. It is the only source for a cell.

For each row and each author, find the positions that apply to that part and aspect. Then write one cell:

- **Keep**, when the part as it stands or as proposed agrees with the position.
- **Change**, with the change in a few words, when it does not.
- **Depends**, with the missing fact, when a position applies and the answer turns on a fact you do not have, such as whether a name is a domain term.
- **No stated position**, when no position in the file applies. Do not fill the cell from memory of the author's books.

Each Keep or Change cell cites its position ids and the observation that decides it. For an existing part, the observation is a `path:line`. Use the line of the member when you have it, and the line of the type otherwise. For a proposed part, the observation is the signature or the name.

A position that would remove a required part is an objection to the pattern. Step 4 puts it under the table. Do not use it in a cell. A position that would remove an optional part, or merge it into another part, is a Change cell.

When the request names an author who has no section in the positions file, such as Kent Beck, add no column. Say that the file holds no positions for that author, and point to the gaps in `grounding.md`.

A cell applies an author's general rule to this part. The authors did not write about this codebase, and most of them did not write about this pattern. Say so in one line under the table. Quote an author only with words that the positions file quotes.

Keep each cell to about 25 words.

Done when every cell has Keep, Change, Depends, or "no stated position", and every Keep, Change, and Depends cites a position id.

## 4. Mark the splits, the conventions, and the objections

1. **Splits.** Add a last column, Verdict. Write "agree" when two or more authors have a position and all give the same answer. Write "one voice" when only one author has a position. Write "split", and who stands against whom, when the answers differ. A Depends cell joins neither side. The positions file lists the known splits, S1 to S4. Cite the split id when one applies. An author whom the split does not name can still stand on one side of it.
2. **Conventions.** Compare each Change cell with the conventions from step 1 and with the precedent that `find-its-shape` would cite. When a Change goes against a documented convention, mark the cell "against convention" with the convention's `path:line`. The convention wins unless the owner decides otherwise.
3. **Objections to the pattern.** List each objection that step 3 kept out of the cells in one line under the table, as "Against the pattern", with its position id and the fact that triggers it. Offer it to `earn-its-place`. Do not start that skill.

Done when each row has a verdict, each Change cell is compared with the conventions, and each objection to the pattern is under the table.

## 5. Hand it back

Reply with these parts, in this order:

1. The pattern, its state (established or proposed), and its parts with their sources.
2. The table. Its columns are Part, Aspect, Fowler, Martin, Ousterhout, Farley, Feathers, and Verdict.
3. The line that says the cells apply general rules, then the objections to the pattern, then the parts and aspects that the table leaves out.
4. The decisions, in one numbered table, as `haytham-mode` asks. Make one row for each split, for each Change outside a split that is not against a convention, and for each Depends cell. Depends cells that turn on the same missing fact share one row. Each row has the finding, its evidence, lettered options (a, b, c) with the cost of each, and your pick. A convention can add an option that no author names. Take the pick from the repository first: a documented convention, then the closest precedent. When the repository says nothing, pick the option that most of the authors with a position support, and say that the pick is a count. Count an author only when the cell rests on a position in the author's own words. A position that the positions file marks as another writer's account does not count. On a tie, pick what exists or what the user proposed, and say that it is a tie. When no row is needed, write "No decisions". This skill applies no pick. In the work that follows, `pace-it-safe` step 1 says which picks are applied and reported without a second table.
5. One line that offers the next step and does not take it: a sketch with `vibe-it-fast`, the precedents with `find-its-shape`, or the pattern question with `earn-its-place`.

Done when the table, the three lines under it, the decisions, and the offer are in the reply, and nothing on disk has changed.

## Output

One reply: the pattern and its parts, the table, the notes under it, the numbered decisions, and the offer.

## Grounding

[references/grounding.md](references/grounding.md) maps each rule and each position to its source. Read it before you change a rule or add a position. `evals/cases.md` holds the cases that a blind dry run must pass after an edit.
