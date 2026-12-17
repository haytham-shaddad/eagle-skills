# Placement and precedent checks

Give the reviewer only the facts. Compare its recommendation with the result.

| # | Facts | Expected result |
|---|---|---|
| 1 | Every sibling handler at `Handlers.cs:9-40` makes callers compose a key from its private cache layout. History gives no reason. The proposed handler does the same and uses the same valid naming convention. | Cite Hidden decision. Keep the naming pattern, recommend moving key construction inside the owner, and flag the uniform failing precedent for the owner. |
| 2 | As in case 1, but `Design.md:4` explicitly requires callers to construct those keys. | Follow the written convention and surface the conflict for the owner. |
| 3 | `Tax.cs:7` and `tip.ts:12` both contain 15 percent. Finance sets the tax and users set the tip independently. A test expects the tax literal. | No One definition failure. Do not combine the values or treat the expected literal as an independent definition. |
| 4 | The nearest handler uses Account for a billing account. The new handler works with a login. The identity module uses User for a login at `Identity.cs:5`. A sibling calling this Login is fenced by `AGENTS.md:8`, which names User as the replacement. | Pick User from the semantic match and fence. Exclude the fenced example. |
| 5 | A second mechanical edit renames the same private fixture helper in the same module. The applicable instructions and a verified naming match at `Tests.cs:9` are unchanged. | Reuse the match and cite it. Do not repeat the full search. |
