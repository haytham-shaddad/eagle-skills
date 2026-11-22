---
name: principle-release-type
description: "Apply when a plan or a review finding depends on who can reach the release: whether it is a Preview or GA, what a Preview relaxes, what always reaches beyond one, and what a GA gate is."
user-invocable: false
---

# Release type

- **Preview.** The owner declares it, for a purpose that may be discarded or redone, such as a demo, a proof of concept, or an MVP. It is the owner's business decision and needs no code gate.
- **GA.** Any other release. A release that nobody declared is GA.
- **Find it first.** Take the release type from the owner's statement or the work item before planning or triage starts.
- **Three Preview facts.** Record each with its source: the audience that can reach the Preview, the data it can read or write, and how other users and other data stay out, either a gate in code or deployment or the owner's decision alone.
- **Beyond the Preview.** A leaked secret, a hang that starves a shared host or pool, and a write to a shared store always reach beyond a Preview's own audience and data.
- **Who runs, not who reads.** Release type governs who can run the code. Merged code is read as an example whoever can run it, so release type changes no cost of change and excuses no bad example.
- **GA gate.** Work that a Preview defers and that is owed before GA, not accepted for GA. Its assumption is the three Preview facts. It reopens when a change removes or weakens what keeps other users out, when the audience or the data widens, or when the owner declares GA.
- **A Preview blocker stays a blocker** until the owner explicitly accepts it. `earn-its-hold` decides what that acceptance makes it.
