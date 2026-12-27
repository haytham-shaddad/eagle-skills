---
name: draw-it-clear
description: "Use for a diagram, C4 model, big picture, feature map, call or file tree, state machine, decision tree, naming matrix, interactive dashboard, or a branch guide with a reading order for the PR. Also renders review-desk pages. To work through a PR review with evidence, use review-desk. To choose between designs, use design-desk."
---

# Draw it clear

State the one question each view answers. Start with the overview. Pick the smallest view that answers it. Leave code unchanged. Publish outside the session only on request. For proposed code, use `vibe-it-fast`. Route reviews, decisions and verdicts by what the reader wants, as described in [shared presentation](../../shared/presentation.md).

## Choose the view

Tables and text blocks stand alone. Pair every diagram with a table or numbered list of the same facts, with matching numbers. In Mermaid labels write `(1)`, because `1.` starts a list.

- Use tables for settings with values and sources, names by responsibility and layer, or features with status and location.
- Show nested calls as an indented call tree. For files, annotate each entry with its job. Collapse omissions to one line per subtree. Mark `[new]`, `[changed]`, or `[removed]`. For a small change to an existing tree or list, use one `diff` block with signs alone. Otherwise put before and after side by side in a table.
- For architecture, use the least detailed C4 level that answers the question. Keep one level per Mermaid flowchart, with boundary subgraphs. Avoid experimental C4 types. List each part's name, job, and status.
- Trace one request across participants with a sequence or flow diagram and numbered steps.
- Use `stateDiagram-v2` with states and events the reader sees, conditions in brackets, and about 20 arrows at most. Group equivalent states. Number states and events. Tabulate source state, event, condition, and destination. Include code names where useful.
- Show the whole decision tree before the numbered `principle-decision-ownership` table.

## Make the evidence visible

Label boxes with product or code names and jobs. Label arrows with what moves and which way. Mark existing, changed, new, removed, or deferred items without relying on color. Explain any color or shape that carries meaning.

Limit each diagram to nine boxes. Above nine, link an overview of cross-part calls to a detail view for each part. External boxes count. Group them under their part's name. Show a single external component by name and collapse several into one box for that part.

Cite behavior from code, diffs, or documents as `path:line` in the text or at the end of a tree line. A file path supports its own description. State omissions and list unverified facts. Mark the two kinds of gap differently.

- A source states the fact without a line number. Mark `(no line)`.
- No source states the link or step. Mark `(not stated)` on tree lines and on solid sequence or state arrows. Elsewhere use a dashed link with a legend.

## Render

For every PR, follow the [shared reference rules](../../shared/presentation.md#pr-references). For other pages, include [reference maps](references/page-data.md#reference-links) when the project supplies tracker and source URLs.

Include the Mermaid source. Where the host can't render it, use the native visual tool, including inline visuals on Claude Code desktop. If that host has no visual tool, supply a temporary HTML or SVG file. Inspect the rendering when you can and say whether you did. Text and tables need no rendering check.

Use an interactive page for more than nine boxes overall, a branch guide, or an explicit request. Write only [the data](references/page-data.md). Put output in the repository's temporary agent directory.

```sh
node "<skill dir>/assets/build.mjs" DATA.json --out DIR
```

Fix validation errors in the data. Never edit generated files. The builder embeds the [shared theme](../../shared/theme.html). Keep the plugin directory intact and check a diagram in both themes. Open every sidebar entry if you can. Check desktop widths for review desks and both desktop and phone widths for other pages.

Outside the review desk, pages share this navigation: a permanent sidebar with one entry per view, grouped by section, Previous and Next in sidebar order, a search across all views, filters built from each table's `stateColumn` and each view's `facets`, tracker links and copy icons. The page remembers only the last view shown, in one browser storage key. It stores no notes or progress. Diagrams render on first display and fall back to source and tables if Mermaid can't load. Report what you checked and link `index.html` and `guide.md`. For a requested Claude Code desktop link, build with `--artifact` and publish privately.

Without Node, report the limitation and supply one Markdown file with Mermaid and matching text. Never handwrite the interactive page.

## Branch guide

State the target branch and head commit. In a stack, cover only the named PR. Work from the diff, the work item, and recorded review results. Keep these sections in this order, one sidebar section each unless the request names another format. Mark empty sections "none".

1. **Feature.** Map what each user can do now.
2. **Decisions.** Locate retained product and design choices in code.
3. **Architecture.** Show C4 containers, new and changed components in a diagram or table, and one request end to end.
4. **Limits and settings.** Include defaults, values, and sources.
5. **Vertical slices.** Give each slice a row with its commits and files by layer.
6. **Review guide.** Include reading order, files to skip, names fixed after release, risks and the tests that guard them, commands, and recorded results.
7. **Open items.** List GA gates, accepted risks, follow-ups, and unverified facts.

Account for every changed file exactly once across slices and skips. In the reply, render the architecture diagrams next to the guide links, scope, and verification gaps.

The Review guide section gives the reading order. It does not set up checks. For a challenge-led review, use `review-desk`.

## Review desk

Set `layout` to `review-desk` and provide `domainTerms` in the [page data](references/page-data.md). Give each view a short `title` and a declarative `summary`. The desktop sidebar and pager use the title. The article opens with that heading and the summary. Keep IDs in the evidence. The desk omits search, row filters and the phone layout.

- **Big picture.** Identify the owning Epic or Features and the related work items. Connect the user’s situation to the vertical slices and components that deliver them. Map requirements to code and tests visually. Keep each requirement beside its use case, example and acceptance check in the following walks.
- **Checks.** State the requirement in the summary above a two-column discussion table. Use Step and Content. For work items use Item question and Review question, each with its own hints and assessment. A focused check starts with Question. Follow the [check format](../review-desk/SKILL.md#discuss-each-check) for hints, assessment and evidence.
- **Walk diagrams.** A `sequence` or `structure` view for the execution flow, beside the checks it explains.
- **Tests.** A `table` view of tests with a judgment column as the `stateColumn`.
- **Release.** One `table` view with the columns Stage, Owner, Deployment, Failure, Monitoring, Recovery and Rollback, and one row each for merge, Preview and general availability.
- **Recommendation.** A `table` view with the columns Category, Item, Evidence and What changes it, and Category as the `stateColumn`. Then a `list` view with the next check and its source.
- **Record.** A `table` view with the columns Claim, Group, Depth, Implementation, Evidence, Expected, Observed and Status, and Status as the `stateColumn`. Then a `table` view of changed paths with the columns Path, Change, Role and Covered in, and Change as the `stateColumn`.

Set `keepTogether` on each discussion table. Place the work item lineage in `context` and connect the views and evidence rows with `follow` links. Keep status and category readable without color. Use the tracker for decisions and link the reference views in the handoff.

[Read before changing a rule](references/grounding.md).
