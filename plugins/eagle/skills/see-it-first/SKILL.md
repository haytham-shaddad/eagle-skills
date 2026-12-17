---
name: see-it-first
description: "Shows a screen before it is built, on Claude's Design canvas: up to three look-and-feel options that load the app's own compiled styles and use its component library's real markup, each in every theme and text direction the product requires. Use before building or changing a screen, page, or component, when asked for a mockup, a UI prototype, or look-and-feel options, and to compare themes or component libraries on a real screen. Changes no app file and does not choose the option."
---

# See it first

The user decides on a look better from a page than from a description. This skill shows a screen in the app's own design language and component library before the real screen is built, so that the user can compare options and choose one.

The options are for one decision. They are not the implementation, and they change no file of the app. The skill recommends an option and does not choose it.

The options go on a Design canvas, which is the Artifact type named "Design". Its own instructions arrive when you create the canvas. They hold the file format and the order of work, so follow them. This skill holds what they leave open for a screen of an existing app. On a host without a Design canvas, apply the same steps to the throwaway pages of the Prototype playbook in `pstack:poteto-mode`.

For how each option should look, follow the repository's design documents, and the installed design skill, such as `impeccable`, when there is one.

A static page cannot show how the real components behave, such as keyboard use, validation timing, or scrolling through many rows. For such a question, offer a prototype in the real framework and do not start it.

Run steps 1 to 6 in order.

## 1. Name the decision and the required variants

Name the screen, the states that matter, and the one choice that is open: a layout, a density, a component, theme values, or a library. When the request names no choice, propose the choice that the options will differ in, and go on.

Read the repository's instructions and its design documents. List the required themes, text directions and combinations. When the source lists dimensions separately, label any assumed combinations.

Done when the choice and the variants are written, and each variant cites its source or says "none stated".

## 2. Ask before you upload the app's files

The canvas is a private page in the user's Claude account. Step 3 uploads the app's compiled styles, fonts, and images to it. Ask once, unless the user already approved it.

Done when the user approved the upload.

## 3. Upload the app's own styles

Find the page that hosts the app and the stylesheets it loads, in its order. Upload the compiled files as they are, and link them in that order. Do not retype a token or copy rules into a new stylesheet.

- **Stale or missing files.** A build writes into the app's folders. When a compiled file is missing or older than its source, say so and ask before you run the repository's build.
- **Themes.** Find how the app switches theme: an attribute or class, a different stylesheet, or both. Reproduce all of it.
- **Assets.** Search the stylesheets for `url(` references to fonts and images. Upload each one. Point a copy of the stylesheet at the uploaded file, and leave the app's file unchanged.
- **Scoped styles.** Some frameworks tie a component's styles to an attribute that only rendered markup carries. Those styles reach the page only when you upload the generated bundle and use captured markup with that attribute. Otherwise write the part with the app's tokens, and say in step 6 that it does not use the component's own styles.
- **A library that is not installed.** Upload its published stylesheet at a pinned version, and mark the option "not installed".

Write down the date of the upload. The uploaded files are a copy and do not follow later changes to the app.

Done when each stylesheet is listed with its source path and its place in the order, and every `url(` reference resolves to an uploaded file.

## 4. Take markup from a real source

A component library renders markup that its theme expects, and the markup changes between versions. For each library component, use the first source that has it:

1. **Captured.** The markup that the component renders in the running app, or in a capture that the repository's notes hold, for the installed version. Remove what the capture fixed for one variant, such as `dir="ltr"`, and remove ids and event attributes.
2. **Published.** The library's own documentation of the rendering for the installed version.
3. **Written by hand.** Mark it as a guess.

Write a part that the library does not have, such as a new layout, with the app's tokens. Mark it "not library markup".

Done when every part of the page has one of the four marks.

## 5. Build the options

- Build at most three options. They differ in the choice from step 1, and each artboard's title says what differs.
- Give every option the same content: real labels, realistic data, and the states from step 1. Write it in each language whose direction is a required variant.
- Make one artboard for each option in each required variant. A variant artboard imports the option's page and changes only the theme, the language, or the state.
- An option that changes token values sets them under every selector where the app sets them, for example the base rule and the dark rule.

Done when every option has an artboard for every required variant.

## 6. Hand it over

You may not be able to open the canvas yourself. Give the user:

- **The link,** and what to compare with the app on each artboard: the app bar, one primary button, and one input, in each theme and direction.
- **What is real.** The styles each option loads, the mark of each part from step 4, and what the page does not show, such as the library's behavior, real data, and the accessibility of the real components.
- **What each option costs to build.** The components that exist in the library, the custom styles the option needs, and the tokens it changes.
- **The open choices,** in the table from `principle-decision-ownership`.

When the user picks an option, record the choice and the link where the repository keeps design decisions. Then offer the build as a separate step, and do not start it. The real screen uses the library's components. Do not paste the prototype's markup into the app.

Done when the link, the marks, the costs, and the table are in the reply.

## Grounding

`references/grounding.md` maps each rule to its source. Read it before you change a rule.
