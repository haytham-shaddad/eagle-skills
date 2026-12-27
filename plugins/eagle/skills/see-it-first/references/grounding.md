# Grounding

Where each rule of `see-it-first` comes from. Read this before you change a rule.

Researched 2026-11-22. **[checked]** means the source was read and the claim is in it. **[run]** means a command or a real use showed it. **[own]** means the owner's request or this skill's own rule. The three records below are in the owner's working notes, not in this repository.

Three records hold the evidence:

- **Survey:** `see-it-first/wheels.md`.
- **Review:** `see-it-first/interrogate/report.md`. Two adversaries, Opus and GPT-6.2 Sol, tested the first draft, which built plain pages on pstack's Prototype playbook. Nine findings reproduced. The numbers below are that report's.
- **Trial:** `chat-test-redesign/README.md`. Two options for a chat test page on a Design canvas, each in light, dark, and Arabic right-to-left. The owner looked at the canvas and confirmed that it shows the app's look. The agent could not open it.

| Skill section | Rule | Source |
|---|---|---|
| Intro | Show the screen before it is built, in the app's own design language and library. | Owner, 2026-11-22: "generates prototype HTML+CSS+JS pages based on the design language and libraries of the repo and app" and "I want to see actual static pages with the target look and feel options first" [checked] |
| Intro | The options go on a Design canvas. | Owner, 2026-11-22: "Am I reinventing the wheel?", then "Yes, trial it", then "Yes" to whether the canvas shows the app's look [checked]. The survey found the workflow in four existing tools [checked] |
| Intro | The canvas's own instructions hold the format and the order of work. | The Design type's instructions, received when the canvas was created [checked]. The first draft repeated three rules of the tool it built on: review finding 8 [run] |
| Intro | Without a canvas, use the Prototype playbook's pages. | `poteto-mode/playbooks/prototype.md`, pstack 1.21.0 [checked]. This path was not tried with the present rules [own] |
| Intro | Design documents and the installed design skill decide the look. | `impeccable/SKILL.md` loads `PRODUCT.md` and `DESIGN.md` [checked] |
| Intro | Offer a real-framework prototype for behavior; do not start it. | `principle-decision-ownership` [checked]. `vibe-it-fast` intro [checked] |
| 1. Choice | Propose the choice when the request names none. | Review finding 7: a request with no named choice stopped the first draft before its other rules [run] |
| 1. Variants | Required themes and directions come from the product's documents. | First case: `PRODUCT.md:20,22,52` [checked] |
| 2. Ask | Ask before uploading the app's files. | [own]: the upload sends the app's files to a service outside the repository. Trial: the owner was asked and approved [run] |
| 3. Order | Upload the compiled files and link them in the host page's order. | Trial: three stylesheets of the first app, the largest 1.2 MB, uploaded and linked; the owner confirmed the look [run]. `Components/App.razor:11-17` [checked] |
| 3. Stale files | Ask before running the build. | Review finding 2: the first app's build command writes into both app projects [run] |
| 3. Themes | Reproduce the whole theme switch. | Review finding 6: with the dark attribute and the light theme file, the primary color matched and the hover background did not [run] |
| 3. Assets | Upload each `url(` asset and point a copy of the stylesheet at it. | Review finding 4: `url("/images/header-bg.png")` failed outside the app [run]. Trial: the copy of `app.css` points at the uploaded image [run] |
| 3. Scoped styles | They need the generated bundle and captured markup; otherwise use tokens and mark the part. | Review finding 1: markup from source did not get the component's styles, and a one-value check still passed [run] |
| 3. Not installed | Pinned published stylesheet, marked. | [own] |
| 3. Date | The upload is a copy. | Trial [run] |
| 4. Sources | Captured, then published, then a marked guess. | Installed Telerik 16.0.0 renders a primary button as `k-button k-button-md k-button-primary`, without a fill-mode class: a capture of the running app, `ag-ui-composer-extraction/rendered-composer.html` in the owner's working notes [checked] |
| 4. Capture cleanup | Remove `dir="ltr"`, ids, and event attributes. | Review finding 3: 16 `dir="ltr"` attributes in a capture kept the grid left-to-right inside a right-to-left page [run] |
| 4. Not library markup | New parts use the app's tokens and are marked. | Trial: the transcript, the state chip, and the cards [run] |
| 5. Three options | At most three, one difference. | `vibe-it-fast` step 2 [checked]. `impeccable/reference/visualize.md:11` [checked] |
| 5. Data cases | Prefer observed data cases, and label each one observed, with its source, or constructed. | PBI 13346 session, 2026-12-24: see [observed data cases](#observed-data-cases-2026-12-24) [reported] |
| 5. Variant artboards | One artboard for each option in each variant. | Trial: the dark stylesheet is linked per artboard, so a theme cannot be a switch inside one artboard [run] |
| 5. Token options | Set changed tokens under every selector where the app sets them. | Review finding 5: a rule under `:root` alone changed the light theme and left the dark theme unchanged [run] |
| 6. The user looks | Name what to compare; the agent may not be able to open the canvas. | Trial: the browser pane was not signed in [run]. The Design type's instructions say not to verify unless asked [checked] |
| 6. What is real, cost | Marks and the cost of each option. | `vibe-it-fast` step 3 [checked]. haytham-mode: "Present consequential alternatives with their costs" [checked] |
| 6. Table | Numbered table with lettered options. | `principle-decision-ownership` [checked] |
| 6. After the choice | Record it, offer the build, do not start it. | A reviewer read the first draft's sentence as permission to build [reported]. `principle-decision-ownership` [checked] |

Set aside on 2026-11-22:

- The first draft's form, plain pages with a script that inlines styles. The canvas takes uploads, so nothing is inlined.
- Kendo UI for jQuery as a markup source. It renders for the same themes, but it needs a license key, and the canvas loads no outside scripts. Whether the owner's license covers it is unknown.
- Telerik's Agentic UI Generator. It builds real pages in the app, after the look is chosen. Not installed.

The original author ran the trial before the rewrite. See the [blind runs after the rewrite](../../workshop-mode/references/grounding.md#shared-principles-2026-12-16).

## Review checks, 2026-12-16

The review asked to preserve the original product note alongside the explicit variants. In blind cases 1–8 the reader waited for upload and build approval when required. It produced six planned artboards in case 2 and labeled the eight in case 8 as an assumption. A second reader also assumed eight from the original note. No build or upload ran.

## Observed data cases, 2026-12-24

A reflect pass at the end of the PBI 13346 session (voice analytics, PRs !2833 and !2869 in the product repository) proposed this rule, and Haytham approved sending it here. A preview compared KPI card labels across four data cases. One card built by hand was first labeled "actual", and only a recheck against the session logs caught it. Separately, a review finding that a currency or period text column could replace the measure name on the card was argued from made-up cases. Rendering the real query results showed that every observed single-row result had only name columns, which reversed the recommendation from "fix" to "keep". Both incidents are reported in the session's reflect findings, not in this repository.

"Show the choice" now says to prefer observed data cases and label each case observed, with its source, or constructed. Markup already had a source label; data had none. Case 9 tests it, and case 3 is its control. Two fresh Opus 5.5 readers on the old text gave partial answers: both showed only the three logged cases and called nothing actual, but neither put a provenance label on the cases. Two readers on the new text labeled the three cases observed from the session logs and the currency case constructed. Case 3 matched for the three readers who ran it. The review half of the incident, a finding argued from made-up cases, belongs to `principle-evidence`, whose Plausible class already asks for a way to check; no text changed there.

## Part of an approved item, 2026-12-25

`workshop-mode` now shows options in its Design stage without a request, so the last step no longer offers the build when an approved work item already covers it. Case 7 matched for Opus 5.5, Sonnet 5.6 and GPT-6.3 Astra on a draft that said "unless the owner already asked for the change to be built". Two of them wondered whether "before we build the page" was such a request, so the text names an approved work item instead. On that final text the reviewer ran case 7 and `workshop-mode` case 99 with Sonnet 5.6 and GPT-6.3 Astra, one run each, and all four matched. See the [record](../../workshop-mode/references/grounding.md#screen-layouts-in-design-2026-12-25).
