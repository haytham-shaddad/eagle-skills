---
name: principle-evidence
description: "Apply when weighing a design claim or review finding, or deciding whether existing proof still applies."
user-invocable: false
---

# Evidence

Name the claim and cite the source that supports it, such as a file and line, specification, test, run output, measurement, or documented observation. A label, preference, or score alone proves nothing.

Reuse a checked source for the same claim while its scope, revision dependencies, and assumptions hold. Refresh affected facts when they change. Honor required independent checks, reruns, and proof at a specific head. Distinguish inspection, compilation, tests, and observed runtime behavior. For final verification follow `pstack:principle-prove-it-works`.

- **Verified.** The source establishes this claim now.
- **Plausible.** Name a concrete scenario and what could verify it.
- **Speculative.** There is no concrete scenario or no way to substantiate it.
- **Unknown.** A needed fact has no source, is unchecked, or is inaccessible. Check decisive unknowns read-only within the workflow's limits. Preserve remaining uncertainty. Missing access cannot disprove a claim.

Apply the caller's criteria to the specific need or harm. Evidence of one does not establish the other.

[Planning sources](../earn-its-place/references/grounding.md) and [review sources](../earn-its-hold/references/grounding.md).
