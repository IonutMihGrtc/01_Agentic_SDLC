# Build, run, and test locally

Use the **TypeScript API plus React frontend** for the event. Follow [Challenge 1](../../challenges/challenge-01.md) for Copilot app installation, account access, local cloning, and session selection. Run commands in the app session's local working directory, which may be an isolated worktree.

No fork, team repository, push, pull request, cloud infrastructure, or billing change is needed. VS Code and local Dev Containers are optional. The commands below do not require Make, Docker, GitHub CLI, or an MCP server.

## Prerequisites

- Git and the GitHub Copilot desktop app, signed in with the personal account used for the event.
- Copilot access or a configured model provider. Event AI credit activation and funding remain unconfirmed. Ask an organizer if prompted to pay or supply credentials; do not assume organization membership provides credits.
- **Node.js 22.20+ within 22.x, or Node.js 24.12+ within 24.x**, with bundled npm. Use a current patch of one of these workshop runtime lines. These conservative floors cover the platform-specific lockfile entries too. The app does not install these tools.
- Network access for package downloads, Playwright's browser download, and Copilot. Local execution does not mean offline AI.

The version choice comes from the committed manifests and lockfiles, not the age of the template README:

| Source | Requirement |
| --- | --- |
| `frontend/package.json` and lockfile, Vite 7.3.7 | Node `^20.19.0` or `>=22.12.0` |
| Both lockfiles, Vitest 4.1.12 | Node `^20.0.0`, `^22.0.0`, or `>=24.0.0` |
| API lockfile, better-sqlite3 12.5.0 | Node 20, 22, 23, 24, or 25 |
| Frontend lockfile, nested eslint-visitor-keys 5.0.1 | Node `^20.19.0`, `^22.13.0`, or `>=24` |
| Frontend lockfile, optional Linux x64 package `@napi-rs/lzma-linux-x64-gnu` 1.5.1 | Node `^22.20`, `^24.12`, or `>=25` |
| `.devcontainer/devcontainer.json` at repository root | Node 24, Python 3.13, .NET 10, Java 17 |

Neither package declares a top-level Node `engines` or npm version. The workshop uses the 22.20+/22.x or 24.12+/24.x intersection above; it does not claim that every newer Node major is supported. Node 18 is insufficient. These are dependency-derived requirements, not proof of testing every OS or runtime patch. Use the committed lockfiles with `npm ci`; do not update dependencies during setup.

## Install and build

Commands use separate `cd` steps so they work in PowerShell, Bash, and zsh. Start each block in the **session root**.

**TypeScript API:**

```text
cd src
cd api-ts
npm ci
npm run build
```

**Frontend, in a second terminal:**

```text
cd src
cd frontend
npm ci
npm run build
```

## Run the application

In the API terminal (`src/api-ts`):

```text
npm run dev
```

In the frontend terminal (`src/frontend`):

```text
npm run dev
```

Keep both running. Visit:

- Frontend: <http://localhost:5137>
- Seeded products: <http://localhost:3000/api/products>
- TypeScript Swagger UI: <http://localhost:3000/api-docs>

The API runs migrations and seeds `src/api-ts/data/app.db` automatically. SQLite is embedded; no database server or SQLite CLI is needed. Frontend changes reload automatically. **Restart the API with Ctrl+C and `npm run dev` after API source changes**; its `tsx src/index.ts` script is not a watcher.

For the compiled API, run `npm run build` then `npm start` in `src/api-ts`. `npm start` seeds the database and starts `dist/index.js`; it does not start the frontend.

Stop both servers with **Ctrl+C** when finished.

## Run the existing tests

The existing default suites are **Vitest API tests** and **Playwright Chromium end-to-end frontend tests**. Although frontend testing libraries are dependencies, the configured `npm test` command runs Playwright, not component tests. Extend these existing suites; do not introduce a new framework for the workshop.

In a third terminal, from the session root:

```text
cd src
cd api-ts
npm run test -- --run
```

`--run` makes Vitest exit after one pass rather than entering watch mode.

On Windows PowerShell, prefer `npm.cmd run test -- --run` for this command. Some `npm.ps1` wrappers consume flags after `--` instead of forwarding them. The output must show `vitest --run`.

Keep the API and frontend development servers running. In another terminal, from the session root:

```text
cd src
cd frontend
npx --no-install playwright install chromium
```

Then disable Playwright's automatic Make-based server startup and use the servers you already started:

**PowerShell:**

```powershell
$env:PLAYWRIGHT_WEB_SERVER = 'false'
npm test
Remove-Item Env:PLAYWRIGHT_WEB_SERVER
```

**Bash/zsh:**

```bash
PLAYWRIGHT_WEB_SERVER=false npm test
```

The existing `playwright.config.ts` otherwise runs `cd .. && make dev`. The environment override avoids requiring Make or downloading `concurrently` on Windows. The tests use `http://localhost:5137` unless `PLAYWRIGHT_BASE_URL` is set. Use the seeded local API with the frontend; a frontend page alone is not enough for the product search tests.

Playwright needs its Chromium binary even if Chrome is installed on your computer. On Linux, if missing system libraries prevent launch, the existing Playwright installer supports `npx --no-install playwright install --with-deps chromium`; this can require administrator permission. Ask for help on managed machines rather than changing system policies.

