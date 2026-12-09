# Walkthrough Challenge 1 - Dev environment & repo overview

**[Home](../../README.md)** - [Next Challenge Solution](../challenge-02/solution-02.md)

Duration: 30 minutes

## Prerequisites

Please ensure you have satisfied the [prerequisites](../../README.md#prerequisites) before continuing.

## Approach

The aim is to establish a working local baseline before building features. Follow the exact [Challenge 1 setup](../../challenges/challenge-01.md) rather than installing all four API toolchains.

### Task 1: Get the code and open an environment

- Complete the [event welcome setup](https://github.com/hackathon-black-dog-51/.github/blob/main/profile/README.md) with your personal GitHub account. [Git remains an app prerequisite](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app#prerequisites).
- In the **GitHub Copilot app**, use **+** beside **Sessions**, then **Clone repository**, and paste `https://github.com/hackathon-black-dog-51/01_Agentic_SDLC.git`. Use **Open local folder** for an existing clone. Optionally browse for `hackathon-black-dog-51/01_Agentic_SDLC` with **Add GitHub repository**.
- Start an **Interactive**, **local** session in that repository. Check the session's working directory; the app may use a separate worktree. Keep that session for all four challenges.
- Do not fork, create a team repository, push, or create a pull request. VS Code and local Dev Containers are optional; do not switch to Codespaces or cloud execution.

### Task 2: Verify runtimes and enable Copilot

- Paste the [tool-check prompt](../../challenges/challenge-01.md#2-verify-tools-and-copilot-access) into the local session. Have the agent confirm the worktree and report Git, Node.js, and npm versions. Reuse installed **Node.js 22.20+ within 22.x, or Node.js 24.12+ within 24.x**, with npm. Review permission requests before any software installation or system change.
- Use your existing Copilot license. If you do not have a Copilot license, a temporary license will be provided to you during the hackathon. **$100 is an event usage limit, not free credits granted to each participant.** If prompted to buy a plan, enter payment details, or supply an API key, ask an organizer instead. A repository-specific explanation of the API/frontend entry points confirms AI access.

### Task 3: Explore the repo

- 🔑 The quickest way to satisfy this is to **ask Copilot Chat to summarise the repository structure and the main entry points**.
- Identify `src/` (frontend, four API variants, shared SQLite schema, and docs), `assets/` (local backlog and mock WorkIQ inputs), and `.github/` (Copilot instructions and agent). `scripts/` is organizer-only for this event. Read `src/README.md`.

### Task 4: Run the app locally

- Paste the [setup-and-test prompt](../../challenges/challenge-01.md#3-install-and-run-the-default-track) into the same session. The agent uses committed lockfiles to install dependencies, builds both components, starts the servers, checks their responses, and reports their URLs. Open the reported frontend URL and browse Products.
- Have the agent run the [existing baseline tests](../../src/docs/build.md#run-the-existing-tests). Approve Playwright's Chromium download before it runs, and disable Make-based automatic startup as documented. Keep application code, manifests, lockfiles, and tests unchanged during setup. Both builds and existing test suites must pass; an unresolved failure means setup is incomplete. Keep the exact command and error for troubleshooting. The [command reference](../../src/docs/build.md#optional-command-reference) is optional.
- Keep both servers running for the exercises, and restart the API after backend edits. Optional language tracks are available only if you have prepared their extra runtimes.

## Optional stretch — repo-wide agent context

Review or update `.github/copilot-instructions.md` and, if useful, create an `AGENTS.md` with:
- **Conventions** — concrete, repo-specific rules (naming, repository pattern, DTO/type usage), not generic advice.
- **Validation commands** — the exact build/test commands for your track and the frontend.
- **Scope rules** — explicit "do not touch" boundaries (generated files and unrelated services).

Ask something that relies on a convention **without restating it** and confirm the instructions were applied. If testing a fresh app session, keep feature implementation in the original session so separate worktrees do not diverge. Save wanted work outside a temporary session worktree before deleting or archiving it. The event organization is scheduled for deletion on December 11, 2026.

You successfully completed challenge 1! 🚀🚀🚀
