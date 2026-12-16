# reengineering-legacy: ledger

Merged from the two lane ledgers. A document counts as read in full when either lane read it in full. Every Codex status was checked against the command_execution events in receipt-codex.json.stdout. The Claude statuses were checked against its transcript for the short documents, 014, and 021. Its other chapter rows are its own report. The Codex ledger said read in full for all 20 body documents. Its commands never opened 10 of them, so those are corrected below. The Claude lane read the short documents through cut -c1-500, which cuts lines over 500 characters. That matters only for 006, 007, and 008.

| Document | Title | Words | Merged | Claude lane | Codex lane |
|---|---|---|---|---|---|
| 002 | Re-Engineering Legacy Software | 9 | read in full | read in full | read in part: search hits only (ledger says read in full; no command opened the file) |
| 006 | Preface | 366 | read in part | read in part: the first 500 characters of each line (line 6 has 643) | read in part: search hits only (ledger says read in full; no command opened the file) |
| 007 | Acknowledgments | 379 | read in part | read in part: the first 500 characters of each line (line 8 has 608) | read in part: search hits only (ledger says read in full; no command opened the file) |
| 008 | About this Book | 1307 | read in part | read in part: s008.1, s008.2 | read in part: search hits only (ledger says read in full; no command opened the file) |
| 009 | Part 1. Getting started | 180 | read in full | read in full | read in part: search hits only (ledger says read in full; no command opened the file) |
| 010 | Chapter 1. Understanding the challenges of legacy projects | 5547 | read in full | read in part: s010.9 to s010.13, and search hits | read in full |
| 011 | Chapter 2. Finding your starting point | 9652 | read in full | read in part: s011.2 to s011.5, s011.11, s011.32, s011.36 to s011.53, and search hits | read in full |
| 012 | Part 2. Refactoring to improve the codebase | 229 | read in full | read in full | read in part: search hits only (ledger says read in full; no command opened the file) |
| 013 | Chapter 3. Preparing to refactor | 8798 | read in full | read in part: s013.4, s013.5, s013.20, s013.25, s013.30, s013.31, s013.35 to s013.37, and search hits | read in full |
| 014 | Chapter 4. Refactoring | 10419 | read in full | read in part: lines 1 to 290 of 293 | read in full |
| 015 | Chapter 5. Re-architecting | 9852 | read in full | read in part: s015.1 to s015.17, s015.24, s015.33, s015.34, and search hits | read in full |
| 016 | Chapter 6. The Big Rewrite | 6325 | read in full | read in part: s016.6, s016.9 to s016.14, and search hits | read in full |
| 017 | Part 3. Beyond refactoring—improving project workflow and infrastructure | 189 | read in full | read in full | read in part: search hits only (ledger says read in full; no command opened the file) |
| 018 | Chapter 7. Automating the development environment | 5428 | read in full | read in part: headings and search hits | read in full |
| 019 | Chapter 8. Extending automation to test, staging, and production environments | 5543 | read in full | read in part: headings and search hits | read in full |
| 020 | Chapter 9. Modernizing the development, building, and deployment of legacy software | 5100 | read in full | read in part: headings and search hits | read in full |
| 021 | Chapter 10. Stop writing legacy code! | 3996 | read in full | read in part: lines 13 to 95 of 98, and lines 1 to 12 cut at 400 characters | read in full |
| 023 | List of Figures | 559 | read in full | read in full | read in part: search hits only (ledger says read in full; no command opened the file) |
| 024 | List of Tables | 60 | read in full | read in full | read in part: search hits only (ledger says read in full; no command opened the file) |
| 025 | List of Listings | 190 | read in full | read in full | read in part: search hits only (ledger says read in full; no command opened the file) |

Body documents that neither lane read in full: 006, 007, 008 (Preface, Acknowledgments, About this Book). All three are front matter with no design content in the parts read.

Codex caveat: the receipt shows the full output of each Get-Content command. It cannot show whether Codex truncated a long output before the model read it.

## Left out by the Claude lane

