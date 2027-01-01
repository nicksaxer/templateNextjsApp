# Architecture

Setup lives in the README, agent rules in AGENTS.md, and feature details beside their code. Update this file only for lasting conventions, not feature lists or task progress.

## Layout

| Location | Purpose |
| --- | --- |
| `src/app` | Routes, each `page.tsx` assembling its page from `src/frontend`; HTTP endpoints (`api/health`) |
| `src/app/(frontend)` | Root layout, `globals.css`, error/loading/not-found pages |
| `src/app/(frontend)/(public)` | Public pages |
| `src/frontend/layout` | The frame around every page: container, footer |
| `src/frontend/library` | Reusable `inputs`, `elements` (including `Alert` with `showAlert`/`showConfirm`), `animations`; no knowledge of a feature |
| `src/frontend/modules` | Complete features, never whole pages; `Showcase` holds the gallery's examples |
| `src/frontend/utils` | Browser-safe helpers and hooks |
| `src/backend/00_config` | App metadata, lazily validated env, MongoDB connection, example constants |
| `src/backend/01_types` | DTOs and `ActionResult`; safe for type-only client imports |
| `src/backend/02_models` | Mongoose schemas |
| `src/backend/03_services` | Business logic, persistence, mail rendering/delivery |
| `src/backend/04_queries` | Read entry points for Server Components |
| `src/backend/05_actions` | Server Actions: parse FormData, call services, return results |
| `src/backend/06_utils` | Validation, `AppError`, error conversion |
| `src/backend/07_mailtemplates` | Handlebars base, partials, allowlisted templates |
| `scripts` | Dev launcher, Node tests (`scripts/tests`), Compose version hook |
| `public` | Static assets served directly |
| `docs` | This file |

The layers are ordered by responsibility, not a chain every call must pass through. Services may access data directly; don't add a repository layer. New domain code goes in feature folders inside the existing layers.

## Pages and modules

`(public)/page.tsx` is the example to follow.

- A page is assembled directly in the default export of its `page.tsx`. It owns the metadata, container, headings, order of the features, dividers, redirects, and calls to the queries. Styles for that arrangement go in `page.module.css` beside it.
- A module is one feature. It gets its data as props and doesn't know which page it is on. Don't create a module that loads a page's data, combines several features, or is all that a `page.tsx` renders. One feature that happens to fill a page is fine.
- A module's `index.ts` exports what pages use. A component that calls a specific Server Action itself is a feature, like `ProjectForm`. If it receives the action as a prop, it can live in `library`.
- Queries and Server Actions stay in the backend. A page may call a query that is `server-only` and returns only the fields the page needs; one that reads private data must also check the session itself. No database access or inline `'use server'` functions in a page.

How a page reads request data depends on how much of it needs the data:

- **Nearly everything:** make the page `async` and await the query at the top. Don't add a component only to have something to wrap in `<Suspense>`.
- **Only a part, with fixed content around it:** read the data in a component for that part, inside `<Suspense>`, so the rest shows immediately. If that component isn't a feature of its own, it stays in `page.tsx` without being exported, like `ServerExamples`.

### Navigation

Switching between pages must feel like an app: a click gets an immediate response, and the old page never stays without feedback.

- Link with `LinkButton` or `NavigationLink`, which load pages ahead. Pages that read request data load only up to their `loading.tsx`.
- So every page that reads request data, in either of the two ways, needs a `loading.tsx` in its own folder, usually re-exporting the shared one. One higher up isn't enough: it isn't shown when navigating between two pages below it, and the old page stays until the server responds.
- `next dev` doesn't load links ahead. Test navigation with `npm run build` and `npm start`.

## Data flow

- Read: page → query → service/config → serializable props.
- Write: form → Server Action → service validation → model validation → DTO → result UI.
- Only explicit DTO fields cross to the client (dates as ISO strings, IDs as strings), never Mongoose documents or config.
- Expected errors are returned as `ActionResult` with optional field messages. Unexpected errors throw a generic message. Use `unstable_rethrow` so redirects and not-found still work.
- Validate on the server even values the server rendered; client validation only helps the user.
- Revalidation doesn't update client state initialized from props; reconcile it explicitly and keep one source of truth.
- Use atomic updates or version checks where concurrent writes matter. Schema changes state how they stay compatible; there is no migration runner.

## Server/client boundaries

- Folder placement doesn't make a module client-safe: types and pure validation are, config, models, and services aren't.
- A component rendered inside an existing `'use client'` boundary doesn't need its own directive.

## Decisions worth knowing

- **Stateless showcase:** the example validates a model but never saves it or sends mail, so the public app runs without a database or SMTP. The live adapters are building blocks for real projects.
- **No Cache Components:** `cacheComponents` and `partialPrefetching` are off, so `'use cache'`, `'use cache: private'`, `cacheLife`, and `instant` don't work here, and a page that reads request data is loaded again on each click. Turning them on means the root layout and the gallery can no longer await the theme cookie, and `getShowcase`, which creates a timestamp, must be cached or wait for the request. Also then, `export const instant = false` only hides a missing loading state.
- **Lazy config:** env is validated when used, so missing optional integrations don't break unrelated pages.
- **Mail:** each template is an `.html` and a `.txt` file; HTML templates wrap themselves in `base.html` and reuse `components`. Subject, inbox preview, and footer reason live in `mail.service.ts`. Styles are inline because many clients ignore `<style>`, which only adds dark mode and phone spacing. Template names are allowlisted and HTML variables escaped. `next.config.ts` traces `07_mailtemplates` into the build, so moving it means updating both.
- **Theme:** GuildMarket palette and dark theme by default, rendered on the server from a cookie. This is the one request read a layout awaits, and it makes every page below render per request. Tokens sit on the document so native dialogs inherit them.
- **UI states:** loading, empty, and error states are part of every feature (`Skeleton`, `EmptyState`, `ErrorMessage`).
- **Fields:** `Field` owns the moving label, hint, and error for `TextInput`, `TextArea`, `SelectInput`, and new labelled inputs. `className` lands on its outermost element.
- **Reduced motion:** `globals.css` disables transitions and animations, so content must be visible and usable without an animation finishing.
- **Animated icons:** clip looping `transform` animations with `contain: paint` and don't put `transform` transitions on SVG paths with a non-scaling stroke. Both create oversized GPU layers that can freeze the page.
- **Disclosure:** `Accordion` for a heading that shows or hides content, `SlideDown` for panels a component opens itself, and `Dialog` forms that save on their own instead of separate settings screens. Triggers that expand content use `Chevron`.
- **Tests:** Node tests import utils through `@backend/utils/*` instead of the barrel, which pulls in Next.js navigation code.
- **Deploy:** CI runs checks, then publishes the Docker image to GHCR as `latest` and as the package version. `npm version` syncs the tag in `compose.yaml`. Portainer pulls it and checks `/api/health`.
