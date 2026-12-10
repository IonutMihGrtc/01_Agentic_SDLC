# Challenge 4 - Run and extend test coverage, and review code

**[Home](../README.md)** - [Previous Challenge](challenge-03.md)

## Goal

Bring the testing and review of the application up to Octocat standards by running the existing tests, extending coverage, and performing an agent-assisted code review. The mindset shift is from "does it work?" to "can I trust it?".

## Actions

* **Run the existing tests** — Follow the [local test guide](../src/docs/build.md#run-the-existing-tests): run `npm run test -- --run` in `src/api-ts`, then the existing Playwright suite in `src/frontend` against your running local servers. Record the baseline result, including any failures.
* **Find the gaps** — Use Copilot to identify untested code paths, especially around the new cart and backlog features.
* **Extend coverage** — Add API/repository tests and extend existing Playwright flows for critical UI paths. Include edge cases and error handling; the current frontend test script does not run component tests.
* **Review the code** — In the same local Copilot app session, ask the agent to review recent changes for correctness, security, and data integrity. Inspect the local **Changes** view; no GitHub pull request or hosted review is required.
* **Fix what you find** — Address issues surfaced by the tests and review, prioritising security and correctness over style.

### Short prompts

In the same session, start with:

```text
Run both existing test suites and add tests for gaps in our new features.
```

Inspect the new tests and results, then ask:

```text
Review our changes for correctness, security, and data integrity. Fix the findings.
```

Review the fixes and rerun both suites before marking the challenge complete.

## Success criteria

* Existing API and frontend test suites pass.
* New tests meaningfully increase coverage of the recent features and exercise edge cases and error handling.
* A code review has been performed and actionable findings addressed.

Record baseline or environment failures with the exact command and error. An unresolved failure means validation is incomplete, not successful; resolve it and rerun the suites before marking the challenge complete.

> Repo rule: only run linters, builds, and tests that **already exist** in the repo — no new test frameworks mid-hack.

This is the final challenge in this four-challenge workshop. Keep wanted changes outside any temporary session worktree before deleting or archiving the session. Do not push or create a pull request. Return to the [workshop overview](../README.md) when complete.

### Optional stretch — model selection & context budgeting

* **Compare models** — If your confirmed access already includes multiple models, generate tests once in **Auto** mode (if available) and once with an **explicitly selected model**. Use only models included in your confirmed access; ask an organizer if blocked instead of buying access. Otherwise compare two prompts with the current model.
* **Set a context budget** — Before prompting, decide a budget (max number of files, max reference length per file) and stick to it.
* **Note the trade-off** — Capture how the budget affected quality vs. noise in the generated tests.

## Learning resources

* [Working with Copilot app sessions and local changes](https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions)
* [Writing tests with GitHub Copilot](https://docs.github.com/en/copilot/using-github-copilot/guides-on-using-github-copilot/writing-tests-with-github-copilot)
* [Changing the AI model for Copilot Chat](https://docs.github.com/en/copilot/using-github-copilot/ai-models/changing-the-ai-model-for-copilot-chat)
