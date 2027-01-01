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

A page whose data is all cached with `'use cache'`, like the gallery, awaits its query at the top and needs no loading state: it is prerendered completely. How a page reads request data (cookies, headers, `searchParams`) or uncached data depends on how much of it needs the data:

- **Nearly everything:** make the page `async`, await the query at the top, and put a `loading.tsx` beside it, usually re-exporting the shared one. Don't add a component only to have something to wrap in `<Suspense>`.
- **Only a part, with fixed content around it:** read the data in a component for that part, inside `<Suspense>`, so the rest shows immediately. If that component isn't a feature of its own, it stays in `page.tsx` without being exported.

A `loading.tsx` higher up isn't enough: it isn't shown when navigating between two pages below it, and the old page stays without feedback until the data is there. `export const instant = false` only silences the development warning about this; it doesn't fix it.

## Caching and navigation

Switching between pages must feel like an app: no loading state for data the browser already had or could have loaded before the click. `cacheComponents` and `partialPrefetching` are on, so `LinkButton` and `NavigationLink` load a page's prerendered and cached content ahead.

- Data that is the same for every visitor uses `'use cache'` with an explicit `cacheLife`, like `getShowcase`. Never use it for a user's data unless the verified user or workspace ID is part of the arguments.
- Queries for the signed-in user's data use `'use cache: private'` with `cacheLife({stale: 5 * 60})`. This keeps the result in the browser's memory, not on the server. With less than five minutes, links no longer load it ahead. `cookies()` and `headers()` are allowed inside, `connection()` isn't.
- Server Actions that change such data call `refresh()` from `next/cache`, including actions of other features that affect it.
- Changes from another device, including removed permissions, take up to five minutes to show. Leave the cache out where that is too old, such as live data. Server Actions always check the session and permissions in the database, whatever the page shows.
- Put the cache in the query and the work in a service. Tests, Server Actions, and Route Handlers call the service, because `cacheLife` only works inside a cached function.
- Data that depends on `params` or `searchParams` isn't loaded ahead by default. Use `prefetch={true}` on a link only where the extra requests are worth it.
- Loading states are still needed for direct visits and for clicks before the data is there.
- Next.js keeps the last few pages mounted but hidden. Their state, including form input and open dialogs, is still there on return, and their effects run again. Don't let an effect repeat something like moving the focus (see `ProjectForm`).
- A Route Handler without request data is prerendered. Call `await connection()` if it must run on each request, like `api/health`.
- `next dev` doesn't load links ahead. Test navigation with `npm run build` and `npm start`. Mail templates aren't part of the module graph, so a changed one shows in the gallery only after a hard reload.

## Data flow

- Read: page → query → service/config → serializable props.
- Write: form → Server Action → service validation → model validation → DTO → result UI.
- Only explicit DTO fields cross to the client (dates as ISO strings, IDs as strings), never Mongoose documents or config.
- Expected errors are returned as `ActionResult` with optional field messages. Unexpected errors throw a generic message. Use `unstable_rethrow` so redirects and not-found still work.
- Validate on the server even values the server rendered; client validation only helps the user.
- Revalidation and `refresh()` don't update client state initialized from props; reconcile it explicitly and keep one source of truth.
- Use atomic updates or version checks where concurrent writes matter. Schema changes state how they stay compatible; there is no migration runner.

## Server/client boundaries

- Folder placement doesn't make a module client-safe: types and pure validation are, config, models, and services aren't.
- A component rendered inside an existing `'use client'` boundary doesn't need its own directive.

## Decisions worth knowing

- **Stateless showcase:** the example validates a model but never saves it or sends mail, so the public app runs without a database or SMTP. The live adapters are building blocks for real projects.
- **Lazy config:** env is validated when used, so missing optional integrations don't break unrelated pages.
- **Mail:** each template is an `.html` and a `.txt` file; HTML templates wrap themselves in `base.html` and reuse `components`. Subject, inbox preview, and footer reason live in `mail.service.ts`. Styles are inline because many clients ignore `<style>`, which only adds dark mode and phone spacing. Template names are allowlisted and HTML variables escaped. `next.config.ts` traces `07_mailtemplates` into the build, so moving it means updating both.
- **Theme:** GuildMarket palette and dark theme by default. Pages are prerendered for everyone, so an `InlineScript` in the root layout applies the theme cookie before the first paint. Components read it with `useTheme`, never with `cookies()`. Tokens sit on the document so native dialogs inherit them.
- **UI states:** loading, empty, and error states are part of every feature (`Skeleton`, `EmptyState`, `ErrorMessage`).
- **Fields:** `Field` owns the moving label, hint, and error for `TextInput`, `TextArea`, `SelectInput`, and new labelled inputs. `className` lands on its outermost element. They show failed native validation (`required`, `type`, `minLength`, `pattern`) as their own field error instead of the browser's popup, through `useFieldValidation`, which new labelled inputs use too (`invalidMessage` of `TextInput` replaces the general text). Forms only pass `error` for messages from the server.
- **Reduced motion:** `globals.css` disables transitions and animations, so content must be visible and usable without an animation finishing.
- **Animated icons:** clip looping `transform` animations with `contain: paint` and don't put `transform` transitions on SVG paths with a non-scaling stroke. Both create oversized GPU layers that can freeze the page.
- **Disclosure:** `Accordion` for a heading that shows or hides content, `SlideDown` for panels a component opens itself, and `Dialog` forms that save on their own instead of separate settings screens. Triggers that expand content use `Chevron`.
- **Tests:** Node tests import utils through `@backend/utils/*` instead of the barrel, which pulls in Next.js navigation code.
- **Deploy:** CI runs checks, then publishes the Docker image to GHCR as `latest` and as the package version. `npm version` syncs the tag in `compose.yaml`. Portainer pulls it and checks `/api/health`.
