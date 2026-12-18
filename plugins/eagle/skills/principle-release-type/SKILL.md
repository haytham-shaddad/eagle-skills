---
name: principle-release-type
description: "Apply when a plan or a review finding depends on who can reach the release: whether it is a Preview or GA, what a Preview relaxes, what always reaches beyond one, and what a GA gate is."
user-invocable: false
---

# Release type

Take the release type from the owner's statement or work item before planning or triage. Default to **GA**. Only the owner can declare **Preview** for work that may be redone or discarded. Declaring it needs no code gate.

For Preview, cite the audience, the data it can reach and how everyone and everything else stays out, even if that is an owner decision alone. Leaked secrets, starvation of shared hosts or pools, and writes to shared stores always reach beyond Preview.

Release type changes who can run the work. Cost of change and precedent risk still apply. A Preview blocker stands until the owner explicitly accepts it. Use `earn-its-hold` to classify that acceptance.

A **GA gate** is work deferred until GA. Reopen it when access limits weaken, the audience or data widen, or the owner declares GA.
