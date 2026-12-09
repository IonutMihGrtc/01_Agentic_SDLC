# Walkthrough Challenge 4 - Testing & review

**[Home](../../README.md)** - [Previous Challenge Solution](../challenge-03/solution-03.md)

Duration: 30 minutes

## Prerequisites

Complete [Challenge 3](../challenge-03/solution-03.md). Know the exact test commands for your API track and the frontend.

## Approach

Focus tests on the **cart and backlog features you just built** — not the whole app. Push for quality of tests (edge cases, error handling) over raw count.

Suggested pacing:

```
Run existing tests (baseline green)      ~5 min
Find the gaps with Copilot               ~5 min
Extend coverage (API + browser flows)   ~12 min
Agent-assisted review                    ~5 min
Fix findings                             ~3 min
```

### Task 1: Establish a green baseline

- Run the [existing API and frontend commands](../../src/docs/build.md#run-the-existing-tests) in your local session. The frontend command runs Playwright Chromium, not component tests. Keep both local servers running and disable automatic Make startup as documented.
- If the baseline fails, record the command and error, then check runtimes, ports, dependencies, and browser installation. Distinguish environment failures from application failures; do not switch to Codespaces or hide a failing test.

### Task 2: Find the gaps

- Ask Copilot to identify untested code paths in the cart and backlog features you added.

### Task 3: Extend coverage

- 🔑 **Generate tests from the existing types and interfaces** so they stay accurate and compile.
- Prompt explicitly for **edge cases and error handling** — not just happy paths.
- Repo rule: only use test frameworks that **already exist** in the repo.

### Task 4: Agent-assisted review

- Ask the Copilot app's agent to review the local diff and inspect **Changes** yourself. No hosted review, Git push, or pull request is needed.
- Triage findings by the escalation order: **security / data integrity → correctness → performance → maintainability → style.** Fix the top; note the rest. Don't drown in nits.

### Task 5: Fix findings

- Address the security/correctness issues surfaced by tests and review; confirm the suites are green again.
- Both existing API and frontend suites must pass before marking the challenge complete. Keep the command and error for any unresolved baseline or environment failure, and report validation as incomplete until it is resolved and the suites pass.

## Optional stretch — model selection & context budgeting

- **Compare models** - Only if confirmed access already includes them, compare Auto (if available) and an explicitly selected model. Otherwise compare prompts with the current model. Ask an organizer if blocked instead of buying access.
- **Set a context budget** — decide a max number of files and max reference length per file before prompting, and stick to it.
- **Note the trade-off** — capture how the budget affected quality vs. noise. The reflection is the deliverable.

You successfully completed challenge 4! 🚀🚀🚀

This is the final walkthrough in the four-challenge workshop. Save wanted changes outside a temporary session worktree before deleting or archiving it. Return to the [workshop overview](../../README.md).
