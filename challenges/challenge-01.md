# Challenge 1 - Dev environment, Copilot access & repo overview

**[Home](../README.md)** - [Next Challenge](challenge-02.md)

## Goal

Configure a working environment, confirm GitHub Copilot access, and become familiar with the **Octocat Supply** application before making changes.

## Actions

### 1. Connect the event repository in the Copilot app

Complete the [event welcome setup](https://github.com/devx-connect-bucharest-2026/.github/blob/main/profile/README.md) using your personal GitHub account. Install Git and the **GitHub Copilot app**, then sign in with the same account used to accept the event invitation.

In the app, click **+** next to **Sessions**, then **Add GitHub repository**. Select **devx-connect-bucharest-2026/01_Agentic_SDLC** and follow the local clone prompts. Do not select a same-named repository under another account.

If the picker does not show it, use **Clone repository** with:

```text
https://github.com/devx-connect-bucharest-2026/01_Agentic_SDLC.git
```

If already cloned, use **Open local folder** instead. See the [official app quickstart](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app).

Click **+** next to **Sessions** again and select the connected repository under **Start session in**. Use **local execution** and **Interactive** mode. Do not choose cloud or remote execution. The app may create an isolated local worktree for the session. Run all commands in **that session's working directory**, not a different clone or the original checkout. Ask the agent to show its working directory if unsure.

Use the same session through Challenges 1-4 so later exercises keep the earlier changes. Review its **Changes** view as you work. No fork, team repository, push, or pull request is needed; skip **Create PR** in the generic app quickstart. Before archiving or deleting the session, save wanted work outside its temporary worktree, for example by copying the changed files or exporting a patch. A local commit alone does not protect a worktree from deletion. The event organization is scheduled for deletion on December 12, 2026.

### 2. Verify tools and Copilot access

Use the **TypeScript API plus frontend** unless you have already prepared an [optional language track](../src/docs/build.md#optional-api-tracks). Installing the app does **not** install application runtimes.

Run these commands in a local terminal, or ask the app's agent to run them and report the output:

```text
git --version
node --version
npm --version
```

Use Node.js **22.20+ within 22.x, or 24.12+ within 24.x**, with its bundled npm. These floors cover platform-specific locked dependencies too. Older Node 18/early Node 20 instructions do not meet the locked dependencies. See the [version evidence](../src/docs/build.md#prerequisites).

Ask Copilot: "Explain the entry points for the TypeScript API and frontend. Do not edit files." A real answer about this repository confirms AI access, not just successful app installation.

**Event AI credits are not confirmed active or funded.** If sign-in asks for a purchase, payment details, or an API key, ask an organizer before continuing. Do not change billing settings to complete the workshop.

### 3. Install and run the default track

Open two terminals in the session's working directory. These relative `cd` commands work in PowerShell, Bash, and zsh.

**Terminal 1, from the session root:**

```text
cd src
cd api-ts
npm ci
npm run build
npm run dev
```

**Terminal 2, from the session root:**

```text
cd src
cd frontend
npm ci
npm run build
npm run dev
```

Keep both processes running. Open [the frontend](http://localhost:5137), browse **Products**, and check [the API product response](http://localhost:3000/api/products) and [Swagger UI](http://localhost:3000/api-docs). The API creates and seeds its local SQLite database automatically. You do not need a database server or a separate SQLite installation.

The API development command does not watch for source changes. After later API edits, stop it with **Ctrl+C** and run `npm run dev` again. The frontend reloads automatically.

If either port is in use, do not stop an unknown process. See the [port and installation troubleshooting](../src/docs/build.md#troubleshooting). Run the [existing baseline tests](../src/docs/build.md#run-the-existing-tests) before changing code and record any failures.

### 4. Explore the repository

Review `src/` (frontend, four API variants, shared SQLite schema), `src/docs/` (architecture and build guidance), `assets/` (Challenge 3 inputs), and `.github/` (Copilot instructions and agent). Read [src/README.md](../src/README.md). Work on one API variant only.

VS Code and local Dev Containers are optional tools, not replacements required for this app workflow. GitHub CLI, issue seeding, and MCP setup are not needed.

## Success criteria

* The event repository is open in a local Copilot app session and Copilot answers a repository question.
* The frontend and at least one API build and run locally.
* You can describe how the frontend, selected API, and shared database fit together.

### Optional stretch — repo-wide agent context

Give Copilot persistent context for later challenges:

* Review the existing `.github/copilot-instructions.md` and path-specific instructions.
* Record the exact build and test commands for your selected API track and the frontend.
* Add scoped rules for generated files and unrelated services, then keep the resulting diff minimal.
* In the app, ask a repository question without repeating a rule and confirm the answer follows the existing instructions. If testing a fresh session, keep feature implementation in the original session so worktrees do not diverge.

## Learning resources

* [Getting started with the GitHub Copilot app](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app)
* [Working with app agent sessions](https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions)
* [Development Containers (optional local tooling)](https://containers.dev/)
* [Adding repository custom instructions for Copilot](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot)
