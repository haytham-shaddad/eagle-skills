---
name: draw-it-clear
description: "Shows structure, flow, states, open choices, or the work in a branch as a view the reader can decide from: a diagram paired with a table or list, a small text view such as a call tree or a file tree, or one interactive page for a large view. Use when asked for a diagram, C4 model, big picture, feature map, call tree, file tree, state machine, decision tree, naming matrix, interactive view, or dashboard of the work, and when asked for a feature, architecture, vertical-slice, and code review guide for a branch or pull request. Works on Claude Code, Codex, and Amp."
---

# Draw it clear

The reader decides from what is on the screen. Each view answers one question, uses the names in the code, and states its facts in text. A diagram comes with a table or list that states the same facts. A table or a text view is that text.

The skill produces views. It does not change code, and it does not publish outside the session unless the user asks.

For a single view, run steps 1 to 4. Step 4 sends a large view to step 5. For a branch guide, run step 6, which uses steps 1 to 5 for its views.

## 1. Name the question

Write the one question the view answers, in the user's words. If the request holds several questions, make one view for each and order them from the whole to the parts.

Done when each planned view has one question.

## 2. Pick the view

| The question | View | Text that goes with it |
|---|---|---|
| What does this give its users? | Feature map: each feature, its state (existing, changed, new, deferred), and where it lives | The same rows as a table |
| What are the parts, and which part talks to which? | C4 diagram at the least detailed level that answers: context first, then container, then component. One level in each diagram | A table of the parts: name, job, state |
| What happens, in what order? | Sequence or flow diagram of one concrete request, traced end to end | A numbered list of the steps |
| What does one call run, from its entry point down, in the code that exists? | Call tree: an indented tree in a text block, one line for each call | The tree is the view |
| Which states can this be in, and what moves it between them? | State view: the states, and the events that move between them | A table of the transitions: from, event, condition, to |
| Which choices are open, and what follows from each? | Decision tree, with the whole tree before any single choice | A numbered table of choices with lettered options, as haytham-mode asks |
| How does the work split by slice and layer? | Slice table: one row for each vertical slice, one column for each layer, files in the cells | The table is the view |
| Which files make this up, and what does each one do? | File tree: the folders and files in a text block, with one short comment for each entry | The tree is the view |
| What changed? | When the change is a few lines of a call tree, a file tree, or a list that already exists: that shape as a `diff` block. Otherwise before and after, side by side | A `diff` block is the view. Before and after comes with a table: item, before, after |
| What are the limits and settings, and where is each one set? | Settings table: name, value, where it is set | The table is the view |
| What are things called, and is the naming consistent? | Naming matrix: rows are responsibilities, columns are layers or roles | The table is the view |
| What will the code look like? | Not this skill. Use `vibe-it-fast` for call sites, signatures, and pseudo-code | |

Use a table alone when the facts have no arrows. Draw a diagram when the question is about relations, order, or branching.

When two views answer the question, pick the smaller one: a table or a text view before a diagram. Use a call tree when one call goes down through nested calls. Use a sequence diagram when several parts send to each other, or when a reply matters.

Done when each question has a view from this table, or a stated reason for another form.

## 3. Make it readable

- Put at most nine boxes in one diagram. Above that, draw an overview and one detail diagram for each part, and show the calls between parts in the overview.
- When a box in a detail diagram calls, or is called by, boxes that belong to another part, show them inside a subgraph named for that part. Show one such box by its name. Show several as a single box for the whole part; that part's own detail diagram shows them one by one. These boxes count toward the nine.
- Label each box with the name used in the code or the product, and one short line that says what it does.
- Label each arrow with what passes along it, and point it in the direction of the call or the data.
- In a state view, label each state with what the reader can see or cares about, not with the name the code gives it. Put that name in the table when the reader needs it. Write each event as the reader sees it happen, and put the condition for it in brackets. Keep the view to about 20 arrows: give one label to states that act the same.
- Mark the state of a part (existing, changed, new, removed) in its label or shape. Do not use color as the only mark. Add a one-line legend when a color or shape carries meaning.
- Number the parts or steps, and use the same numbers in the text that goes with the view, so that the user can answer by number. In a Mermaid label, write the number as `(1)`. Mermaid reads a label that begins with `1. ` as a list and does not draw it.
- Draw a link that no source states as a dashed line. Say so in the legend, and list it under the facts not verified. In a sequence diagram a dashed arrow means a return, and a state diagram has no dashed arrow. In both, keep the arrow solid and end its label with "(not stated)".
- In a call tree or a file tree, indent one level for each call or folder. End a line with its `path:line` when the line is a claim about behavior. In a file tree, the entry's own path is the source of its comment. Mark a changed, new, or removed line with that word in brackets. In a `diff` block the `+` or `-` is the mark, so add no word. End a line that no source states with "(not stated)", and list it under the facts not verified.
- Keep only the parts, calls, files, and states that the question needs. In a tree, put what you leave out of a folder or a call on one line, such as `… 12 more files`.
- State what the view leaves out.
- Take every fact from the code, the diff, or a cited document. Cite `path:line` in the text for each claim about behavior. When a source states a fact and gives no line, write "(no line)" where the `path:line` would go, and list the fact under the facts not verified. Keep "(not stated)" and the dashed line for a link or a step that no source states.

