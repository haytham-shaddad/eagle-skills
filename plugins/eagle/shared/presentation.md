# Shared presentation

Read this before building a view for `design-desk`, `review-desk` or `draw-it-clear`. Each skill is a separate entry point. They share this guidance and [the theme](theme.html), and the review desk uses the `draw-it-clear` builder. Design Desk keeps its own session format and controls.

## Route by what the reader wants

| The reader wants to | Entry point | It owns |
|---|---|---|
| Choose between consequential names or designs and hand approved choices to another agent | [design-desk](../skills/design-desk/SKILL.md) | Options, recommendation, saved sessions, approval and handoff |
| Understand and challenge a PR, annotate the guide or vote on alternatives | [review-desk](../skills/review-desk/SKILL.md) | A selective reading order, C4, UML, code paths, slop review, Falcon advice and hidden decisions |
| See how a system or change fits together, or read a branch in order | [draw-it-clear](../skills/draw-it-clear/SKILL.md) | Reference views, branch guides, the shared page shell and rendering for review desks |
| Get a merge verdict | [full-review](../skills/full-review/SKILL.md) | Findings, verdict and the evidence ledger |

Route on the request, not on its keywords. If a request combines purposes, serve the main one and link to the other skill's output. Do not combine the outputs into one page. Never create an umbrella page, a combined schema or a merged ledger.

## One purpose per view

- Give each view one purpose. Review desks use a short domain title and a short summary. Other guides use the question as their title.
- Put a decision, a check and a diagram in separate views. A check may link to a diagram view. It does not embed one.
- Keep the section order of the entry point that owns the page:
  - A branch guide uses the seven sections of `draw-it-clear`.
  - A review desk uses Understand, then Challenge. Link the code paths and types to the corresponding choices.
  - Design Desk uses its review order.
  Do not mix sections from different entry points on one page.
- For multi-view HTML guides, link the reading order in the handoff using `index.html#v-<id>`. For Design Desk, name the entry and link the page.

## Shared navigation

The `draw-it-clear` template owns navigation, tracker links, copy icons and the last view in one browser storage key. Review desks use a permanent desktop sidebar and short titles for Previous and Next. Other guides keep search, filters and the phone layout. Skills supply data through the shared builder. On the HTML page, review desks collect optional personal notes and preferences in My review. In Amp, the review document holds shared dropdowns and comments. Only the tracker owns posted PR comments and approvals.

## PR references

For every PR page, populate the [reference maps](../skills/draw-it-clear/references/page-data.md#reference-links) from the tracker and repository. Map every cited work item ID to its verified HTTPS page. Keep PR numbers distinct. Give each source as a repository-relative path and line. Link to the reviewed commit, or the base for removed lines. Leave unknown destinations plain and report missing tracker links.

On the HTML page, use the shared page template for links and icon-only copy buttons. Verify a repeated work item link and copy a location from the built page. The clipboard must contain the full relative path and first line, even if only the filename is displayed or the source URL is unavailable.

## Show evidence

- Cite `path:line`, a revision or a named document for each claim. Mark `(no line)` and `(not stated)` as `draw-it-clear` defines them. A review desk embeds no code snippets.
- Keep the outcome of a check separate from a proposal. A proposed check names its setup, the result to observe and a control. An observed result names its revision and environment.
- Distinguish a reviewer preference from an approval. Review desks use independent decisions for alternatives and Design Desk owns approval handoff.
- Show what is in scope but untouched as Unverified. A check on one claim never clears another or a group.
- When the `full-review` evidence matches the head, scope and current requirements, link to its ledger for the verdict and disclose relevant gaps. Do not copy the ledger.

## Write for the reader

Use `pstack:technical-writing` when available. Choose the purpose of each view first. Give steps an observable result, keep reference facts separate from recommendations and use the same name for each concept. Apply `pstack:unslop` once to final prose when available.

## Fall back

If a page cannot be built, give the same views as Markdown in the same order and state the limitation. Never handwrite generated HTML.
