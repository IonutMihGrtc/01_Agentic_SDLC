# Challenge 3 - Add another feature from the backlog (agentic loop)

**[Home](../README.md)** - [Previous Challenge](challenge-02.md) - [Next Challenge](challenge-04.md)

## Goal

Pick up an additional feature from the Octocat Supply backlog and deliver it with a fuller **agentic loop** — plan → implement → test → review. With the cart underway, the team needs to keep burning down the backlog before launch.

## Actions

* **Choose a backlog item** — Pick a meaningful feature from the local `assets/backlog.md` (e.g. order history, product search/filtering, or inventory management). If choosing payment integration, use a local mock; no payment account, credentials, or live charges are needed.
* **Plan with an agent** — Continue in the same **local Copilot app session**. Break the work into steps and identify the files and layers involved (frontend, your selected API, database) **before** writing code.
* **Implement** — Build the feature across the stack, keeping changes consistent with existing patterns and type-safe.
* **Add tests** — Extend existing API/repository tests and Playwright frontend flows where relevant. Follow the [existing test commands](../src/docs/build.md#run-the-existing-tests); do not add a new test framework.
* **Review** — Ask Copilot to review the local diff before considering it done. No issue creation, Git push, or pull request is required.

### Short prompts

Start with:

```text
Read assets/backlog.md and help me choose one feature.
```

Tell Copilot your choice, then ask:

```text
Plan the feature we chose. Wait for my approval.
```

Check the scope and affected files. After you approve the plan:

```text
Implement the plan, add tests, and review the changes.
```

## Success criteria

* A new, working backlog feature is delivered end to end and demonstrable in the running app.
* The feature has appropriate automated test coverage.
* Code follows existing repository conventions and is type-safe.
* You used an agentic plan → implement → test → review loop and can point to the agent's plan, the implementation, the tests, and the review pass.

### Optional stretch - local planning and requirement refinement

* **Compare planning approaches** - In the app, compare a quick-fix plan with a multi-file feature plan. Record which context made each plan ready to implement. A separate CLI or editor is not needed.
* **Discuss context boundaries** - Identify which inputs are local files and what an external MCP server would be able to see. Do not configure a server or write to GitHub for this event; the local backlog is sufficient.
* **Refine a requirement from organizational signal** - Point your agent at `assets/workiq/`, the mock **WorkIQ** organizational knowledge (Teams thread, support-ticket digest, stakeholder email). Synthesize the signal, separate a genuinely new need from noise and from work **already in the backlog**, and shape one unmet need into an **issue-ready requirement**: problem statement, acceptance criteria, scoped tasks. Keep the brief in the session or a local file; do not file a GitHub Issue. There is no answer key. The **Requirement Refiner** instructions in `.github/agents/` can guide this. If the custom agent or its tools are not available in the app, ask the default agent to follow its local read-and-refine process without external tools.

## Learning resources

* [Working with local Copilot app sessions](https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions)
* [Extending Copilot Chat with the Model Context Protocol (MCP)](https://docs.github.com/en/copilot/customizing-copilot/extending-copilot-chat-with-mcp)
* [GitHub MCP server](https://github.com/github/github-mcp-server)
