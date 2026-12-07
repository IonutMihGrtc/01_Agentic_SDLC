# OctoSupply API (Java)

Spring Boot 3 port of the OctoSupply API.

This is an **optional local workshop track**. The default is the TypeScript API plus frontend. Install **JDK 17** (the `java.version` in `pom.xml`) and **Maven** separately; no Maven version is pinned. The Copilot app does not install these tools. Run the commands below from `src/api-java` in your local session. Keep changes local, without a push or pull request.

## Run

```bash
mvn spring-boot:run
```

Default API URL: `http://localhost:3000`

## Environment

- `PORT` (default: `3000`)
- `DB_FILE` (default: `./data/app.db`)
- `API_CORS_ORIGINS` (comma-separated override; optional)
- `DB_MIGRATIONS_DIR` (optional override for migrations directory)

## Database

On startup, the API applies SQL migrations from:

- `../database/migrations/*.sql`

and seeds from:

- `../database/seed/*.sql`

## OpenAPI

- OpenAPI JSON: `http://localhost:3000/api-docs.json`
- Swagger UI: `http://localhost:3000/api-docs`

## Build and test

```text
mvn dependency:resolve -q
mvn package -DskipTests -q
mvn test
```

See the [local build and test guide](../docs/build.md#optional-api-tracks) for the shared frontend setup.
