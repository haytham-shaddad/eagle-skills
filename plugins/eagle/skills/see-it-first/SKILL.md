---
name: see-it-first
description: "Preview a screen or component before implementation. Use for mockups, UI prototypes, or comparisons of layouts, themes, and component libraries in the app's own styles."
---

# See it first

Show up to three static options for one decision. Recommend one and let the user choose. Change no app files. For behavior such as keyboard navigation or validation timing, offer a real-framework prototype and stop.

Use Claude's private Design canvas and follow its instructions. Elsewhere, use throwaway pages from the `pstack:poteto-mode` Prototype playbook. **Get approval before uploading app files** unless it was already granted. Flag missing or stale compiled files and ask before running a build that writes into the app.

## Match the app

Follow the repository's design documents and installed design skill. Name the screen, its states, and the choice. If no choice was given, propose one and proceed. Cite the required theme and direction combinations, flag assumptions, and write "none stated" where nothing is stated.

- Load compiled stylesheets unchanged, in host-page order. Record their paths, order, and upload date. Resolve every `url(` font and image. Rewrite URLs only in copies. Keep the app's tokens and rules intact.
- Reproduce the full theme switch, including classes, attributes, and stylesheets. Override a changed token under every selector where the app sets it. For an absent library, pin its published CSS and mark it "not installed".
- Label each component by source. Prefer captured markup for the installed version, then published rendering docs, then a marked guess. Strip fixed variants such as `dir="ltr"`, IDs, and event attributes.
- Scoped styles need the generated bundle and captured scope attributes. Without them, use app tokens and disclose the missing styles. Mark custom parts "not library markup".

## Show the choice

Title each option by what differs. Use the same realistic data and states in every option, with real labels translated for each required direction. Prefer observed data cases. Label each case observed, with its source, or constructed. Give each option one artboard per variant. Import the same page and vary only theme, language, or state.

Share the link. Ask the user to compare the app bar, primary button, and input against the app in every theme and direction. Include the stylesheet and markup sources, limits on behavior, data, and accessibility, and implementation costs by library component, custom CSS, and token change. Use `principle-decision-ownership` for open choices.

Once the user picks, record the choice and link with the project's design decisions. Offer implementation separately, unless an approved work item already covers it. Use real components when approved. Never paste the mockup into the app.

[Read before changing a rule](references/grounding.md).
