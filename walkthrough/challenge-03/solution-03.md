# Walkthrough Challenge 3 - Backlog feature (agentic loop)

**[Home](../../README.md)** - [Previous Challenge Solution](../challenge-02/solution-02.md) - [Next Challenge Solution](../challenge-04/solution-04.md)

Duration: 60 minutes

## Prerequisites

Complete [Challenge 2](../challenge-02/solution-02.md). Continue in the same local Copilot app session and open `assets/backlog.md`. No GitHub Issues or external context server is needed.

## Approach

This is the centrepiece: run a full **plan → implement → test → review** loop. The easiest mistake is over-scoping — pick a feature you can finish *with tests*, not the most ambitious one.

Suggested pacing:

```
Choose a backlog item                    ~5 min
Plan with an agent                      ~10 min
Implement across the stack              ~25 min
Add tests                               ~12 min
Agent-assisted review                    ~8 min
```

### Task 1: Choose a backlog item

- Pick one from the local `assets/backlog.md`. Order history, product search/filtering, or inventory management are good candidates. If choosing payment integration, use a local mock, not a payment account, credentials, or live charges.

### Task 2: Plan with the agent first

- 🔑 **Don't dive straight into code.** Have the agent decompose the work into steps and produce a file/layer map (frontend, API, database) before you implement. A team that skips planning is missing the point of the challenge.

### Task 3: Implement across the stack

- Build the smallest demonstrable slice, consistent with existing patterns and type-safe.
- For anything touching payment/config, use **environment-variable-driven configuration — no secrets in source.**

### Task 4: Add tests

- Cover new logic with existing API/repository tests and Playwright frontend flows. Use the [local test guide](../../src/docs/build.md#run-the-existing-tests), not a new test framework. Reserve time for tests; drafting them before implementation is fine.

### Task 5: Agent-assisted review

- Before calling it done, ask Copilot to review your change for correctness, security, and data integrity, and fix what it surfaces.

## Optional stretch - local planning and requirement refinement

- **Compare planning approaches** - Use the app to compare a quick-fix plan and a multi-file change plan. No separate CLI or editor is needed.
- **Discuss context boundaries** - Identify local inputs and what an external MCP server could access, without configuring one or writing to GitHub.
- **Refine a requirement from WorkIQ signal** - Point the agent at `assets/workiq/` (Teams thread, support-ticket digest, stakeholder email). Separate a genuinely new need from noise and work already on the backlog. Produce an issue-ready local brief with a problem statement, testable acceptance criteria, and tasks sized for the timebox. There is no answer key. Use **Requirement Refiner** if available, or ask the default agent to follow its local read-and-refine instructions without external tools. Do not file an issue, push, or open a pull request.

## Common blockers

- **Over-scoped feature** → cut to the smallest demonstrable, testable slice.
- **Thrashing in code with no plan** → stop, produce a step list + file/layer map first.
- **Hard-coded secrets** → move to environment-variable config.
- **No tests by ~45 min** → have the agent draft tests now.

You successfully completed challenge 3! 🚀🚀🚀
