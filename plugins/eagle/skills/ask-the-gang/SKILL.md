---
name: ask-the-gang
description: "On explicit invocation only, compare all 16 authors in a full quad table for a pattern's types, functions, and names. Read only."
disable-model-invocation: true
---

# Ask the gang

Run only when the user explicitly invokes `ask-the-gang`. Ordinary author questions, planning, and review use [ask-the-wise](../ask-the-wise/SKILL.md). Never start both for the same question.

A pattern fixes the parts of a design: a handler, a request, a response. The pattern does not say how large each part is, what each part shows and hides, or what each part is called. Sixteen authors disagree on those points in ways that change the code. This skill puts their positions on one pattern in one table, so that the user can decide with the disagreements in view.

The authors are Martin Fowler, Robert C. Martin, John Ousterhout, David Farley, Michael Feathers, Jort Rodenburg, Christian Clausen, Tom Long, Matthias Noback, Vlad Riscutia, Chris Birchall, Mark Seemann, Marco Faella, Maurício Aniche, Tomasz Lelek and Jon Skeet, and Sedat Kapanoglu. Lelek and Skeet wrote one book together, and they count as one author.

The table is a view for a decision. The skill changes no file, starts no subagent, and does not choose the design. Its script reads the positions and writes nothing.

The pattern is a given. The table does not ask whether to use it. Three related skills ask other questions:

- `find-its-shape` asks what the codebase's own precedents and conventions say. A documented convention outranks every author.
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

Follow [Find positions](references/find-positions.md) for the [index](references/index.md), search script, output limits, and fallback when Python is unavailable. Search across aspects for every part. Only positions the search prints may support an answer.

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
2. **Conventions.** Compare each Change with the conventions from step 1 and with the match from `principle-follow-precedent`. When a Change goes against a documented convention, mark the bullet "against convention" with the convention's `path:line`. The convention wins unless the owner decides otherwise.
3. **Objections to the pattern.** List each objection that step 3 kept out of the answers in one line under the table, as "Against the pattern", with its position id and the fact that triggers it. Offer it to `earn-its-place`. Do not start that skill.

Done when each row has a verdict, each Change is compared with the conventions, and each objection to the pattern is under the table.

## 5. Hand it back

Reply with these parts, in this order:

1. The pattern, its state (established or proposed), and its parts with their sources.
2. The table. Each row is a part and an aspect. Its columns are Part, Aspect, Keep, Change 1, Change 2, and so on up to the most distinct changes that any row has, Depends, and Verdict. Give different edits separate columns, even when they serve the same goal. A column must describe one concrete edit to the part and its callers. Each Change cell starts with its change in bold. Inside an answer column, write one bullet for each author who gives that answer: the author, the position id, and a few words of the suggestion, or, in the Depends column, the missing fact, as `• Noback, NOB24: drop the Exception suffix`. Each author has one bullet in a row. Put `<br>` between bullets, since a Markdown cell cannot hold a line break. Write a dash in a cell that no author fills. Keep each bullet to about 15 words.

   Every one of the 16 authors appears once in every row: as one bullet in exactly one answer column, or by name in that row's "no stated position" line under the table. This holds when the request names one author or one part: the other authors still appear. An author whose only position on the row is an objection to the pattern goes in the "no stated position" line, and the objection goes under the table. A name in the Verdict cell or under "Against the pattern" does not count as an appearance. No author has two bullets in a row, sits in two answer columns, or is both a bullet and in the "no stated position" line. Before you reply, count each row: its bullets and the names in its line make 16.
3. Under the table, one line for each row that names the authors with no stated position on it. Then the line that says the answers apply general rules, then the objections to the pattern, then the parts and aspects that the table leaves out.
4. Use the table format from `principle-decision-ownership`. Make one row for each split, for each Change outside a split that is not against a convention, and for each Depends answer. Depends answers that turn on the same missing fact share one row. A convention can add an option that no author names. Use `principle-follow-precedent` for repository choices. When the repository says nothing, pick the option that most of the authors with a position support, and say that the pick is a count. Count each column separately within its row. Count each author once in their bullet’s column, only if the position comes from the author’s own words. Never pool alternatives, even if the winner stays the same. A position that the positions file marks as another writer's account does not count. On a tie, pick what exists or what the user proposed, and say that it is a tie. A row for a missing fact also has a pick: keep what exists or what the user proposed until the fact is known, and say which answer to the fact would change the pick. Never leave a row without a pick. When no row is needed, write "No decisions". This skill applies no pick. For later work, apply `principle-decision-ownership`.
5. One line that offers the next step and does not take it: a sketch with `vibe-it-fast`, the precedents with `find-its-shape`, or the pattern question with `earn-its-place`.

Done when the table, the lines under it, the decisions, and the offer are in the reply, each row accounts for all 16 authors once, and nothing on disk has changed.

## Output

One reply: the pattern and its parts, the table, the notes under it, the numbered decisions, and the offer.

## Grounding

[references/grounding.md](references/grounding.md) maps each rule and each source to its origin. Read it before you change a rule or add a position. Positions are added in the source folder `sources/ask-the-gang/` at the root of the repository, not in this folder, as `grounding.md` says. `evals/cases.md` holds the cases that a blind dry run must pass after an edit.
