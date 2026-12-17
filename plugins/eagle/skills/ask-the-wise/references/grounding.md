# Grounding

## Author advice, 2026-12-17

The owner requested a consolidated recommendation, kept both skills, chose `ask-the-wise` for `pave-the-road`, and reserved `ask-the-gang` for explicit invocation.

| Rule | Source |
|---|---|
| Collect consequential questions after convergence, consult once, and reuse answers | [Earlier consultation decision](../../ask-the-gang/references/grounding.md#review-loop-2026-12-17) and [workflow cases 12 and 13](../../drift-review/evals/cases.md). The [consultation rule](when-to-consult.md) now belongs here. |
| Check the pattern, its required parts, and the effects on callers | [Comparison rules](../../ask-the-gang/references/grounding.md#rules) for scope, objections, splits, missing facts, and distinct edits. |
| Combine advice by decision and keep the exceptions | The approved approach used the retry flag from [comparison case 16](../../ask-the-gang/evals/cases.md). The [decision guide](decisions.md) groups existing position IDs by question. The grouping is our interpretation. |
| Use one corpus and preserve attribution | [Position sources and builder](../../ask-the-gang/references/grounding.md#where-the-positions-live) and [shared lookup](../../ask-the-gang/references/find-positions.md). Resolve each new guide ID with `--ids` and check the source before changing a grouping. |
| Prefer repository evidence and leave decisions with the caller | [Follow precedent](../../principle-follow-precedent/SKILL.md), [decision ownership](../../principle-decision-ownership/SKILL.md), [planning outcomes](../../earn-its-place/SKILL.md), and [review evidence](../../earn-its-hold/SKILL.md). |

Run the [advice and routing cases](../evals/cases.md) after a change. Recheck the comparison when shared search instructions change.

## Validation

Fresh readers ran the 22 existing scenarios as concise advice, with the expected answers withheld. They reused evidence for identical inputs. The checks covered decisions, alternatives, and attribution. A question naming a single author covered only that author.

The first runs left one filter parameter unexplained in case 2, omitted scope exclusions in case 8, and omitted the requested names in case 15. After clarification, a new reader addressed the full filter, named the excluded parts, and accounted for all 16 authors by recommendation. Fresh runs of 6, 7, and 18 checked extraction, shared state, naming, and repository precedence. The explicit comparison ran separately on cases 4, 10, and 16. Each row accounted for all 16 authors.

A separate reader simulated A through H and checkpoint cases 12 and 13. Planning consulted once, review reused the evidence, and only D selected the full comparison. A further run used `rg` for H, 2, and 20 and simulated unavailable tools for G. The host policies were checked as configuration. These runs did not install the plugin or test dispatch inside either app.

A clean rebuild reproduced the index and all 1,036 positions after line-ending normalization. ID lookups from the new skill's directory returned the original authors, aspects, texts, and sources. The guide's 13 groups of terms and IDs each fit the search limit when run separately.
