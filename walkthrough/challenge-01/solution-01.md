# Walkthrough Challenge 1 - Dev environment & repo overview

**[Home](../../README.md)** - [Next Challenge Solution](../challenge-02/solution-02.md)

Duration: 30 minutes

## Prerequisites

Please ensure you have satisfied the [prerequisites](../../README.md#prerequisites) before continuing.

## Approach

The aim is to establish a working local baseline before building features. Follow the exact [Challenge 1 setup](../../challenges/challenge-01.md) rather than installing all four API toolchains.

### Task 1: Get the code and open an environment

- Complete the [event welcome setup](https://github.com/devx-connect-bucharest-2026/.github/blob/main/profile/README.md) with your personal GitHub account.
- In the **GitHub Copilot app**, use **+** beside **Sessions**, then **Add GitHub repository**, and select `devx-connect-bucharest-2026/01_Agentic_SDLC`. Use **Clone repository** with its Git URL if necessary, or **Open local folder** for an existing clone.
- Start an **Interactive**, **local** session in that repository. Check the session's working directory; the app may use a separate worktree. Keep that session for all four challenges.
- Do not fork, create a team repository, push, or create a pull request. VS Code and local Dev Containers are optional; do not switch to Codespaces or cloud execution.

### Task 2: Verify runtimes and enable Copilot

- Check `git --version`, `node --version`, and `npm --version`. Use **Node.js 22.20+ within 22.x, or 24.12+ within 24.x**, with bundled npm, for the recommended TypeScript API plus frontend track. The app does not install application runtimes.
- Ask the app's agent to explain the API/frontend entry points without editing files. A real repository answer confirms access. If prompted to buy a plan, enter payment details, or supply an API key, ask an organizer to check access first. Event AI credits and funding are unconfirmed.

### Task 3: Explore the repo

- 🔑 The quickest way to satisfy this is to **ask Copilot Chat to summarise the repository structure and the main entry points**.
- Identify `src/` (frontend, four API variants, shared SQLite schema, and docs), `assets/` (local backlog and mock WorkIQ inputs), and `.github/` (Copilot instructions and agent). `scripts/` is organizer-only for this event. Read `src/README.md`.

### Task 4: Run the app locally

- Use the two-terminal `npm ci`, `npm run build`, and `npm run dev` sequence in [Challenge 1](../../challenges/challenge-01.md#3-install-and-run-the-default-track). Open `http://localhost:5137`, browse Products, and verify `http://localhost:3000/api/products`.
- Run the [existing baseline tests](../../src/docs/build.md#run-the-existing-tests). Install Playwright's Chromium and disable its Make-based automatic startup as documented. Record any failure rather than assuming it is a feature regression.
- Keep both servers running for the exercises, and restart the API after backend edits. Optional language tracks are available only if you have prepared their extra runtimes.

## Optional stretch — repo-wide agent context

Review or update `.github/copilot-instructions.md` and, if useful, create an `AGENTS.md` with:
- **Conventions** — concrete, repo-specific rules (naming, repository pattern, DTO/type usage), not generic advice.
- **Validation commands** — the exact build/test commands for your track and the frontend.
- **Scope rules** — explicit "do not touch" boundaries (generated files and unrelated services).

Ask something that relies on a convention **without restating it** and confirm the instructions were applied. If testing a fresh app session, keep feature implementation in the original session so separate worktrees do not diverge. Save wanted work outside a temporary session worktree before deleting or archiving it.

You successfully completed challenge 1! 🚀🚀🚀
