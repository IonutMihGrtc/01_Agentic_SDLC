# OctoSupply API (Python)

FastAPI port of the OctoSupply API.

This is an **optional local workshop track**. The default is the TypeScript API plus frontend. Python **3.13** is the line configured in the Dev Container; the project does not declare a minimum Python version. Install Python separately; the Copilot app does not install it. Keep changes local, without a push or pull request.

## Run

In `src/api-py`, create and activate a virtual environment using the [platform-specific instructions](../docs/build.md#optional-api-tracks), then run:

```text
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --port 3000
```

Default API URL: `http://localhost:3000`

## Environment

- `PORT` (used by Makefile/uvicorn command, default `3000`)
- `DB_FILE` (default: `./data/app.db`)
- `API_CORS_ORIGINS` (comma-separated override; optional)
- `DB_MIGRATIONS_DIR` (optional override for migrations directory)

## Database

On startup, the API applies SQL migrations from:

- `../database/migrations/*.sql`

and seeds from:

- `../database/seed/*.sql`

## OpenAPI

- OpenAPI JSON: `http://localhost:3000/openapi.json`
- Swagger UI: `http://localhost:3000/docs`

## Tests

From `src/api-py`, with the virtual environment active:

```text
python -m pytest
```

See the [local build and test guide](../docs/build.md) for the shared frontend setup.
