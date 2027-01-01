# Page data

The data file for an interactive view or guide. You write this file. `assets/build.mjs` checks it and writes the page and the Markdown from it.

```sh
node <skill dir>/assets/build.mjs DATA.json --out DIR [--artifact]
```

The command writes `DIR/index.html` and `DIR/guide.md`. With `--artifact`, `index.html` has no document skeleton, as the Claude Artifact tool expects. The command needs Node 18 or later and no packages. It exits with an error, and writes nothing, when a check below fails.

`assets/example.json` is a complete file that covers the ordinary views.

## The file

```json
{
  "title": "Dashboards guide",
  "scope": "Target dev, head 15430f5",
  "sections": [
    { "title": "Architecture", "text": "Optional paragraph.", "views": [] }
  ]
}
```

- `title` is the page's name, in two to four words.
- Each section is a group in the page's sidebar, with one entry for each of its views. The page shows one view at a time. Previous and Next follow the sidebar order.
- The page's address for a section is `#s-` followed by the section's number, counted from 1. That address opens the section's first view.
- Without an address, the page opens the last view shown on that page, or else the first view. Ordinary guides save only that view.
- `scope` is optional. A branch guide gives the target branch and the head commit.
- A single view is one section with one view.

## Review desk layout

Set `layout` to `review-desk`. Include a `scope` string identifying repo, PR, iteration, target, merge base and reviewed head. The builder binds personal feedback to the complete input including revision. Use `sections` titled Understand and Challenge, in that order. Use short `title` and declarative `summary` on every view instead of `question`. Optional `context` gives the linked item or source. Optional `domainTerms` highlights literal project vocabulary.

Use a list or table for the core, structures for C4, sequence for the request, UML for types, states for branches and decisions for feedback on findings. Use a list to explain a gap. Split large views. Use `follow` links, for example `"follow":[{"view":"names","label":"Review these names"}]`. The optional `row` is a zero-based index in a target table.

For UML use `kind: "structure"` with `uml: true`. Reuse the nodes and links below. Give each node a simple type name as `label`, put the type's kind and role in `job`, and include `members` as an array of single-line Mermaid class signatures such as `["+Save(Order) Task", "-int count"]`. Use tildes for generic arguments. Leave out groups. Each link has a `relation` from `..>` (depends on), `-->` (association), `*--` (composition), `o--` (aggregation), `--|>` (inherits) or `..|>` (implements). Point inheritance and realization at the base or interface.

For `decisions` use independent numbered choices. No `after` gates. Put the reasoning and source in `question`, option text and `follows`. Use `pick` for advice only. Give at least two options with distinct short keys. The page adds Other, Defer and Clear vote. Every view accepts comments, including on individual types, links, steps, paths and rows. Readers can review or export their own feedback, restore on an empty desk, or compare a file separately. A file from a different input is refused. See [the example](../../review-desk/evals/workshop.json).

## Amp target

```text
node <skill dir>/assets/build.mjs DATA.json --out DIR --target amp [--visuals VISUALS.json]
```

For a review desk only. The command writes `DIR/amp.md`, the body of an Amp document artifact, plus `DIR/diagrams.md`, with one Mermaid block for each diagram view in view order, and `DIR/diagrams.json`, which lists those views' `id`, `title` and `summary` in the same order. View ids that differ only by case are refused. `VISUALS.json` maps a diagram view's id to the https URL of its published visual. Each mapped view embeds its visual, and the others keep a Mermaid block, which Amp shows as source. Data text is escaped, so it shows as written and can't add a dropdown, a tag or emphasis. Links are percent-encoded.

Each review choice then needs `source` (a `path:line` or document at the reviewed head), `searched` (what was looked for and where) and `settle` (the run or observation that would settle it). The document prints them under the choice, and links `source` through `fileLinks`, using the first line of a range, when the link is https without credentials. Whitespace in option text collapses to one space. Option text can't contain `|`, `*`, `{` or `}`, end in a colour such as `:red`, be Undecided, Other or Defer, or repeat another option. Each choice becomes a dropdown that starts on Undecided, and everyone who can open the document sees its value. The HTML target ignores these fields and rules.

```text
node <skill dir>/assets/draw.mjs DIR
```

