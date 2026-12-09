<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Inctagram project rules

The approved architecture and full slice tree are documented in [README.md](README.md#project-architecture). Follow that tree unless a task explicitly authorizes an architectural change. This is Feature-Sliced Design adapted to Next.js App Router: `app → views → widgets → features → entities → shared`. Use `views` for the FSD Pages role; do not introduce a `pages` layer or new architectural layers. Do not add, remove, or rename approved business slices without team lead agreement. Create inner segments such as `ui`, `api`, `model`, `lib`, and `config` only when needed; do not add empty segments or files without a practical purpose. Keep each layer's responsibility as described in README.

### Imports and Public API

- Import only from lower layers; never import from a higher layer. Do not directly import between independent business slices of one layer. Compose them at a higher layer instead. Avoid cyclic dependencies.
- Expose implemented business slices through their own Public API. Use `@/features/create-post` from another slice, not `@/features/create-post/ui/CreatePostModal`. Do not add empty Public APIs or layer-wide barrels. Prefer explicit named exports.
- Use the existing `@/*` alias for cross-slice imports. Relative imports within a slice are allowed and should not route through that slice's own Public API if doing so creates a cycle.
- `app` and `shared` are segment-based layers; their segments may interact within the layer when responsibilities remain distinct and dependencies are acyclic. Use Entity cross-import APIs (`@x`) only for justified Entity-to-Entity links, not as a routine escape from FSD boundaries.
- For example, `widgets/interactive-post → features/like-post` is allowed; `features/sign-in → widgets/header` and `widgets/header → widgets/notifications-panel` are forbidden.

### Next.js boundaries

Read the relevant installed Next.js guide as required above. Preserve Next.js special file names and App Router behavior. Respect Server and Client Component boundaries when designing slice Public APIs. Add `'use client'` only when needed; do not make an entire layer client-side without a reason. Do not change routing or layouts outside the assigned task.

### UI Kit and Shared UI

The separate UI Kit and Inctagram app develop in parallel. Do not block an assigned app task merely because a library component is not ready. For UI work, check `shared/ui` and, if already connected, the UI Kit for a suitable component. Reuse a suitable existing component. If none exists and the task needs a universal component, a local implementation in `shared/ui` is allowed. `shared/ui` may hold UI Kit re-exports, app-local universal components, temporary implementations, adapters, and wrappers. Put business-specific UI in the owning FSD slice, and never put UI Kit code in `shared/lib`.

Follow the agreed design system, Code Style, accessibility requirements, and Next.js compatibility. Coordinate temporary interfaces with UI Kit developers, avoid unnecessary duplication, and keep public interfaces stable where practical. When a library component becomes available, check compatibility and migration before replacing a local component; use an adapter when appropriate. App-specific universal components may stay local. Do not install new UI libraries without authorization, mass-replace local components, make unjustified breaking API changes, invent imports from an unpublished UI Kit, or add placeholder components or dependencies outside the assigned task.

### Code style and scope

Follow the [IT-Incubator React Code Style](https://code-style.it-incubator.io/react/) and the project naming conventions in README: kebab-case slices, lowercase segments, PascalCase component files, camelCase hooks and helpers, CONSTANT_CASE where applicable, `.types.ts` types, `.test.ts` or `.test.tsx` tests, `.stories.tsx` stories, and future `.module.scss` SCSS Modules. Prefer named exports unless Next.js or another framework requires a default export. Honor the existing ESLint, Prettier, Stylelint, and TypeScript configurations; do not change them solely to bypass implementation errors.

Stay within the assigned task and preserve existing behavior. Avoid unapproved refactors, architecture changes, dependency installations or updates, and unrelated build or infrastructure changes. Report unrelated problems instead of fixing them without a separate task.

### Validation, Git, and security

Use existing package scripts for checks relevant to the task. Check TypeScript, linting, formatting, relevant tests, and a production build when appropriate. Review the Git diff, report failures, and never claim an unrun check passed. Do not run `git commit`, `git push`, `git merge`, `git rebase`, switch branches, delete user changes, use destructive Git commands, or change system settings without explicit authorization. Explicit task instructions take precedence for ordinary actions they authorize. Never add secrets, tokens, private keys, local certificates, or confidential files to Git, and never print secret contents in terminal output or reports.

### SCRUM-37 deployment

Use Node.js 24.23.0 LTS from `.nvmrc` and pnpm 11.23.0. Install dependencies with `pnpm install --frozen-lockfile`; use the existing `pnpm dev` for local development and `pnpm run build:production` for a production build. The quality-check commands are listed in README.

Production uses Docker, Jenkins, and Kubernetes. The Next.js container listens on port 3000; the existing Service maps port 4503 to targetPort 3000. Verify the Jenkins job settings before using the IT-Incubator PR comment `Run Build Production`. Merge only after successful deployment and verification of the published application; do not treat the intended production URL as proof that publication or HTTPS already works.
