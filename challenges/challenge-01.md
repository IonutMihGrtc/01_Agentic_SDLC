# Challenge 1 - Dev environment, Copilot access & repo overview

**[Home](../README.md)** - [Next Challenge](challenge-02.md)

## Goal

Configure a working environment, confirm GitHub Copilot access, and become familiar with the **Octocat Supply** application before making changes.

## Actions

### 1. Connect the event repository in the Copilot app

Complete the [event welcome setup](https://github.com/hackathon-black-dog-51/.github/blob/main/profile/README.md) using your personal GitHub account. Install the **GitHub Copilot app**, then sign in with the same account used to accept the event invitation. [The official app quickstart lists Git as a prerequisite](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app#prerequisites); install it if missing.

In the app, click **+** next to **Sessions**, then **Clone repository**. Paste this Git URL and follow the local clone prompts:

```text
https://github.com/hackathon-black-dog-51/01_Agentic_SDLC.git
```

If already cloned, use **Open local folder** instead. Optionally, use **Add GitHub repository** to browse for **hackathon-black-dog-51/01_Agentic_SDLC**. Do not select a same-named repository under another account. See the [official app quickstart](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app).

Click **+** next to **Sessions** again and select the connected repository under **Start session in**. Use **local execution** and **Interactive** mode. Do not choose cloud or remote execution. The app may create an isolated local worktree for the session. Run all commands in **that session's working directory**, not a different clone or the original checkout. Ask the agent to show its working directory if unsure.

Use the same session through Challenges 1-4 so later exercises keep the earlier changes. Review its **Changes** view as you work. No fork, team repository, issue, push, or pull request is needed; skip **Create PR** in the generic app quickstart. Before archiving or deleting the session, save wanted work outside its temporary worktree, for example by copying the changed files or exporting a patch. A local commit alone does not protect a worktree from deletion. The event organization is scheduled for deletion on December 11, 2026.

### 2. Verify tools and Copilot access

Use the **TypeScript API plus frontend** unless you have already prepared an [optional language track](../src/docs/build.md#optional-api-tracks). Installing the app does **not** install application runtimes.

Use your existing Copilot license. If you do not have a Copilot license, a temporary license will be provided to you during the hackathon. **$100 is an event usage limit, not free credits granted to each participant.** If sign-in asks for a purchase, payment details, or an API key, ask an organizer instead. Do not change billing settings.

Paste this into your local Copilot app session:

```text
Prepare to run this workshop locally. Read the repository instructions and
src/docs/build.md. Show this session's working directory and confirm it is
the worktree you will use, not another checkout. Check Git, Node.js, and npm,
and report their versions. Reuse installed Node 22.20+ within 22.x OR
24.12+ within 24.x with npm. If a required tool is missing or unsupported,
explain what is needed and ask my permission before installing software
or changing system settings. Do not modify application code or lockfiles.
Do not fork, create a team repository or issue, push, create a PR, use cloud
execution, or change billing. Explain the TypeScript API and frontend entry
points without editing files.
```

A real answer about this repository confirms AI access, not just successful app installation. See the [version evidence](../src/docs/build.md#prerequisites) for the supported Node.js lines.

### 3. Install and run the default track

After the tool checks succeed, paste this prompt in the same session:

```text
Set up the default TypeScript API and frontend in this session's worktree.
Follow src/docs/build.md, using the committed lockfiles and npm ci for
src/api-ts and src/frontend. Build both and start their local development
servers. Ask my permission before installing missing software, downloading
Playwright's Chromium browser, or making system changes. Do not change
application code, package manifests, lockfiles, or tests to make setup pass.
Use only this session's servers and database; do not stop unknown processes.
Run the existing API tests once and the existing frontend Playwright suite
against these servers, with Make-based automatic startup disabled as
documented. Report the working directory, exact commands, test results,
frontend/API/Swagger URLs, and any errors or blocked steps. Confirm the
servers respond and leave them running for the exercises. Do not report
setup complete until both builds and existing test suites pass. No forks,
team repositories, issues, pushes, PRs, cloud execution, or billing changes.
```

Review permission requests before approving them. Exact commands remain in the [build and test guide](../src/docs/build.md#optional-command-reference) as optional reference and troubleshooting, not required manual steps.

Keep both processes running. Open the reported frontend URL and browse **Products**. Default URLs are [the frontend](http://localhost:5137), [the API product response](http://localhost:3000/api/products), and [Swagger UI](http://localhost:3000/api-docs). The API creates and seeds its local SQLite database automatically. You do not need a database server or a separate SQLite installation.

The API development command does not watch for source changes. After later API edits, stop it with **Ctrl+C** and run `npm run dev` again. The frontend reloads automatically.

If either port is in use, do not stop an unknown process. See the [port and installation troubleshooting](../src/docs/build.md#troubleshooting). Keep the [baseline test results](../src/docs/build.md#run-the-existing-tests), including any failures, before changing code.

### 4. Explore the repository

Review `src/` (frontend, four API variants, shared SQLite schema), `src/docs/` (architecture and build guidance), `assets/` (Challenge 3 inputs), and `.github/` (Copilot instructions and agent). Read [src/README.md](../src/README.md). Work on one API variant only.

VS Code and local Dev Containers are optional tools, not replacements required for this app workflow. GitHub CLI, issue seeding, and MCP setup are not needed.

## Success criteria

* The event repository is open in a local Copilot app session and Copilot answers a repository question.
* The frontend and at least one API build and run locally.
* Both existing API and frontend test suites pass. If a baseline or environment failure remains, record the command and error, resolve it, and rerun before marking setup complete.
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