Draws every diagram in `DIR/diagrams.md` with one call to the Mermaid CLI, `mmdc`, pinned to 11.17.1 and fetched with `npx`, and writes `DIR/visuals/<id>.html` for each view in `diagrams.json`, the content of an Amp visual artifact. Its heading is the view's summary, and the artifact takes the view's title. It replaces any earlier files in `DIR/visuals`. The diagram's colours are Amp theme tokens, such as `var(--foreground)`, so it follows the reader's light or dark theme. The same input draws the same file. It needs the network the first time and Chrome, Edge or Chromium, found in the usual install places or named by `PUPPETEER_EXECUTABLE_PATH`. Without them it exits 1. If `mmdc` fails on a diagram or stops writing for 10 seconds, the script stops it, writes the visuals it drew, names the views it couldn't draw and exits 1. The document keeps those as Mermaid blocks.

## Fields of every view

| Field | Required | Meaning |
|---|---|---|
| `title` | Review desks | Short domain title for navigation. |
| `id` | Yes | Letters, digits, and hyphens. Unique in the file. The view's address in the page is `#v-` and this id. |
| `kind` | Yes | `structure`, `sequence`, `states`, `table`, `decisions`, or `list`. |
| `summary` | Review desks | Statement of the requirement or purpose below the heading. |
| `question` | Other layouts | The one question the view answers. |
| `leavesOut` | No | What the view leaves out: one string or a list of strings. |
| `notVerified` | No | Facts the view shows that no source states. The command adds each link, step, and transition that has `"stated": false` or no `source`. |
| `facets` | No | Filter values for the whole view, such as `{ "Requirement": "Item 31", "Depth": "Deep" }`. Each name becomes a filter in the page, and `guide.md` prints the values under the view's heading. |

## Search and filters

On pages with search, the search box searches the title, scope, section introductions, view questions, text and table rows for all terms, and lists matching views and rows. A leading `#` is ignored, so `#31` finds `Item 31`. The page adds one filter for each `facets` name, and one for each distinct column name used as a `stateColumn`, such as Status. A state filter selects table rows. A facet filter selects table rows when the table has a column of that name, and whole views otherwise. Give a record table a column such as Depth when its rows differ. Filters combine, so Status Verified with Depth Brief lists only rows that match both. Reset clears the search and the filters.

A `source` is `path:line`, a path, or the name of a document. Give one for each link, step, and transition. Leave it out when you have none, and the command lists the item as not verified.

## Reference links

Include these top-level maps by default for PRs. They are optional for other pages. Use the project's actual HTTPS links. Omit secrets, credentials and unknown destinations.

- `workItems` maps a decimal ID such as `"13420"` to its tracker URL. Use `#13420`, `PBI 13420`, `Feature 13420` `Item 13420`, `Task 13420`, `Bug 13420`, `Story 13420` or `Epic 13420`. Keep example IDs outside the link. A PR number stays plain.
- `fileLinks` maps a repository-relative path such as `"src/Chat/ChatController.cs:40"` to the source at the reviewed revision. Use forward slashes and the first line for a range. For a reference without a line, use the path alone.

The page recognizes a file by its last extension, so `src/Shared/Nav.razor.pcss:12` is one reference with the full path. The HTML page links mapped references in prose, sources, tables, detail panels and search results. Use the table or panel for references attached to interactive diagram nodes. Keep code samples and navigation controls free of nested links. The copy icon beside a file copies the original path and optional line for the editor even without a URL.

A lone line, such as `:52` after a space, `(`, or `,`, is a line of the last file named before it in the same string, as in `ChatController.cs: Create (:40), Send (:52)`. Name the file in each string that gives a line. A string such as `Error paths (:386, :398)` names no file, so its lines stay text.

`"stated": false` means that no source states the item and you inferred it. A fact that a source states, but with no line number, is stated: give the path or the document as its source.

## `structure`

Parts and the calls between them: a C4 diagram at one level.

```json
{
  "id": "containers", "kind": "structure", "question": "Which part talks to which?",
  "groups": [{ "id": "web", "label": "Web app" }],
  "nodes": [
    { "id": "chat", "n": 1, "label": "ChatController", "job": "Receives the question",
      "state": "changed", "group": "web", "source": "Chat/ChatController.cs:40", "detail": "web-components" }
  ],
  "links": [{ "from": "chat", "to": "tool", "label": "question", "source": "Chat/ChatController.cs:52" }]
}
```

