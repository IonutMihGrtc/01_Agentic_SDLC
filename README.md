# Agentic SDLC with GitHub Copilot

This standalone, four-challenge workshop is adapted from the Microsoft [MicroHack Agentic SDLC workshop](https://github.com/microsoft/MicroHack/tree/main/03-Azure/01-04-AI/01_Agentic_SDLC).

## Introduction

Build with **Octocat Supply**, a full-stack supply-chain application, while practising an agentic software development loop: understand a repository, implement features, refine requirements, test, and review with GitHub Copilot.

The application includes a **React + Vite + Tailwind** frontend, four interchangeable REST APIs (TypeScript, C#, Python, and Java), and a shared **SQLite** schema. **Use the TypeScript API plus frontend by default** so you need only one application runtime. C#, Python, and Java are optional tracks; the workshop concepts are language-agnostic.

```mermaid
flowchart LR
    A[Understand and plan] --> B[Implement]
    B --> C[Test]
    C --> D[Review]
    D -.-> A
    Copilot[GitHub Copilot] --- A
    Copilot --- B
    Copilot --- C
    Copilot --- D
```

This shortened workshop focuses on local development and the core plan → implement → test → review loop. Azure deployment, production operations, and later challenges are intentionally not included.

For this event, use the **GitHub Copilot desktop app with local sessions**. Clone the event repository to your computer and keep your exercise changes local. No fork, team repository, Git push, or pull request is required. Local-only describes where code runs and changes are kept; Copilot still needs network access to its AI service.

## Repository contents

- [`src/`](src/README.md): the Octocat Supply frontend, all four API variants, shared database, tests, and build commands.
- [`.devcontainer/`](.devcontainer/): optional local Dev Container configuration for participants who already use containers; not required for the Copilot app path.
- [`.vscode/`](.vscode/): optional VS Code tasks, launch configurations, and MCP configuration. The app does not require VS Code or automatically inherit its MCP setup.
- [`.github/`](.github/): repository Copilot instructions, path-specific guidance, a design skill, and the Challenge 3 requirement-refinement agent.
- [`assets/`](assets/): the Challenge 3 backlog and mock WorkIQ organizational inputs.
- [`scripts/`](scripts/README.md): organizer-only helpers for seeding GitHub Issues, not part of participant setup.

## Prerequisites

1. Follow the [event welcome page](https://github.com/hackathon-black-dog-51/.github/blob/main/profile/README.md): accept the organization invitation with your personal GitHub account, install the **GitHub Copilot app** (not GitHub Desktop), and sign in with that same account. [Git is also required](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app#prerequisites).
2. Use your existing Copilot license. If you do not have a Copilot license, a temporary license will be provided to you during the hackathon. **$100 is an event usage limit, not free credits granted to each participant.** If access is blocked or you are prompted to buy a plan, enter payment details, or supply an API key, ask an organizer instead.
3. Use **Node.js 22.20+ within the 22.x line, or Node.js 24.12+ within 24.x**, with npm. Reuse an installed supported version; the setup prompt in Challenge 1 checks it and asks permission before installing software. Node.js 24 matches the included Dev Container. These floors cover the locked dependencies, including platform-specific packages. The app does not bundle Node.js, npm, or optional language SDKs.
4. Follow [Challenge 1](challenges/challenge-01.md): use **Clone repository** with `https://github.com/hackathon-black-dog-51/01_Agentic_SDLC.git`, start a **local** session, and paste the setup prompts to have Copilot install, build, run, and test the TypeScript API and frontend.

The [build and test guide](src/docs/build.md) explains the version evidence, exact commands, browser-test setup, and optional language tracks. VS Code, Docker/Dev Containers, Make, GitHub CLI, and MCP servers are **not prerequisites** for the default track. Do not select Codespaces, cloud agents, or remote execution for this event.

## Challenges

1. [Dev environment, Copilot access & repository overview](challenges/challenge-01.md) **← Start here**
2. [Deliver a new feature (the cart)](challenges/challenge-02.md)
3. [Add another feature from the backlog (agentic loop)](challenges/challenge-03.md)
4. [Run and extend test coverage, and review code](challenges/challenge-04.md)

## Worked approaches

These are spoilers; attempt each challenge first.

1. [Challenge 1 walkthrough](walkthrough/challenge-01/solution-01.md)
2. [Challenge 2 walkthrough](walkthrough/challenge-02/solution-02.md)
3. [Challenge 3 walkthrough](walkthrough/challenge-03/solution-03.md)
4. [Challenge 4 walkthrough](walkthrough/challenge-04/solution-04.md)

## Learning outcomes

After the four challenges, you can:

- use Copilot to understand and plan changes in a multi-component application;
- implement a scoped full-stack feature while preserving existing patterns;
- refine a backlog requirement from repository and organizational context;
- run and extend existing tests with meaningful edge-case coverage; and
- perform and act on an agent-assisted code review.

## Suggested timebox

| Time | Activity |
| --- | --- |
| 0:00–0:30 | Challenge 1 |
| 0:30–1:15 | Challenge 2 |
| 1:15–2:15 | Challenge 3 |
| 2:15–3:00 | Challenge 4 |

## Attribution and license

This repository preserves material from [`microsoft/MicroHack`](https://github.com/microsoft/MicroHack), specifically the Agentic SDLC workshop on the `main` branch. The original workshop contributor is **Francesco Lana** ([GitHub](https://github.com/Frank802), [LinkedIn](https://www.linkedin.com/in/franklana)).

Original content is copyright Microsoft Corporation and distributed under the [MIT License](LICENSE). Adaptations in this repository retain that license and attribution.
