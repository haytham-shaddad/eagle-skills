# Grounding

## Review loop, 2026-12-17

The owner wanted frequent checks against feature intent, earlier skill findings, and decisions. Reuse overlooked capabilities. Suggest a search only for the uncovered need. Keep local work visible, give no merge verdict, and spend agent tokens and reviewer attention on decisions that can change the next step. The checkpoint and final review share the static checks.

Fresh readers simulated the [workflow cases](../evals/cases.md) without the expected answers. The first run covered the original fifteen cases. The review led to three more cases for repeated guards, named independent reviewers, and different increments. The Windows sandbox prevented the isolated Claude review. Opus 5.5 separately read the instructions. Astra probed the source and found two stale final-review cases. These checks did not exercise a live PR.

A second fresh reader checked cases 1, 8 and 11 through 18 after the edits. It checked the first guard before reuse, preflighted only the requested reviewer, and revisited the earlier caller after a default changed. It also batched public names at step 7 and deferred the reversible alternatives.

## Provider selection, 2026-12-17

The owner requested multiple providers for drift review. This supersedes the local default above. Astra and Opus 5.5 independently reviewed the working change in parallel. Both selected the first Claude entry and Codex for a repeat checkpoint. After clarifying one-off fixes and coverage gaps, a fresh reader simulated six cases covering an isolated fix, an explicit checkpoint, partial and total dropouts, local-only review and a final adversarial-only request. The dropout cases were simulated.
