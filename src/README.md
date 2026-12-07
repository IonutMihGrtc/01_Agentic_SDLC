# OctoSupply Source Code

This directory contains the OctoSupply application source code, a full-stack supply-chain platform with multiple API language implementations and a shared React frontend. It serves as the application foundation for the four-challenge workshop.

## Directory Structure

### `/api-ts`
Express.js TypeScript backend API server (port **3000**)
- RESTful routes for products, orders, suppliers, branches, deliveries, and inventory
- SQLite database with migrations and seed data
- Comprehensive test coverage with Vitest
- TypeScript type definitions and validation

### `/api-cs`
ASP.NET Core .NET 10 backend API server (port **3000**, optional track)
- Port of the TypeScript API using C# records, repositories, and controllers
- Microsoft.Data.Sqlite with shared migration SQL
- Swashbuckle OpenAPI/Swagger documentation

### `/api-cs-tests`
C# test project for the .NET API
- xUnit-based tests for repository and API behavior
- Runs via `make test-cs`
- References `/api-cs` as the system under test

### `/api-py`
FastAPI backend API server (port **3000**, optional track)
- Port of the TypeScript API using Pydantic models, async repositories, and APIRouters
- aiosqlite with shared migration SQL
- FastAPI built-in OpenAPI/Swagger documentation

### `/api-java`
Spring Boot 3 backend API server (port **3000**, optional track)
- Port of the TypeScript API using Java records, JdbcTemplate repositories, and @RestControllers
- sqlite-jdbc with shared migration SQL
- SpringDoc OpenAPI documentation

### `/database`
Shared database schema — used by all API variants
- `migrations/` — SQL migration files applied in order at startup
- `seed/` — SQL seed data files for initial data population

### `/frontend`
React 18 TypeScript frontend application (port **5137**)
- Vite build tool for fast development and optimized production builds
- Tailwind CSS for styling
- Configurable API URL via `VITE_API_URL` environment variable (targets any API variant)

### `/docs`
Architecture and development documentation
- System architecture overview
- Database design and SQLite integration
- Build and test procedures

### `Makefile`
Build automation supporting all language variants, with shell-specific requirements. It is optional for the direct npm setup below.

## Quick Start

Use a **local GitHub Copilot app session**, as described in [Challenge 1](../challenges/challenge-01.md). No fork, team repository, push, or pull request is required. The recommended track is the TypeScript API plus frontend with **Node.js 22.20+ within 22.x, or 24.12+ within 24.x**, and bundled npm. The app does not install these runtimes.

In a terminal starting at the session root:

```text
cd src
cd api-ts
npm ci
npm run build
npm run dev
```

In a second terminal starting at the session root:

```text
cd src
cd frontend
npm ci
npm run build
npm run dev
```

Open <http://localhost:5137> and <http://localhost:3000/api/products>. Restart the API after backend edits; its development command is not a watcher.

See the [build and test guide](docs/build.md) for exact baseline test commands, Playwright browser installation and the Make-free test path, runtime evidence, troubleshooting, optional language tracks, and Make shortcuts. VS Code and local Dev Containers are optional; Codespaces and cloud execution are not part of this event.

## API Variants — Port Reference

| Variant    | Port | Framework             | Language   |
|------------|------|-----------------------|------------|
| TypeScript | 3000 | Express.js            | TypeScript |
| C#         | 3000 | ASP.NET Core .NET 10  | C#         |
| Python     | 3000 | FastAPI               | Python     |
| Java       | 3000 | Spring Boot 3         | Java       |
| Frontend   | 5137 | React 18 + Vite       | TypeScript |

All API variants expose the same REST endpoints and connect to a SQLite database at `./data/app.db` by default. Override with the `DB_FILE` environment variable.

Swagger/OpenAPI docs are available at `/api-docs` for TypeScript and Java, `/docs` for Python, and `/api-docs.json` for C#.

## Technology Stack

- **TypeScript API**: Node.js, Express.js, better-sqlite3
- **C# API**: .NET 10, ASP.NET Core, Microsoft.Data.Sqlite, Swashbuckle
- **Python API**: Python 3.13 in the Dev Container, FastAPI, aiosqlite, Pydantic v2; no project Python minimum is declared, so use the [optional track guidance](docs/build.md#optional-api-tracks)
- **Java API**: Java 17, Spring Boot 3, sqlite-jdbc, SpringDoc OpenAPI
- **Frontend**: React 18, Vite, Tailwind CSS, Playwright (E2E)
- **Database**: SQLite (shared schema in `/database`)