Done when every box and arrow has a label, the text states every fact the diagram shows, and each behavior claim has a source.

## 4. Render and check

Build an interactive page, as step 5 says, in three cases: the question needs more than nine boxes in all, so that step 3 splits it into an overview and details; the user asks for an interactive view; or the work is a branch guide. Render every other view as this step says.

A table or a text view needs no rendering. Put it in the reply and skip the three steps below.

1. Write the diagram as Mermaid source. Write a C4 diagram as a Mermaid flowchart, with a subgraph for each boundary. Do not use Mermaid's C4 diagram types, such as `C4Container`: they are experimental, and some hosts cannot render them. Write a state view as `stateDiagram-v2`.
2. Render it with what the host has:
   - **Claude Code desktop chat.** The chat does not render Mermaid. Draw the diagram with the inline visual tool, then give the Mermaid source in a code block.
   - **A host that renders Mermaid**, such as VS Code. Give the Mermaid block.
   - **Any other host.** Use the host's own drawing or page tool when it has one. Otherwise write an HTML or SVG file to the repository's location for temporary agent files and give its path.
3. Look at the rendered result when the host lets you. If you cannot see it, say that the rendering is not checked.

Done when the view is rendered or its file path is given, the Mermaid source is included, and the reply says whether the rendering was checked. For a table or a text view, done when it is in the reply.

## 5. Interactive page

One page holds the views. Each section of the data is a tab, and the page shows one view at a time. The reader opens a part to see its inside, steps through a request, moves through a state view by its events, filters a long table, answers open choices by number, maximizes a diagram to the size of the window, and copies any `path:line` in the page to open it in the editor.

1. Write the data file as `references/page-data.md` says. Write only the data. The build command writes the Mermaid source, the tables, the page, and the Markdown from that one file, so they cannot disagree.
2. Run `node <skill dir>/assets/build.mjs DATA.json --out DIR`, with `DIR` in the repository's location for temporary agent files. The command refuses data that breaks a rule, such as a view with more than nine boxes or a link to a part that does not exist. Correct the data file. Do not edit the page that the command wrote.
3. Open `DIR/index.html` when the host lets you, and check that the diagram of each view is drawn. The page draws a diagram when its view is first shown, so open each tab and each view. The page loads Mermaid from the network. When that fails, each view shows its Mermaid source and its table. If you cannot open the page, say that the rendering is not checked.
4. Give the reader both files: `index.html` to use, and `guide.md`, which states the same facts as Markdown with Mermaid blocks. When the user asks for a link on Claude Code desktop, build with `--artifact` and publish that page as a private artifact.

If the host cannot run Node, say so. Then write each view by hand as a Mermaid block with its table, in one Markdown file. Do not write a page by hand.

Done when the command succeeded, both file paths are given, and the reply says whether the page was checked.

## 6. Branch guide

Use this when the user asks for a feature, architecture, vertical-slice, and code review guide for a branch, a pull request, or a body of work.

1. Fix the scope: the target branch and the head commit. In a stack, the pull request the user names is the whole scope.
2. Collect the facts from the diff, the work item, and recorded review results. Keep each fact with its source.
3. Write the sections in this order:
   1. **Feature.** What each kind of user sees and can do now, as a feature map.
   2. **Decisions.** The product and design decisions the change keeps, and where each one lives in the code.
   3. **Architecture.** A C4 container diagram of the parts that take part, a component diagram or table of the new and changed types, and one request traced step by step.
   4. **Limits and settings.** Each limit, default, and setting, with its value and where it is set.
   5. **Vertical slices.** The slice table, with the commits of each slice.
   6. **Review guide.** The order to read in, files a reviewer can skip, names that cannot change once they ship, risky spots with the tests that guard them, and the verification commands with their recorded results.
   7. **Open items.** GA gates, accepted risks, follow-up work items, and the facts this guide did not verify.
4. Check that every changed file appears in exactly one slice or in the list of files to skip.
5. Deliver the guide as an interactive page, as step 5 says, with one section in the data file for each section above, unless the user names another form. In the reply, give the paths of `index.html` and `guide.md`, and render the architecture diagrams as step 4 says for the host, so that the user sees them without opening a file.

Done when all seven sections are present or marked "none", every changed file is placed, and each behavior claim has a source.

## Output

- **A single view.** The question, the rendered view, its Mermaid source, the table or list that goes with it, what it leaves out, the facts not verified, and whether the rendering was checked. A table or a text view has no Mermaid source and no rendering check.
- **An interactive page.** The paths of `index.html` and `guide.md`, the facts not verified, and whether the page was checked.
- **A branch guide.** The page and `guide.md`, its scope (target branch and head commit), and the list of facts not verified.

## Grounding

`references/grounding.md` maps each rule to its source. Read it before you change a rule.
