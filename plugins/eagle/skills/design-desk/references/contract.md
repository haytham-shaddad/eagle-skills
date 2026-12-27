# Review format

Use UTF-8 JSON. Start with [the two-decision example](../assets/example.json). Run the builder with Node.js. It needs no packages.

| Field | Meaning |
|---|---|
| version, title, head | Use version 1, a readable title and a nonempty revision string. Include a digest of relevant local inputs when HEAD alone misses edits. |
| context, rules | Optional context text and a rules array of title and body pairs. Use an empty array when none apply. Include scoped exceptions, source and checks. |
| entries | Nonempty list in review order. Use a stable lowercase id starting with a letter. Digits, underscores and hyphens may follow. |
| kind, stage, question | Role, map position label and the decision the owner can answer. |
| current, pick, options | Current and suggested names must each occur in options. Include at least two distinct options, each with name, term, preview and an optional warning. A preview is plain text. |
| reason, example, trade | Your assessment and why it matters, useful clues alongside a concrete distinguishing case, the downside and when to revisit. |
| flow, refs | Nonempty lists of caller steps and evidence locations, including the relevant check. |
| hold | Optional explanation. Any alternative to current stays on hold, even on import. |

An optional top-level generator targets one entry by id. Supply an optional label, verbs, roles, reserved names and templates keyed by filename. Use a PascalCase operation beginning with an allowed verb and an uppercase subject, up to 64 ASCII letters or digits. Omit role suffixes. An optional suffixes list excludes additional endings without generating more roles. Exclude the current operation from reserved names. The preview replaces the literal current stem in keys and text. It cannot resolve symbols, compile code or prove a rename safe.

The builder binds decisions to the revision and a digest of the entire input. Keep entry order and property order stable when refreshing. Sessions contain version, hash, head and a decisions object keyed by id. Each value has a choice string, feedback string and approved boolean. A note without a selection uses an empty choice and false. The digest detects staleness and does not authenticate the reviewer.

For drift, pass an object mapping stable ids to observed names. Include every approved id, changed names and unplanned additions. An omitted approved id counts as missing. Use evidence from the diff, never a copy of suggestions. The baselineRefs field links the original review evidence. Verify the observation against the actual diff. Exit 0 means the supplied comparisons agree, 1 means invalid or stale input, and 2 means drift. Missing evidence outside the supplied comparison remains unverified.