- Each node needs `id`, `n`, `label`, and `job`. Each link needs `from`, `to`, and `label`. `n` is the part's number, unique in the view.
- `state` is optional: `existing`, `changed`, `new`, `removed`, or `deferred`. Leave it out when no source gives it.
- `group` is optional. It draws the node inside that boundary.
- `detail` is optional. It names the view that shows this part's inside. The reader opens it from the node.
- `"stated": false` on a link draws it dashed.
- A view holds at most nine nodes. The command refuses more. Split the view into an overview and one detail view for each part.

## `sequence`

One concrete request, step by step.

```json
{
  "id": "ask", "kind": "sequence", "question": "What happens when a user asks a question?",
  "actors": [{ "id": "user", "label": "User" }, { "id": "chat", "label": "ChatController" }],
  "steps": [{ "n": 1, "from": "user", "to": "chat", "label": "sends the question", "source": "Chat/ChatController.cs:40" }]
}
```

Each step needs `n`, `from`, `to`, and `label`. `"stated": false` on a step ends its label with "(not stated)".

## `states`

The states a thing can be in, and what moves it between them.

```json
{
  "id": "draft", "kind": "states", "question": "Which states can a draft be in?",
  "start": "eligibility",
  "states": [
    { "id": "eligibility", "n": 1, "label": "Eligibility", "what": "The parent checks the slice.", "source": "Drafts/DraftWorkflow.cs:12" },
    { "id": "kept", "n": 2, "label": "Parent keeps it", "what": "The parent makes the edit.", "end": true }
  ],
  "transitions": [
    { "from": "eligibility", "to": "kept", "event": "the edit is trivial", "guard": "no design choice is open", "source": "Drafts/DraftWorkflow.cs:12" }
  ]
}
```

- Each state needs `id`, `n`, `label`, and `what`. Each transition needs `from`, `to`, and `event`.
- `"end": true` marks a state that no event leaves. `"stated": false` on a transition lists it as not verified.
- Write `label` and `what` in the reader's words, not as variable names.
- Write `event` as the reader sees it happen. `guard` is optional: the condition under which the event moves the state.
- A view holds at most nine states. The command refuses more, and it warns above 20 transitions.

## `table`

Facts with no arrows: a feature map, a slice table, settings, a naming matrix, or before and after.

```json
{ "id": "settings", "kind": "table", "question": "Which limits apply?",
  "columns": ["Setting", "Value", "Where it is set"],
  "rows": [["Name length", "64", "DataSourceConsts.cs:8"]],
  "stateColumn": 1 }
```

`stateColumn` is optional. It is the index, from 0, of a column that holds a state. The page draws that column as a mark and adds a filter named after the column.

## `decisions`

Open choices and what follows from each.

```json
{ "id": "open", "kind": "decisions", "question": "Which choices are open?",
  "choices": [
    { "n": 1, "question": "Where is the name stored?",
      "options": [{ "key": "a", "text": "One column", "follows": "No migration of old rows" }],
      "pick": "a" },
    { "n": 2, "question": "Is the old column kept?", "after": { "choice": 1, "option": "a" },
      "options": [{ "key": "a", "text": "Yes", "follows": "Two columns for one release" }] }
  ] }
```

- `pick` is optional: your recommendation.
- `after` is optional. The page keeps the choice closed, and leaves it out of the answers, until the reader picks that option of the earlier choice.
- The page shows the reader's answers as one line, such as "1. a 2. b", with a button that copies it.

## `list`

An ordered or plain list, such as the order to read files in.

```json
{ "id": "read-order", "kind": "list", "question": "In which order do I read the change?",
  "ordered": true, "items": ["Domain entities", "Application services"] }
```

## Related table rows

Set `keepTogether` to `true` when the rows form one discussion. Global search opens the entire view and the table has no row filter. Use ordinary tables for independently filterable evidence. A mapped `path:line` takes precedence over automatic filename detection, including paths with spaces or unfamiliar extensions.