Optional existing checks:

| Working directory | Command | Purpose |
| --- | --- | --- |
| `src/api-ts` | `npm run test:coverage` | API coverage |
| `src/api-ts` | `npm run lint` | API lint |
| `src/frontend` | `npm run lint` | Frontend lint |

Record baseline failures before editing. Distinguish missing tools, ports, or browsers from application failures. Do not assume a baseline failure was caused by your feature.

## Optional API tracks

Choose **one** API; all use port 3000 by default. Keep the same frontend and its Node requirement. These commands reflect the existing projects and scripts; they do not mean every optional track has been rehearsed on participant machines.

Run each command in its listed working directory. Install the optional runtime separately before using that row.

| Track | Runtime evidence | Working directory | Install | Build/check | Run | Test |
| --- | --- | --- | --- | --- | --- | --- |
| C# | .NET 10 SDK, `TargetFramework=net10.0` in `api-cs/OctoSupply.Api.csproj` | `src/api-cs` | `dotnet restore` | `dotnet build -c Release` | `dotnet run` | From `src/api-cs-tests`: `dotnet test` |
| Python | Python 3.13 is configured in the Dev Container; no project Python minimum is declared. Use that configured line rather than treating an old README minimum as verified support. | `src/api-py` | Create/activate a virtual environment, then `python -m pip install -r requirements.txt` | `python -m py_compile main.py` | `python -m uvicorn main:app --reload --port 3000` | `python -m pytest` |
| Java | JDK 17 in `api-java/pom.xml`; Maven required, no Maven version pinned | `src/api-java` | `mvn dependency:resolve -q` | `mvn package -DskipTests -q` | `mvn spring-boot:run` | `mvn test` |

For Python, create the environment with `python -m venv .venv` (use `python3` if that is your Python 3.13 command). Activate with `.\.venv\Scripts\Activate.ps1` in PowerShell or `source .venv/bin/activate` in Bash/zsh. If activation is restricted, use the environment's Python executable directly instead of changing execution policy.

## Optional Make and editor shortcuts

The existing `src/Makefile` remains available to participants who already have Make and its shell utilities. Run targets from `src/`:

```text
make install-ts install-frontend
make build
make dev
make test
```

`make install` installs the TypeScript API and frontend, **not all four API variants**. Likewise, `make build` and `make test` cover that default pair. Optional tracks use `install-cs`, `install-py`, `install-java`, and their corresponding build/test targets. `make test-ts` invokes Vitest without `--run` and may watch interactively.

The Makefile uses shell-specific syntax, Unix utilities for browser installation, and `npx concurrently` for combined Windows startup. Use the direct commands above for the default PowerShell path. VS Code tasks/debugging and the local Dev Container are optional alternatives for those already set up to use them; neither is required by the app. Do not switch to Codespaces or cloud execution for this local-only event.

## Database commands

From `src/api-ts`, without a prior build:

```text
npm run db:init:dev
npm run db:seed:dev
```

After `npm run build`, the compiled equivalents are `npm run db:init` and `npm run db:seed`. Do not delete an existing database to fix a startup issue without saving wanted data.

The API supports `DB_FILE` (default `./data/app.db` relative to the API directory), `DB_ENABLE_WAL` (default `true`), `DB_FOREIGN_KEYS` (default `true`), and `DB_TIMEOUT` (default `30000` milliseconds).

## Troubleshooting

- **Node command missing or engine warning:** install the documented Node line, reopen your terminal and app if needed so they see the updated PATH, and check `node --version` and `npm --version`.
- **Native SQLite installation fails:** `better-sqlite3` needs a binary matching your OS, architecture, and Node version. Use a supported Node line first. If it falls back to compilation, native build tools may be needed. Ask an organizer rather than installing unrelated runtimes or changing package versions.
- **Install-script approval warning:** some npm versions require explicit approval for dependency install scripts. Review the named packages and follow that npm version's approval instructions. A successful `npm ci` alone does not prove the native SQLite module can load; check startup too. Do not disable install-script protections globally.
- **Port already in use:** stop only your own server or choose free ports. Set API `PORT` and `API_CORS_ORIGINS`, frontend `VITE_API_URL`, and pass `npm run dev -- --port <frontend-port>`. Use the same frontend URL for `PLAYWRIGHT_BASE_URL` in the test terminal. In PowerShell, set variables as `$env:NAME = 'value'`; in Bash/zsh, prefix the command with `NAME=value`.
- **npm flags disappear in PowerShell:** use `npm.cmd`, for example `npm.cmd run dev -- --port 15137`, and check the printed command and URL. If the output is `vite 15137` instead of `vite --port 15137`, the wrapper consumed `--port`; that starts Vite with a different root instead of changing the port.
- **Frontend cannot load products:** verify the API product URL first, then check `VITE_API_URL` and API CORS origins. Restart Vite after changing its environment. Do not reuse another session's server or database as your baseline.
- **Browser tests fail:** confirm both servers are running, Chromium is installed, and `PLAYWRIGHT_WEB_SERVER=false` is set in the test terminal. Save the actual failure and ask for help; do not hide it by changing the test.
- **Copilot access blocked:** confirm the signed-in personal account and ask an organizer to check access. Event credits and funding are not confirmed; no payment change is part of setup.
