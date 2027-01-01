# Agent instructions

Read `docs/architecture.md` before changing structure, data flow, or server/client boundaries.

## Code style

- TypeScript, four-space indentation, single quotes, semicolons.
- Keep signatures, calls, imports, and destructuring on one line when readable.
- Compact guards: `if (invalid) {throw new AppError(...);}`
- CSS: four-space indentation, one declaration per line, a blank line between rules. Never single-line blocks.
- Use the `tsconfig.json` aliases across features/layers and in tests; relative imports within a feature.
- Join class names with `cx` from `@frontend/utils/classNames`.
- Type form submit handlers with `SubmitEvent`.
- No `any`, unchecked casts, or suppressions.
- Prefer native HTML controls and behavior.
- Comment non-obvious intent and tradeoffs, not what the code does.

## Where code goes

- `src/app/**/page.tsx`: assembles the page from modules and library components directly in its default export, and calls the queries for its data. Never create a module that is a whole page (no `modules/Profile/Profile.tsx` that `page.tsx` only wraps).
- `src/frontend/modules`: one complete feature each (e.g. `ProjectForm` and `MailGallery` in `Showcase`), which gets its data as props.
- `src/frontend/library`: reusable `inputs`, `elements`, and `animations`. Look here before building a new component.
- `src/frontend/layout`: container, footer. `src/frontend/utils`: browser-safe helpers and hooks.
- `src/backend`: reads go in `04_queries`, mutations in `05_actions`, business logic and persistence in `03_services`. Config, types, models, utils, and mail templates have their own numbered folders.
- Follow "Pages and modules" in `docs/architecture.md`; `src/app/(frontend)/(public)/page.tsx` is a good example.

## Scope and working approach

- Unless explicitly instructed to work directly on the current branch, immediately enter an isolated Git worktree on a new descriptive branch (e.g., `claude/<short-name>` or `codex/<short-name>`) off `main` before making any edits, keeping the main working directory untouched.
- Complete the requested change, including relevant verification and documentation.
- Keep changes focused. Avoid unrelated cleanup, renaming, formatting, dependency upgrades, or architectural refactors. Include them only when necessary for the requested change or explicitly requested by the user.
- Reuse existing components, utilities, types, validation, and error handling before introducing alternatives.
- Prefer straightforward implementations. Introduce abstractions when they solve a concrete problem in the current task.
- Resolve routine implementation choices using repository conventions. Ask when missing information materially changes the intended behavior or scope.
- Preserve unrelated work already present in the working directory.
- Keep feature-specific rules within the relevant feature's documentation or scoped instructions.

## UI

- Keep the look: Rubik, the original palette variables, accent borders, 2px or 3px borders where visually possible and appealing, moving input labels, button hover styles, the number stepper, themed native selects, compact switches. Don't swap in a new design system.
- Every styled component gets an adjacent, same-named CSS Module. `page.module.css` is for a page's arrangement. Shared values come from tokens in `globals.css`.
- Use `showAlert`/`showConfirm` for notices and confirmations, and `Dialog` for modal forms.
- Icons are Font Awesome definitions passed as `icon={faName}`. Use `Button` for actions and `LinkButton` for navigation.
- Status variants use the shared `Tone` (`info`, `grey`, `success`, `warning`, `error`); `danger` is only for destructive buttons.
- Gallery-only examples live in `modules/Showcase`.

## Server

- Config with credentials, models, services, queries, and server utils are `server-only`. Client Components import only types and Server Actions.
- Server Components by default; Client Components only for browser APIs, events, or interactive state.
- Pages read through queries (or a service when there is no query), never models or the database, and never fetch the app's own API.
- Never read request data or uncached data at the top of a layout. A page may await its query at the top when nearly all of its content needs it, with a `loading.tsx` beside it unless the data is cached with `'use cache'`; otherwise read the data in a component inside `<Suspense>`.
- Switching between pages must feel like an app, without loading again. Queries for data that is the same for everyone use `'use cache'` with `cacheLife`. Queries for the signed-in user's data use `'use cache: private'` with `cacheLife({stale: 5 * 60})`, and actions that change it call `refresh()`. See "Caching and navigation" in `docs/architecture.md`.
- Server Actions for UI mutations; Route Handlers only when an HTTP interface is needed.
- Don't swallow framework control flow such as `redirect()` in `try`/`catch`.
- After mutations, revalidate affected server data and sync client state.
- Validate untrusted input on the server and return `ActionResult`/`AppError`.
- There is no auth. Protected operations must establish identity on the server and check ownership; hidden UI is not authorization.
- The showcase stays stateless: no database writes, and mail previews never send.

## Checks

- Node.js 24 and npm; install with `npm ci`.
- Run `npm run check` (lint, types, tests). Also run `npm run build` for routing, config, dependency, or server/client changes.
- Keep `scripts/tests` small: core behavior, security, data integrity. Don't add a permanent test for every change. Never weaken checks to pass.
- Verify UI, styling, and animations in a browser when available; keep temporary checks and fixtures out of the repo.
- Keep secrets out of code. When a convention changes, update `.env.example`, README, and `docs/architecture.md`.
- Report which checks actually ran, and say when something was only verified locally or with mocks. Never claim an unperformed check passed.

## Delivery

- Review the final diff for accidental changes before finishing.
- Unless told to skip it, commit in the worktree, push the branch to `origin`, and open a PR against `main` (`gh pr create`). Summarize behavior, reason, verification, and the PR link.
- Never merge or deploy without the user's go-ahead.
- Update this file when shared conventions change.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