- Left out: ch 4, 4.1.2 {#s014.4}, marking a class final when a comment says not to extend it, because the book only asks the question.
- Left out: ch 4, 4.1.2 {#s014.4}, a comment to explain the isStable flag, because it is about comments, not about a type, a function, or a name.
- Left out: ch 4, 4.3.1 {#s014.35}, wrapping a static call in an interface (PlayerUpdater), because it is a technique given only as a step.
- Left out: ch 1, 1.2.2 {#s010.12}, authorization checks spread as if statements, because the book shows the problem and states no rule.
- Left out: ch 5, 5.2.4 {#s015.14}, the ReportEngineHelper interface tolerated as a means to an end, because it is a project decision, not a rule.
- Left out: ch 6, 6.2 {#s016.6}, avoid emulating the design of the existing code, because it is process advice for a rewrite.
- Left out: ch 4, 4.2.6 {#s014.31}, logic-less template languages, because it is a tooling choice.
- Left out: ch 5, 5.3.6 {#s015.34}, breaking API changes avoided at all costs, because it is about service APIs and release practice, not a type or a function.
- Left out: ch 4, 4.2.3 {#s014.27}, the "billion-dollar mistake" on null, because it is account: Tony Hoare.
- Left out: ch 10, 10.5 {#s021.11}, the Model T analogy for replaceable components, because it is account: Chad Fowler.

## Left out by the Codex lane

- Left out: ch 1, “Poorly documented” {#s010.7}, the changed meaning of zero illustrates outdated documentation without prescribing a parameter convention.
- Left out: ch 1, “Some untestable code” {#s010.11}, the cache directory and system property illustrate testing difficulties without specifying a replacement configuration interface.
- Left out: ch 1, “Inflexible code” {#s010.12}, scattered authorization checks illustrate a problem without an explicit rule for assigning the responsibility to a type or method.
- Left out: ch 2, “An example FindBugs analysis result” {#s011.36}, always including a default case is a control-flow convention outside the specified function aspects.
- Left out: ch 2, “Cyclomatic Complexity” {#s011.48}, Birchall associates more paths with harder maintenance but gives no threshold or rule for splitting a method.
- Left out: ch 2, “PMD is noisy by default” {#s011.50} and “Checkstyle” {#s011.53}, final parameters and maximum method length are configurable tool rules without an endorsed design threshold.
- Left out: ch 3, “Pick your fights” {#s013.20}, splitting long methods is classified by refactoring difficulty without a rule for how far to split.
- Left out: ch 3, “Testability” {#s013.31}, Birchall acknowledges debate over how much testing should influence design without settling it.
- Left out: ch 4, “Separate refactoring from other work” {#s014.4}, the possible comment about `isStable` does not establish a naming rule.
- Left out: ch 4, “Stale code” {#s014.16} through “Automating expiry checks using macros” {#s014.22}, deletion and expiry checks concern code maintenance without a distinct rule for designing a type, signature, or name.
- Left out: ch 4, “Tests that don’t test anything” {#s014.24}, replacing `BoundedQueue` with a library implementation is a specific replacement recommendation without a rule about the design of the queue type.
- Left out: ch 4, “A glut of nulls” {#s014.27}, Tony Hoare’s “billion-dollar mistake” is an attributed assessment without a specific design rule.
- Left out: ch 4, “Our plan for refactoring the BannerAdChooser class using the Chain of Responsibility and Decorator patterns” {#s014.30}, the factory, decorator order, and null result on exhausting the chain are implementation steps without separate recommendations.
- Left out: ch 4, “Beware the Util” {#s014.36}, the favorable remarks about `Battle` exposing its internal state describe a useful test observation without recommending that classes expose their state generally.
- Left out: ch 5, “Defining modules and interfaces” {#s015.10} and figure 5.2 {#s015.11}, the one-sentence purpose test explicitly governs components and packages rather than individual classes.
- Left out: ch 5, “Spinning out the modules” {#s015.14}, `ReportEngineHelper` is a temporary compromise caused by coupling, without a general rule for helper parameters.
- Left out: ch 5, “Technical benefits and challenges” {#s015.31}, omitting the recommendations panel on service failure illustrates graceful degradation without specifying how a function reports the failure.
- Left out: ch 6, “Plan for the day you gain control of the DB” {#s016.13}, marking workaround methods is a migration tracking practice.
- Left out: ch 10, “Small is beautiful” {#s021.11}, Birchall’s rewrite-time criterion and Chad Fowler’s automobile analogy concern replaceable software components without a size rule for individual types or functions.
