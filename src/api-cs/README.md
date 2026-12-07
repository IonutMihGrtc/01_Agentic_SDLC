# OctoSupply API (C#)

ASP.NET Core (.NET 10) port of the OctoSupply API.

This is an **optional local workshop track**. The default is the TypeScript API plus frontend. Install the **.NET 10 SDK** separately; the Copilot app does not install it. Run the commands below from `src/api-cs` in your local session. Keep changes local, without a push or pull request.

## Run

```bash
dotnet restore
dotnet run
```

Default API URL: `http://localhost:3000`

## Environment

- `PORT` (default: `3000`)
- `DB_FILE` (default: `./data/app.db`)
- `API_CORS_ORIGINS` (comma-separated override; optional)

## Database

On startup, the API applies SQL migrations from:

- `../database/migrations/*.sql`

and seeds from:

- `../database/seed/*.sql`

## OpenAPI

- OpenAPI JSON: `http://localhost:3000/api-docs.json`

## Tests

From `src/api-cs-tests`:

```text
dotnet test
```

See the [local build and test guide](../docs/build.md#optional-api-tracks) for build commands and the shared frontend setup.
