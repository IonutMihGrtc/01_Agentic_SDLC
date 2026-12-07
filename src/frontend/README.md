# OctoSupply frontend

The shared React + TypeScript + Vite frontend works with one locally running API. Use the **TypeScript API** by default for this workshop.

## Install and run

Use Node.js **22.20+ within 22.x, or 24.12+ within 24.x**, with bundled npm. In `src/frontend` inside your local Copilot app session:

```text
npm ci
npm run build
npm run dev
```

Open <http://localhost:5137>. Start the [TypeScript API](../api-ts/README.md) separately on port 3000 to load products. `VITE_API_URL` overrides the API base URL if needed; restart Vite after changing it. The frontend development server reloads when source files change.

## Existing tests

The configured `npm test` and `npm run test:e2e` commands run **Playwright Chromium end-to-end tests**, not component tests. Keep both local servers running, install Chromium with `npx --no-install playwright install chromium`, and set `PLAYWRIGHT_WEB_SERVER=false` in the test terminal to avoid Make-based automatic startup.

Follow the [build and test guide](../docs/build.md#run-the-existing-tests) for the exact PowerShell and Bash/zsh commands. `npm run lint` is also available.

No editor extension, Dev Container, Make installation, Git push, or pull request is required.
