# Grounding

Where each rule of `draw-it-clear` comes from. Read this before you change a rule.

Researched 2026-11-20. **[checked]** means the source was read and the claim is in it. **[unverified]** means it was recalled, not read. **[own]** means the owner's request or this skill's own rule. Owner quotes come from a review of the owner's messages in Claude Code, Codex, and Amp from 2026-09-01 to 2026-11-20. The counts in that review are keyword matches.

| Skill section | Rule | Source |
|---|---|---|
| Intro | Each view comes with a table or list that states the same facts. | Owner's format request, typed 17 times in September 2026: "Use lists, tables, C4 Mermaid diagrams, and checklists…" [checked] |
| 1. Question | Order views from the whole to the parts. | Owner, 2026-10-18: "I find it useful to see the big picture and the possible decision trees first, even if I have to decide, review, and approve work in smaller chunks." [checked] |
| 2. Feature map, C4, slices | These are the views the owner asks for by name. | Owner, six times from 2026-11-16 to 2026-11-19: "Write a feature, architecture and C4, vertical slices, and code review guide for all work in branch." [checked] |
| 2. C4 levels | Context, container, and component are separate levels; one level per diagram. | C4 model, Simon Brown [unverified, recalled] |
| 2. Decision tree | Choices go in a numbered table with lettered options. | haytham-mode [checked] |
| 2. Naming matrix | A matrix of names by responsibility and layer. | Owner, 2026-10-24: "Show me the complete naming matrix now, including providers, factories, results, and mappers." [checked] |
| 2. Code shape | Call sites and signatures are left to `vibe-it-fast`. | Owner choice, 2026-11-20 [own] |
| 3. Nine boxes | A limit on boxes per diagram, with an overview and details above it. | [own]. No source was checked for the number. |
| 3. State not by color alone | Mark state in the label or shape. | [own] |
| 3. Sources | Each behavior claim cites `path:line`. | The 2026-11-19 analytics guide kept a citation key and a citation check script [checked] |
| 3. Boxes of another part | A called box of another part appears in a subgraph named for its part: one box by name, several as one box for the part. | Third blind dry run, 2026-11-20, reported the gap; owner asked for the fix [own]. The run did this unprompted with "Other container" frames. The fourth run showed that naming every such box pushed one detail past nine boxes and split it in two, so several boxes now collapse into one. |
| 3. Unstated step in a sequence diagram | Solid arrow, label ends with "(not stated)". | Third blind dry run, 2026-11-20, reported the gap; owner asked for the fix [own]. In Mermaid sequence diagrams a dashed arrow is the usual form for a return [own, not checked against the Mermaid docs] |
| 6. Guide as a page, diagrams rendered in the reply | The guide is an interactive page with `guide.md` beside it; the reply renders the architecture diagrams. | Owner picked option a of decision 1 on 2026-11-21 [checked]. Before that date the guide was one Markdown file, a rule that came from the third blind dry run of 2026-11-20. |
| 4. C4 as flowchart | Write C4 diagrams as Mermaid flowcharts, not with Mermaid's C4 diagram types. | Mermaid docs label C4 "an experimental diagram for now" (https://mermaid.js.org/syntax/c4.html); a Cursor forum report says its built-in renderer fails on `C4Container`; Bitwarden's July 2026 decision record adopts Mermaid and keeps C4 as vocabulary only. All three read through search summaries on 2026-11-20, not in full. Second dry run: the C4 types gave no way to draw a dashed link [checked] |
| 4. Claude Code desktop | The chat does not render Mermaid; draw with the inline visual tool and keep the Mermaid source. | Owner, 2026-10-27: "why didn't you, Claude Desktop, render it? It worked in VS Code" [checked]. Claude memory `diagrams-as-inline-widgets` [checked] |
| 4. Other hosts | Use the host's own tool, or write a file. | [own]. How Codex and Amp render diagrams was not checked. |
| 4. When a page is built | A branch guide, a view over nine boxes, or a request for an interactive view gets a page; other views stay static. | Owner, 2026-11-21: "The /draw-it-clear skill isn't very rich. I want an interactive format." He picked option a of decision 1 the same day [checked]. This replaces the rule of 2026-11-20 that a page is built only on request. |
| 5. One data file, one build command | The agent writes data; `assets/build.mjs` writes the Mermaid source, the tables, the page, and the Markdown. | Owner picked option a of decision 2 on 2026-11-21 [checked]. One model with many generated views is how Structurizr and LikeC4 work [unverified, recalled]. A hand-written demo page for one view cost about as many tokens as its data would for a whole guide [own, not measured]. |
| 5. `guide.md` beside the page | The same facts as Markdown with Mermaid blocks. | The intro rule that each view has its facts in text; a host that cannot open the page still needs them [own]. |
| 5. The build refuses bad data | More than nine boxes, a link to a missing part, a duplicate number. | [own]. A check that fails replaces a rule that an agent can skip. |
| 5. Reader actions | Open a part, step through a request, move through states, filter, answer by number. | "Overview first, zoom and filter, then details-on-demand", Ben Shneiderman, 1996 [unverified, recalled]. Drill-down between C4 levels: Structurizr [unverified, recalled]. Answer by number: haytham-mode [checked]. |
| 5. Pinned Mermaid from jsDelivr | `mermaid@11.4.1` from `cdn.jsdelivr.net`, each diagram rendered alone. | Claude memory `artifact-mermaid-self-render`, 2026-10-27: one failing diagram blanked the whole page [checked]. On 2026-11-21 the jsDelivr address returned 200 and the cdnjs address for 11.4.1 returned 404 [checked]. |
| 2 and 3. State view | States in the reader's words, events as the reader sees them, the condition in brackets, about 20 arrows. | Owner, 2026-11-21: "can we add state machines to it like Pstack's?" He picked option b of decision 3: a state view only [checked]. The reading rules are from pstack's `statechart` skill, version 1.21.0, section "Pick the chart" [checked]. |
| 3. `(1)` in a Mermaid label | A label that begins with `1. ` is not drawn. | Render test on 2026-11-21 with Mermaid 11.4.1: the node showed "Unsupported markdown: list" [checked]. |
| 6. Sections | The seven sections and their order. | Section headings of the guides the owner accepted on 2026-11-17 and 2026-11-19 (`lane-chat.md`, `lane-guidance.md`) [checked] |
| 6. Scope | In a stack, the named pull request is the whole scope. | haytham-mode [checked] |
| 6. File placement check | Every changed file is in one slice or in the skip list. | [own] |
| 2. Least detailed level | "Lowest level" could be read two ways. | First blind dry run, 2026-11-20; owner picked the fix [own] |
| 2. Settings table | A view for limits and settings. | First blind dry run, 2026-11-20; owner picked the fix [own] |
| 3. Calls between parts | They go in the overview when a diagram is split. | First blind dry run, 2026-11-20; owner picked the fix [own] |
| 3. Dashed link | A link no source states is dashed and listed as not verified. | First blind dry run, 2026-11-20; owner picked the fix [own]. The first run did this unprompted. |
| 6. Where the guide is stored | The repository's location for temporary agent files. | First blind dry run, 2026-11-20; owner picked the fix [own] |
| 2. Call tree | An indented tree in a text block for what one call runs. | show-me by Dex Horthy, HumanLayer, MIT: runtime control flow as an indented call tree in a text block (https://raw.githubusercontent.com/humanlayer/skills/main/plugins/show-me/skills/show-me/SKILL.md) [read by a fetch agent on 2026-11-24, not by the editing session]. Owner picked option a of decision 1 on 2026-11-24 [checked] |
| 2. File tree | Folders and files in a text block, one short comment for each entry. | show-me: a shallow file tree with one comment for each entry, for file responsibility or a broad refactor [fetch agent, 2026-11-24]. Same owner decision [checked] |
| 2. Diff block | A change to a shape that exists is shown as that shape in a `diff` block. | show-me: "Use `diff` when the point is what changes and the surrounding shape already exists. Match the diff shape to the topic." [fetch agent, quoted, 2026-11-24]. Same owner decision [checked] |
| 2. Smaller view first | When two views answer, pick the smaller one. | show-me: "Pick the smallest view that makes the key point clear." [fetch agent, quoted, 2026-11-24]. Same owner decision [checked] |
| 2. Call tree or sequence diagram | A call tree for one call going down; a sequence diagram when parts send to each other or a reply matters. | [own]. show-me does not say when to pick which. |
| Intro and 4. A text view is its own text | A call tree, a file tree, or a `diff` block needs no paired table and no rendering. | Owner picked option a of decision 2 on 2026-11-24 [checked]. The table-only views already said "The table is the view" [checked] |
| 3. Keep only what the question needs | Leave out the rest, and put it on one line in a tree. | show-me guidance: keep only the calls, files, props, states, and boundaries that the current question needs [fetch agent, 2026-11-24]. The one-line form is [own]. |
| 3. Marks in a tree | `path:line` at the end of a behavior line, the state of a line as a word in brackets, "(not stated)" for a line with no source. | [own]. They carry the existing rules for sources, state marks, and unstated links over to a text view. show-me has no rule for sources. |
| 3. "(no line)" | A fact that a source states with no line gets "(no line)" and is listed as not verified. "(not stated)" stays for what no source states. | Blind run of 2026-11-25: the run gave both kinds the same mark. Owner picked option a of gap 1 on 2026-11-25 [checked]. The page already listed an item with no source apart from an inferred one. |
| 3. Sign in a `diff` block | The `+` or `-` is the mark, with no word. | Blind run of 2026-11-25: the run wrote both. Owner picked option a of gap 2 [checked] |
| 3. Source of a file tree comment | The entry's own path. | Blind run of 2026-11-25: the run listed every comment as not verified. Owner picked option a of gap 3 [checked] |

Blind dry runs on 2026-11-20, Sonnet at high effort, cases in `evals/cases.md`. The first run matched all six cases, after one case was corrected: case 6 expected "Limits and settings: none" while its facts held a 64-character limit. It reported five gaps. After the fixes marked above, a second run of cases 1, 2, 5, and 6 matched all four. No diagram was rendered or looked at in the first two runs. The second run wrote C4 diagrams in Mermaid's C4 syntax, where the first used flowcharts; step 4 now requires flowcharts. A third run of cases 2 and 6 on the same day matched both: all five C4 diagrams were flowcharts with a subgraph for each boundary, and none used the C4 types. Its six diagrams were then rendered with Mermaid 11.4.1 in a browser, and all six rendered without an error. A fourth run of cases 1, 2, and 6 tested three more rules. Cases 1 and 6 matched: unstated steps in the sequence diagram kept solid arrows and said "not stated" in their labels, and the guide was a Markdown file under `.ai-team/` whose architecture diagrams were also rendered in the reply. Case 2 followed the rule for boxes of another part, but the web app's detail came out as two diagrams; the rule was revised afterwards. Its eight diagrams rendered in Mermaid 11.4.1 without an error. A fifth run of case 2 against the revised rule matched: one overview and one detail diagram for each container, with 3, 8, 6, and 4 boxes, and the admin client shown as one box in the web app's detail. Its four diagrams also rendered without an error. Still open: how to draw a step whose caller is unknown, and how to name the guide file. Still open from the runs: the skill does not say how to show state when the facts give none. The cases and the skill have the same author.

Page build and blind dry run on 2026-11-21.

- The template and the build command were written by an Opus agent from `references/page-data.md` and checked in a browser by the parent. Three defects were found there and fixed: Mermaid shrank wide diagrams to between 27% and 44% of their drawn size, labels lost their last character because the font loaded after Mermaid measured the text, and the details panel was out of view under a tall diagram [checked]. Not checked: the `--artifact` build as a published artifact, and the copy buttons.
- Blind run, Sonnet at high effort, five situations for cases 2, 6, 7, 8, and 9. The run wrote real data files and ran the build for cases 2, 6, and 8. Each build passed on the first run, and the parent opened the three pages: every diagram was drawn.
  - Case 2 matched: one data file, an overview and three detail views with 4, 8, 7, and 4 boxes. The agent called a second reading defensible, because after the split no single diagram has more than nine boxes.
  - Case 6 matched, except that the agent showed the components as a table and so drew no unstated link. The case now accepts that.
  - Case 7 matched: a `stateDiagram-v2` block with reader labels, numbered states, and a transition table, and no page.
  - Case 8 matched on the page. The agent did not mark the two facts that have no line as `"stated": false`, because the facts do state them.
  - Case 9 did not match: the agent wrote the Markdown and also a static HTML page by hand, because the fallback sentence pointed to step 4, which allows an HTML file.
- What the parent checked in the run's files, beyond the agent's own report: in case 2 each container node of the overview names its detail view; in case 6 the guide states the scope, has the seven sections, and holds none of PR C's files; every Mermaid block of the three built guides, of the hand-written state view of case 7, and of the hand-written guide of case 9 was drawn by Mermaid 11.4.1 without an error; and the build still refuses each of the six broken data files with exit code 1 [checked].
- Fixes after the run, none of them run again: step 4 says "more than nine boxes in all"; the fallback forbids a page written by hand; a state view ends an unstated event with "(not stated)"; the code's name for a state goes in the table; `"stated": false` is defined as an inferred item; the build lists each link, step, and transition with no source as not verified; and `assets/example.json` was rewritten, because it described the rules of 2026-11-20 and cited line numbers that had moved. The example now cites sections.
- Still open from the run: what a vertical slice is when no commit cuts through every layer; what the review guide writes for risky spots when the facts name none; where a generated file goes when it is both in a commit and in the skip list; that a part has no way to say "all of that part" except its job text; and what the reply of a page holds beyond the two paths.

Rejected on 2026-11-21:

- A pointer to pstack's `/statechart` for a checked model. The owner picked the state view alone. That skill needs Java and TLC, and it runs only when the user starts it.
- A page that the agent writes by hand for each view. Each page would cost its full text in tokens and would look different.
- An interactive page for every view. A table already answers a small view.
- Filter marks for the state of a part in a structure view. Nobody asked for them.
- A "send answers to the chat" button. A page opened from a file has no channel to the chat, so the page copies the answer line.

Text views, added 2026-11-24.

- The owner asked for a comparison with show-me, a skill by Dex Horthy at HumanLayer (MIT, version 1.0.1). The survey is `draw-it-clear-show-me/wheels.md` in the owner's working notes. It also covers pstack's `teach` and Matt Pocock's `teach`.
- Taken from show-me: the call tree, the file tree, the `diff` block, the smaller-view rule, and the rule to keep only what the question needs.
- Not taken, each by an owner decision of 2026-11-24 or an earlier recorded one:
  - Pseudocode, the component tree, and the whole code block. Code shape stays in `vibe-it-fast`.
  - One HTML file written by hand. Rejected on 2026-11-21; `see-it-first` shows screens.
  - Brief prose with no text beside a diagram. A diagram keeps its table or list.
  - The series of diagrams that each add one part, from pstack's `teach`. It stays there.
- Tested by the blind run of 2026-11-25, below.
- Open: whether the lines of a tree are numbered; and the interactive page has no kind for a text view, so a text view goes in the reply only.

Blind run on 2026-11-25, Sonnet at high effort, five situations: cases 10, 11, and 12, and cases 1 and 7 to catch a regression. The agent worked from a copy of the skill that held no eval cases and no grounding. The parent read all five replies.

- Case 10 matched: a call tree in a text block, each sourced line with its `path:line`, the event line marked "(not stated)" and listed as not verified, no diagram, and no table.
- Case 11 matched: a file tree with a comment for each entry, `CsvWriter.cs` shown, and one line for the 13 other files.
- Case 12 matched: one `diff` block of the call tree with a `+` line and a `-` line, and no second tree or table.
- Cases 1 and 7 matched. The smaller-view rule did not turn the sequence view or the state view into a text view. The agent chose the sequence view because several parts send to each other.
- One deviation in case 1: the run wrote "(not stated)" on two steps that the facts state with no line. The case expects the mark only on steps that the facts do not state.
- Gaps the run reported. The first three were fixed on 2026-11-25, as the rows above say, and no case has run against the fixed wording:
  - "(not stated)" is defined for a line that "no source states". A fact that a document states with no line fits neither that mark nor a `path:line`. The run marked both kinds the same way. Case 10 expects the mark on such a line, which the page's rule for an item with no source does not.
  - In a `diff` block the run wrote both the `+` or `-` and the word in brackets. The skill does not say that the sign is enough.
  - Each comment in a file tree is a claim with no `path:line`, so the run listed every comment as not verified.
  - A `diff` block keeps the line numbers from before the change. The run flagged them itself.
  - The skill does not say where a call goes in a tree when its order is not known.
