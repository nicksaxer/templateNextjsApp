# Architecture

Setup lives in the README, agent rules in AGENTS.md, and feature details beside their code. Update this file only for lasting conventions, not feature lists or task progress.

## Layout

| Location | Purpose |
| --- | --- |
| `src/app` | Routes, root layout, error/loading boundaries, HTTP endpoints (`api/health`) |
| `src/app/(frontend)` | Root layout, `globals.css`, error/loading/not-found pages |
| `src/app/(frontend)/(public)` | Public pages |
| `src/frontend/components/layout` | Shared container |
| `src/frontend/components/modules` | Complete features: `Showcase` (the gallery), `Alert` (`showAlert`/`showConfirm`) |
| `src/frontend/components/ui` | Reusable `inputs`, `elements`, `animations` |
| `src/frontend/utils` | Browser-safe helpers |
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
- **Lazy config:** env is validated when used, so missing optional integrations don't break unrelated pages.
- **Mail:** each template is an `.html` and a `.txt` file; HTML templates wrap themselves in `base.html` and reuse `components`. Subject, inbox preview, and footer reason live in `mail.service.ts`. Styles are inline because many clients ignore `<style>`, which only adds dark mode and phone spacing. Template names are allowlisted and HTML variables escaped. `next.config.ts` traces `07_mailtemplates` into the build, so moving it means updating both.
- **Theme:** GuildMarket palette and dark theme by default, rendered on the server from a cookie. Tokens sit on the document so native dialogs inherit them.
- **UI states:** loading, empty, and error states are part of every feature (`Skeleton`, `EmptyState`, `ErrorMessage`).
- **Fields:** `Field` owns the moving label, hint, and error for `TextInput`, `TextArea`, `SelectInput`, and new labelled inputs. `className` lands on its outermost element.
- **Reduced motion:** `globals.css` disables transitions and animations, so content must be visible and usable without an animation finishing.
- **Animated icons:** clip looping `transform` animations with `contain: paint` and don't put `transform` transitions on SVG paths with a non-scaling stroke. Both create oversized GPU layers that can freeze the page.
- **Disclosure:** `Accordion` for a heading that shows or hides content, `SlideDown` for panels a component opens itself, and `Dialog` forms that save on their own instead of separate settings screens. Triggers that expand content use `Chevron`.
- **Tests:** Node tests import utils through `@backend/utils/*` instead of the barrel, which pulls in Next.js navigation code.
- **Deploy:** CI runs checks, then publishes the Docker image to GHCR as `latest` and as the package version. `npm version` syncs the tag in `compose.yaml`. Portainer pulls it and checks `/api/health`.
