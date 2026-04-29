# AGENTS.md

Operational guide for coding agents working in this repository.

## Project Snapshot

- Stack: Node.js (CommonJS), Express 5, PostgreSQL (`pg`).
- Entry point: `servidor.js`.
- App wiring: `src/app.js`.
- Layered structure: routes -> controllers -> services -> repositories -> database.
- Domain model: `src/models/producto.model.js`.
- Error middleware: `src/middlewares/error.middleware.js`.

## Repository Layout

- `servidor.js`: starts HTTP server on port `3000`.
- `src/app.js`: middleware setup, route mount, error handler.
- `src/routes/producto.routes.js`: HTTP route definitions.
- `src/controllers/producto.controller.js`: request/response handlers.
- `src/services/producto.service.js`: business logic and validation flow.
- `src/repositories/producto.repository.js`: SQL access.
- `src/config/database.js`: PostgreSQL pool configuration.
- `src/models/producto.model.js`: entity class and `validar()` method.

## Build, Run, Lint, Test Commands

Current `package.json` scripts:

- `npm start` -> runs `node servidor.js`.
- `npm run dev` -> runs `nodemon servidor.js`.

Install dependencies:

- `npm install`

Run in development:

- `npm run dev`

Run in production-like local mode:

- `npm start`

### Lint / Format Status

- No lint tool is currently configured (no ESLint script/config found).
- No formatter is currently configured (no Prettier script/config found).

### Test Status

- No project test framework is currently configured.
- No `test` script exists in `package.json`.
- No tests were found under `src/`.

### Single-Test Execution (when tests are added)

Because tests are not set up yet, single-test commands are "future pattern" only.

If using Node's built-in runner (`node:test`):

- All tests: `node --test`
- Single file: `node --test path/to/file.test.js`
- Filter by test name: `node --test --test-name-pattern="partial name"`

If using Jest in the future:

- All tests: `npx jest`
- Single file: `npx jest path/to/file.test.js`
- Single test name: `npx jest -t "partial test name"`

## Environment and Database Notes

- `src/config/database.js` currently contains hardcoded DB credentials.
- Preferred pattern for new code: read from environment variables via `dotenv`.
- Expected DB schema (from project notes):
  - Database: `tienda`
  - Table: `productos(id SERIAL PRIMARY KEY, nombre VARCHAR(100), precio NUMERIC, imagen TEXT)`

Suggested env vars for future alignment:

- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `PORT`

## Code Style and Conventions

Follow existing project style unless explicitly refactoring.

### Module System and Imports

- Use CommonJS (`require`, `module.exports`) consistently.
- Keep imports at top of file.
- Group imports: external packages first, then local modules.
- Prefer `const` for imports and functions not reassigned.

### Formatting

- Use semicolons.
- Use 2-space indentation.
- Prefer single quotes for strings, except template literals when needed.
- Keep functions focused and short.
- Preserve readable line lengths; split long SQL and object literals sensibly.

### Naming

- Files use lowercase with dots by layer, e.g. `producto.service.js`.
- Route/controller/service methods use Spanish verb-based names:
  - `obtenerProductos`, `crearProducto`, `actualizarProducto`, `eliminarProducto`.
- Classes use PascalCase (`Producto`).
- Variables and functions use camelCase.
- Constants use UPPER_SNAKE_CASE (`PORT`).

### Layer Responsibilities

- Routes: declare endpoints and map to controllers only.
- Controllers: parse `req`, call service, send HTTP response, `next(error)` on failures.
- Services: business rules, validation, orchestration of repository calls.
- Repositories: database access only; keep SQL parameterized.
- Models: domain validation and entity shape.
- Middleware: centralized cross-cutting logic (errors, auth, etc.).

### Error Handling

- Use `try/catch` in async controllers and pass errors with `next(error)`.
- Throw `Error` instances from services/models for invalid states.
- Avoid swallowing errors silently.
- Keep user-facing error messages clear and actionable.
- Prefer differentiated HTTP status codes when extending middleware (400/404/500).

### Validation and Types

- Runtime validation is currently model-based (`Producto.validar()`).
- Validate all external inputs (`req.body`, `req.params`) before persistence.
- Keep numeric checks explicit (`typeof value === 'number'` and range checks).
- If introducing TypeScript later, keep strict types at service/model boundaries.

### Database and SQL

- Always use parameterized queries (`$1`, `$2`, ...).
- Never concatenate untrusted input into SQL strings.
- Return only required fields when possible; avoid over-fetching.
- Keep repository methods deterministic and side-effect minimal.

### API Behavior

- Existing routes are mounted under `/api`.
- Maintain REST semantics:
  - `GET /productos`
  - `GET /productos/:id`
  - `POST /productos`
  - `PUT /productos/:id`
  - `DELETE /productos/:id`
- Use `201` for successful creation responses.

## Security and Secrets

- Do not commit credentials, tokens, or `.env` contents.
- Replace hardcoded DB secrets with env vars when modifying DB config.
- Avoid logging sensitive request data.

## Agent Workflow Guidance

- Before editing, read nearby files in the same layer for consistency.
- Prefer minimal, targeted changes over broad refactors.
- If adding scripts/tools (lint/test), update this file and `package.json` together.
- When adding tests, document exact single-test command in this file.

## Cursor/Copilot Rules Check

Checked for:

- `.cursor/rules/`
- `.cursorrules`
- `.github/copilot-instructions.md`

Result at time of writing:

- No Cursor or Copilot instruction files were found in this repository.

If these files are added later, merge their directives into this document and treat them as higher-priority local policy.
