# OctoSupply API (TypeScript)

Express + TypeScript reference implementation of the OctoSupply API. The C#, Python, and Java variants are ports of this service.

## Run

Recommended event track: this API plus the frontend. Use Node.js **22.20+ within 22.x, or 24.12+ within 24.x**, with bundled npm. Run these commands in `src/api-ts` inside your local Copilot app session:

```text
npm ci
npm run build
npm run dev
```

Default API URL: `http://localhost:3000`

The development command seeds the database and runs `tsx src/index.ts`; it does not watch for changes. Restart it after editing API code. For a compiled start, run `npm run build` then `npm start`.

## Environment

- `PORT` (default: `3000`)
- `DB_FILE` (default: `./data/app.db`)
- `API_CORS_ORIGINS` (comma-separated override; optional)
- `DB_ENABLE_WAL` (enable WAL mode; default: `true`)
- `DB_FOREIGN_KEYS` (enforce foreign keys; default: `true`)
- `DB_TIMEOUT` (busy timeout in ms; default: `30000`)

## Database

On startup, the API applies SQL migrations from:

- `../database/migrations/*.sql`

and seeds from:

- `../database/seed/*.sql`

## OpenAPI

- OpenAPI JSON: `http://localhost:3000/api-docs.json`
- Swagger UI: `http://localhost:3000/api-docs`

## Tests

From `src/api-ts`, run once without watch mode:

```text
npm run test -- --run
```

`npm run test:coverage` runs the existing coverage command. See the [local build and test guide](../docs/build.md) for frontend setup and optional Make targets.

On Windows PowerShell, use `npm.cmd run test -- --run` if the `npm.ps1` wrapper consumes the `--run` flag.
