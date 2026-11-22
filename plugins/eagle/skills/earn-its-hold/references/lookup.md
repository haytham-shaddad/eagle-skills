# Bounded record lookup

Use during intake and when drafting a record. The result is evidence within a stated search scope, not proof that no prior occurrence exists anywhere.

## Find the relevant entries

1. Start with supplied record IDs, links, incident references, and the repository's documented record homes. Read directly referenced items even when closed or resolved. Read their decision text, linked evidence, and relevant comments when available. When the change widens a Preview or the owner declares GA, also start from the feature's work item and read every linked open GA gate. Read the agent instructions that cover the touched places for fences; a fence is an entry, and its linked item is the record.
2. Search the documented local record roots for touched paths or types and a distinctive mechanism phrase. Use the actual names from the finding and at most one useful synonym if the first search misses. For example, substitute observed tokens and existing roots in `rg -n -i -F -e "IItemCache" -e "interface member hidden" -- docs/decisions docs/architecture`. Inspect matching entries and their explicit links, rather than scanning the codebase for new defects.
3. Use the available tracker connector's documented read/search capabilities. Start with linked work items, then one focused query for the relevant mechanism or component in the project's existing searchable fields. Include history or resolved items when the search supports that scope. Read the returned candidates' relevant evidence and comments; do not assume the search indexed those comments. Use an established tag or saved query when the repo already has one; do not require a new convention.
4. Stop when those sources and directly relevant links have been checked. If a home, field, query capability, result page, or permission is unavailable, report the unsearched part. A truncated or open-only result is partial history. Do not expand into a project-wide crawl to claim completeness.

Record the homes, terms or links used, scope (including any state filter), and one of: searched within that scope, partial, or unavailable. "No match in these sources" is valid; "no recurrence exists" is not. A supplied earlier occurrence can establish recurrence despite a partial search. Unavailable lookup alone changes confidence, not the technical verdict; a specific missing fact that can alter the verdict follows step 2.

## Leave a retrievable draft

Reuse a matching item or decision record. Put the place, mechanism, assumption, class, decision source, and relevant evidence link in the home's permitted fields or a permitted linked record. Name where that text will live and how it can be reached. When paths and types are excluded from PBI descriptions, keep the description outcome-focused and propose a linked technical record or permitted comment instead. A comment-only record needs an explicit item link for direct retrieval if search cannot find it.

Do not claim a local draft is discoverable in other worktrees. If publication or a suitable durable home is unavailable, identify the local draft, pending publishing role, and retrieval gap. That gap does not authorize a new register, tag, external write, or technical Hold.

Done when the output distinguishes actual matches from unsearched scope and each retained new draft names a permitted retrieval location or an explicit gap.
