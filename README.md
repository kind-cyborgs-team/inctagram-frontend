# Inctagram Frontend

Inctagram Frontend is the frontend application for the Inctagram social network. It uses Next.js App Router and an adapted Feature-Sliced Design (FSD) structure. The project currently provides a technical foundation for future development; social network features have not yet been implemented.

## Table of Contents

- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Architecture](#project-architecture)
- [Code Quality and Formatting](#code-quality-and-formatting)
- [Git Hooks](#git-hooks)
- [Testing](#testing)
- [Dependency Management](#dependency-management)
- [Git Workflow](#git-workflow)
- [Verification Before a PR](#verification-before-a-pr)
- [Production Deployment](#production-deployment)
- [Planned Integrations](#planned-integrations)
- [Documentation](#documentation)

## Tech Stack

Versions below are declared in `package.json`. A caret (`^`) denotes a compatible version range.

| Area         | Tool                  | Version          | Purpose                            |
| ------------ | --------------------- | ---------------- | ---------------------------------- |
| Core         | Next.js               | 16.4.6           | App Router and application build   |
| Core         | React                 | 19.3.0           | UI rendering                       |
| Core         | Node.js               | 24.23.0 LTS      | Development and production runtime |
| Core         | TypeScript            | ^5               | Type checking                      |
| Core         | CSS and CSS Modules   | Next.js built-in | Global and locally scoped styles   |
| Core         | pnpm                  | 11.23.0          | Dependency management              |
| Code quality | ESLint                | ^9               | JavaScript and TypeScript analysis |
| Code quality | Prettier              | ^3.10.1          | Code formatting                    |
| Code quality | Stylelint             | 17.16.0          | CSS validation                     |
| Git hooks    | Husky                 | 9.1.7            | Local Git hook setup               |
| Git hooks    | lint-staged           | 17.6.3           | Checks on staged files             |
| Testing      | Vitest                | 4.1.12           | Test runner                        |
| Testing      | Vite                  | 7.3.8            | Test infrastructure only           |
| Testing      | React Testing Library | 16.3.3           | React component tests              |
| Testing      | jsdom                 | 29.1.1           | Browser-like test environment      |
| Testing      | jest-dom              | 7.0.1            | DOM assertions                     |
| Testing      | user-event            | 14.6.13          | User interaction simulation        |

Next.js builds and serves the application. Vite is used only by the test infrastructure.

## Prerequisites

- Git
- Node.js 24.23.0 LTS (see `.nvmrc`)
- pnpm 11.23.0

Use the versions declared in `.nvmrc` and `package.json`. Install dependencies with pnpm using the committed lockfile.

## Getting Started

```bash
git clone https://github.com/kind-cyborgs-team/inctagram-frontend.git
cd inctagram-frontend
pnpm install --frozen-lockfile
pnpm dev
```

Open `https://dev.realtproperties.uk:3000` after configuring the local domain and HTTPS as described below. If port 3000 is occupied, check the terminal for the port selected by Next.js. The current home page is `src/app/page.tsx`.

The `prepare` script runs during dependency installation and configures Husky in the local Git repository.

## Available Scripts

| Command                          | Purpose                                     | Effect on files                                    |
| -------------------------------- | ------------------------------------------- | -------------------------------------------------- |
| `pnpm install --frozen-lockfile` | Install dependencies from the lockfile      | Writes `node_modules` and prepares Husky           |
| `pnpm dev`                       | Start the Next.js development server        | May generate ignored Next.js files                 |
| `pnpm build`                     | Create a production build with Next.js      | Writes ignored build output                        |
| `pnpm run build:production`      | Create the production deployment build      | Writes ignored build output                        |
| `pnpm start`                     | Serve an existing production build          | Does not format source files                       |
| `pnpm lint`                      | Run ESLint                                  | Checks only                                        |
| `pnpm lint:css`                  | Run Stylelint on `src/**/*.css`             | Checks only                                        |
| `pnpm lint:css:fix`              | Run Stylelint with automatic fixes          | May change CSS files                               |
| `pnpm format`                    | Run Prettier across the project             | May change source and documentation files          |
| `pnpm format:check`              | Check Prettier formatting                   | Checks only                                        |
| `pnpm test`                      | Run Vitest once                             | Checks only; may write ignored cache files         |
| `pnpm test:watch`                | Run Vitest in watch mode                    | Checks only; may write ignored cache files         |
| `pnpm exec next typegen`         | Generate Next.js types for TypeScript       | Writes ignored Next.js files                       |
| `pnpm exec tsc --noEmit`         | Check TypeScript without emitted JavaScript | Checks only; may write an ignored TypeScript cache |
| `pnpm run prepare`               | Set up Husky for the local repository       | Updates local hook files and `core.hooksPath`      |

## Local Domain & HTTPS

To ensure cookies and authentication work properly with the backend, the development server runs over HTTPS on `dev.realtproperties.uk`.

Before running `pnpm dev` for the first time, add the following entry to your system `hosts` file:

```text
127.0.0.1 dev.realtproperties.uk
```

- **Windows:** `C:\Windows\System32\drivers\etc\hosts` (open your editor as Administrator)
- **macOS / Linux:** `/etc/hosts` (edit via `sudo nano /etc/hosts`)

After saving the file, run `pnpm dev`, accept the local SSL certificate prompt when asked, and open `https://dev.realtproperties.uk:3000`.

> **Note:** If you use a VPN (system-wide or browser extension), disable it before opening the local domain, as it may route traffic through an external server and block access to `dev.realtproperties.uk`.

## Project Architecture

Inctagram uses [Feature-Sliced Design (FSD)](https://feature-sliced.github.io/documentation/) adapted to Next.js App Router. The six layers, from highest to lowest, are App, Views, Widgets, Features, Entities, and Shared. Follow the [IT-Incubator React Code Style](https://code-style.it-incubator.io/react/) alongside the project conventions below.

```text
app
  ↓
views
  ↓
widgets
  ↓
features
  ↓
entities
  ↓
shared
```

A layer may depend on layers below it, never on layers above it. The architecture is a starting scaffold for the user-facing Inctagram application; SuperAdmin is outside this scope. A directory in the following tree does not imply that its feature, component, API, model, route, or provider is implemented.

### Project Structure

```text
src/
├── app/
│   ├── _providers/
│   └── _layouts/
├── views/
│   ├── home/
│   ├── feed/
│   ├── sign-in/
│   ├── sign-up/
│   ├── confirm-email/
│   ├── forgot-password/
│   ├── create-new-password/
│   ├── privacy-policy/
│   ├── terms-of-service/
│   ├── profile/
│   ├── profile-general/
│   ├── profile-devices/
│   ├── profile-account/
│   ├── profile-payments/
│   ├── post-details/
│   ├── messenger/
│   ├── search/
│   ├── favorites/
│   └── statistics/
├── widgets/
│   ├── header/
│   ├── sidebar/
│   ├── mobile-navigation/
│   ├── notifications-panel/
│   ├── profile-header/
│   ├── profile-post-grid/
│   ├── follow-list-modal/
│   ├── interactive-post/
│   ├── post-details-modal/
│   ├── likes-modal/
│   ├── dialog-list/
│   ├── chat-panel/
│   ├── device-list/
│   ├── subscription-management/
│   └── payment-history/
├── features/
│   ├── sign-in/
│   ├── sign-up/
│   ├── sign-out/
│   ├── oauth/
│   ├── confirm-email/
│   ├── recover-password/
│   ├── reset-password/
│   ├── edit-profile/
│   ├── manage-avatar/
│   ├── toggle-follow/
│   ├── remove-follower/
│   ├── search-users/
│   ├── create-post/
│   ├── edit-post/
│   ├── delete-post/
│   ├── like-post/
│   ├── save-post/
│   ├── share-post/
│   ├── add-comment/
│   ├── like-comment/
│   ├── send-message/
│   ├── send-voice-message/
│   ├── terminate-sessions/
│   ├── manage-subscription/
│   ├── make-payment/
│   └── change-language/
├── entities/
│   ├── user/
│   ├── session/
│   ├── post/
│   ├── comment/
│   ├── message/
│   ├── dialog/
│   ├── notification/
│   ├── subscription/
│   └── payment/
└── shared/
    ├── api/
    ├── ui/
    ├── lib/
    ├── config/
    ├── assets/
    └── styles/
```

Existing Next.js files in `app` are omitted from this architectural tree and remain in place. Git does not track empty directories, so each of the 77 empty inner directories contains a `.gitkeep`. Inner segments of business slices are added when their implementation needs them, not in advance.

### Layer Responsibilities

| Layer      | Responsibility                                                                                                                                                                                                                                                  |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app`      | The highest FSD layer and the special Next.js App Router directory. It owns Next.js routing, root application configuration, initialization, global providers, global composition, and shared layouts.                                                          |
| `views`    | The FSD Pages role: complete user screens composed from Widgets, Features, Entities, and Shared. Future route files in `app` will use corresponding Views. The name avoids a conflict with the Next.js Pages Router directory.                                  |
| `widgets`  | Large interface blocks, such as `header`, `profile-header`, `interactive-post`, `chat-panel`, and `subscription-management`. They may compose Features, Entities, and Shared. Independent Widgets are composed above the Widgets layer.                         |
| `features` | User actions and business scenarios, such as `sign-in`, `create-post`, `edit-profile`, `toggle-follow`, `send-message`, and `make-payment`. Universal UI belongs in Shared; business objects belong in Entities.                                                |
| `entities` | Business objects such as `user`, `post`, `comment`, `message`, and `subscription`. A future entity slice may contain data models, types, entity-specific API operations, representations, and helpers. Entities must not depend on higher-level user scenarios. |
| `shared`   | Reusable infrastructure without business-entity or user-scenario ownership.                                                                                                                                                                                     |

`app/_providers` is reserved for global providers, including future TanStack Query and localization integration. `app/_layouts` is reserved for reusable layout components and composition of shared interface elements and independent Widgets. The `_` prefix makes both private folders excluded from Next.js file routing. `app/_layouts` is distinct from Next.js's special `layout.tsx` file.

Shared has six approved segments:

| Segment         | Intended responsibility                                                                                                                                                                         |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `shared/api`    | HTTP client, transport infrastructure, common API settings, and technical request and response handling.                                                                                        |
| `shared/ui`     | Universal reusable UI: components from the separate UI Kit, app-local universal components, temporary implementations, and adapters or wrappers. See [UI Kit Integration](#ui-kit-integration). |
| `shared/lib`    | General technical utilities, reusable helpers and hooks, and data formatting without business logic. It is not a location for the UI Kit.                                                       |
| `shared/config` | Application configuration, environment settings, route and localization configuration, and common configuration constants.                                                                      |
| `shared/assets` | Application images, illustrations, and other static resources. Avoid unnecessary copies of assets supplied by the UI Kit.                                                                       |
| `shared/styles` | Global Inctagram styles and common app style settings. Avoid unnecessary copies of the separate UI Kit's design tokens and global styles.                                                       |

### Feature Scope

These are agreed future responsibilities, not implemented functionality:

| Feature               | Scope                                                                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `confirm-email`       | Confirm an email address and resend its confirmation email.                                                                                             |
| `recover-password`    | Request password recovery and resend its recovery email.                                                                                                |
| `reset-password`      | Set a new password.                                                                                                                                     |
| `manage-avatar`       | Upload, crop, change, and remove an avatar.                                                                                                             |
| `toggle-follow`       | Follow and unfollow a user.                                                                                                                             |
| `remove-follower`     | Remove a user from the followers list.                                                                                                                  |
| `create-post`         | A multistep publication flow: image upload and multiple images, cropping and scaling, filters, description, location, and saving and restoring a draft. |
| `add-comment`         | Add comments and reply to existing comments.                                                                                                            |
| `send-message`        | Send text messages and images.                                                                                                                          |
| `send-voice-message`  | Record and send voice messages.                                                                                                                         |
| `terminate-sessions`  | End one session or the other sessions.                                                                                                                  |
| `manage-subscription` | Manage account type, plan, and automatic renewal.                                                                                                       |
| `make-payment`        | Perform payment operations.                                                                                                                             |

### Dependency Rules and Composition

- Each layer may import lower layers. Imports from higher layers are forbidden.
- Direct imports between different business slices on the same layer are generally forbidden. Imports within one slice are allowed.
- `app` and `shared` are segment-based layers rather than business-slice layers. Their segments may interact within the same layer when responsibilities remain clear and no cycles form.
- Justified Entity-to-Entity links may later use a cross-import API (`@x`). It is not a standard workaround for layer rules. Avoid all cyclic dependencies.

| Allowed dependency                                | Forbidden dependency                             | Reason                                                      |
| ------------------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------- |
| `views/profile` → `widgets/profile-header`        | `shared/ui` → `entities/user`                    | Shared cannot depend on a higher layer.                     |
| `widgets/interactive-post` → `features/like-post` | `entities/post` → `features/create-post`         | Entities cannot depend on Features.                         |
| `features/like-post` → `entities/post`            | `features/sign-in` → `widgets/header`            | Features cannot depend on Widgets.                          |
| `entities/post` → `shared/api`                    | `widgets/header` → `widgets/notifications-panel` | Independent Widgets must not directly depend on each other. |

Compose independent slices at a higher layer using props, callbacks, composition slots, React children, or another suitable mechanism. For example, App may compose Header with NotificationsPanel; a View may compose ProfileHeader with FollowListModal or InteractivePost with PostDetailsModal and LikesModal. SubscriptionManagement, as a Widget, may compose `manage-subscription` with `make-payment`. These examples illustrate the principle and do not prescribe specific future component implementations. FSD boundaries are architectural conventions; ESLint does not currently enforce them automatically.

### Slice Structure and Public API

Create only the inner segments a slice needs, such as `ui`, `api`, `model`, `lib`, or `config`. A slice does not need every segment. A future slice could have this structure:

```text
features/
└── create-post/
    ├── ui/
    ├── model/
    ├── api/
    └── index.ts
```

The slice's `index.ts` is its Public API for consumers in other slices. Use the slice root, not an internal path:

```ts
// External import: correct
import { CreatePostModal } from '@/features/create-post';

// External import: incorrect
import { CreatePostModal } from '@/features/create-post/ui/CreatePostModal';
```

Within a slice, use suitable internal imports rather than routing them through its own Public API, which can create cycles. Do not add layer-wide barrels such as `features/index.ts`, `entities/index.ts`, or `widgets/index.ts`. Prefer explicit named exports. Keep Next.js server and client module boundaries intact; do not combine server-only and client-only modules in a Public API when that breaks their use. The structure and imports above are illustrative, not existing files or components.

### Absolute Imports

`@/` points to `src/`. TypeScript has the following mapping in `tsconfig.json`; the test configuration also resolves `@` to `src`:

```json
{
  "paths": {
    "@/*": ["./src/*"]
  }
}
```

Future imports could look like this:

```ts
import { Button } from '@/shared/ui/button';
import { ProfileHeader } from '@/widgets/profile-header';
```

These components and import targets are examples; they do not yet exist.

### UI Kit Integration

Inctagram and a separate UI Kit library will be developed in parallel. Application work need not wait for every library component. `shared/ui` is the application's common access point for universal UI and may contain:

1. Imports and re-exports from the separate UI Kit when available.
2. App-local universal reusable components without business logic.
3. Temporary local implementations needed before a corresponding UI Kit component is ready.
4. Adapters and wrappers around external UI components.

A developer may create a needed universal component in `shared/ui` within a feature task. Follow the agreed design system and project Code Style, address accessibility, coordinate temporary component interfaces with UI Kit developers, avoid unnecessary duplication, and consider Next.js compatibility. Keep public interfaces stable where practical. Business-specific UI belongs in its FSD slice, not in `shared/ui`; `shared/lib` is not a UI Kit location.

When a corresponding library component becomes available, check interface and behavior compatibility, evaluate replacement, use an adapter if needed, and retain the existing Public API when technically justified. Remove redundant local code only after checking the migration. App-specific universal components may remain in `shared/ui`; migration of every local component into the separate library is not mandatory.

For placement, `Button`, `Input`, and `Dialog` are examples for `shared/ui`; `SignInForm` belongs to `features/sign-in`, `ProfileHeader` to `widgets/profile-header`, and `CreatePostModal` to `features/create-post`. A possible future local Button looks like this:

```text
shared/
└── ui/
    └── button/
        ├── Button.tsx
        ├── Button.module.scss
        └── index.ts
```

```ts
import { Button } from '@/shared/ui/button';
```

Once a compatible Button exists in the UI Kit, `shared/ui/button` could re-export it or provide an adapter, allowing consumers to keep their import path. This is illustrative: no Button, UI Kit package, or SCSS Module has been created or installed. Radix UI Primitives is an agreed direction for the separate UI Kit, not an installed application dependency.

### Code Style and Naming

Follow the [IT-Incubator React Code Style](https://code-style.it-incubator.io/react/) and these agreed project conventions: use kebab-case for business slices, lowercase for ordinary segments, PascalCase for React component files, camelCase for hook and helper files, and CONSTANT_CASE for applicable constants. Use `.types.ts` for types, `.test.ts` or `.test.tsx` for tests, `.stories.tsx` for Storybook stories, and `.module.scss` for future SCSS Modules. Prefer named exports except where a framework requires a default export. These are project conventions; consult the linked guide for its own rules. Existing Next.js files and CSS Modules remain as they are.

### Technology Status

The installed stack is recorded in `package.json`: Next.js App Router, React, TypeScript, pnpm, ESLint, Prettier, Stylelint, Vitest, Vite for tests, React Testing Library, and the other listed tooling. The application currently uses CSS and CSS Modules. Future stages plan TanStack Query integration, SCSS Modules, a separate UI Kit library, and Radix UI Primitives within that library. They are not currently installed or implemented in this application.

## Code Quality and Formatting

ESLint analyzes JavaScript and TypeScript. Prettier applies consistent formatting, and `eslint-config-prettier` disables ESLint rules that would conflict with it. Stylelint validates CSS and CSS Modules.

The Prettier configuration uses single quotes in JavaScript and TypeScript, double quotes for JSX attributes, semicolons, two-space indentation, trailing commas, a print width of 100 characters, and LF line endings. `.gitattributes` standardizes LF for text files across operating systems.

### CSS Conventions

The project uses CSS and CSS Modules. Stylelint extends `stylelint-config-standard`. The `media-feature-range-notation` rule is disabled to allow both traditional and modern media query syntax:

```css
@media (max-width: 600px) {
  /* Styles */
}

@media (width <= 600px) {
  /* Styles */
}
```

SCSS Modules are planned for future component development. Sass integration and the corresponding Stylelint configuration updates will be introduced in a separate task. Until then, the existing CSS and CSS Modules setup remains unchanged.

## Git Hooks

Husky configures the local `pre-commit` hook. It runs lint-staged on staged files only.

| Staged files                                                       | Commands, in order                         |
| ------------------------------------------------------------------ | ------------------------------------------ |
| JavaScript and TypeScript (`js`, `jsx`, `ts`, `tsx`, `mjs`, `cjs`) | `eslint --fix`, then `prettier --write`    |
| CSS (`css`)                                                        | `stylelint --fix`, then `prettier --write` |
| JSON, Markdown, and YAML (`json`, `md`, `yaml`, `yml`)             | `prettier --write`                         |

Fixable issues may be corrected automatically. Unresolved linting errors can block a commit. Unstaged files are not selected for processing. Full-project tests, TypeScript checks, and production builds are not part of pre-commit. Git hooks complement, rather than replace, CI/CD checks.

## Testing

Vitest runs TypeScript and React tests in a jsdom environment. React Testing Library, jest-dom, and user-event support component rendering, DOM assertions, and simulated interactions.

| Command           | Purpose                      |
| ----------------- | ---------------------------- |
| `pnpm test`       | Run the test suite once      |
| `pnpm test:watch` | Rerun tests while developing |

Vitest discovers `*.test.ts` and `*.test.tsx` files under `src` and `tests`. Tests may live beside the files they cover in FSD layers. For example, a future component slice could look like this:

```text
shared/
└── ui/
    └── button/
        ├── Button.tsx
        ├── Button.module.scss
        ├── Button.test.tsx
        └── index.ts
```

This is an example, not the current project structure. The existing `tests/smoke/unit.test.ts` verifies basic unit testing and assertions with Vitest, and `tests/smoke/component.test.tsx` checks React rendering, jsdom, jest-dom, user-event, and an event handler. They validate the test infrastructure, not application business logic.

Asynchronous Next.js Server Components and complete user journeys need additional testing approaches, including E2E tests.

## Dependency Management

Use pnpm for dependency management and keep `pnpm-lock.yaml` under version control. Use `pnpm install --frozen-lockfile` for reproducible installations. Do not introduce npm or Yarn lockfiles, and coordinate dependency updates with the team.

`pnpm-workspace.yaml` controls dependency build scripts with the current `allowBuilds` policy:

```yaml
allowBuilds:
  esbuild: true
  sharp: false
  unrs-resolver: false
```

The esbuild install script is allowed for the test infrastructure; scripts for the other listed packages remain blocked. This setting is not a separate security audit. Do not disable pnpm protections globally.

## Git Workflow

The team workflow is to:

1. Update the local `main` branch.
2. Create a feature branch for a Jira task, such as `feature/SCRUM-29-init-nextjs`.
3. Implement the task and run relevant checks.
4. Commit the changes, for example with `feat: initialize Next.js project (SCRUM-29)`.
5. Push the feature branch and open a Pull Request.
6. Request code review and resolve review conversations.
7. Merge after approval.

The `main` branch is protected. Introduce changes through PRs; at least one approving review is required, and review conversations must be resolved before merging. Do not commit secrets, credentials, personal IDE settings, or local artifacts. This workflow does not imply that GitHub CI/CD checks are already configured.

## Verification Before a PR

```bash
pnpm exec next typegen
pnpm exec tsc --noEmit
pnpm run lint
pnpm run format:check
pnpm run lint:css
pnpm run test
pnpm run build:production
```

Run these checks before requesting review. A local pass does not replace verification in the deployment environment.

## Production Deployment

The production configuration uses Docker, Jenkins, and Kubernetes. The Next.js server listens on port 3000; the existing Kubernetes Service maps port 4503 to targetPort 3000. The intended application address is `https://inctagram.realtproperties.uk`. Publication and HTTPS availability have not yet been verified.

After the Pull Request is reviewed and approved, the IT-Incubator instruction provides the comment `Run Build Production` to start the production build. Verify the actual Jenkins job settings before the first run. Merge the Pull Request only after a successful deployment and verification of the published application.

## Planned Integrations

| Planned tool               | Intended use                                                              |
| -------------------------- | ------------------------------------------------------------------------- |
| Radix UI Primitives        | Accessible building blocks for the future UI Kit                          |
| SCSS Modules               | Modular component styling using Sass                                      |
| Storybook                  | Isolated UI development and documentation                                 |
| TanStack Query             | Server-state management for future API integration                        |
| E2E testing infrastructure | Browser-level user journey testing; the tool will be chosen with the team |

Radix UI Primitives are planned for the separate UI Kit, which will develop in parallel with the application. Storybook is also planned for UI development. TanStack Query is planned before API interaction work. Base pages and further FSD implementation belong to later tasks. Kubernetes deployment is being prepared in SCRUM-37 and has not yet been completed.

## Documentation

| Tool or concept       | Official documentation                                                                |
| --------------------- | ------------------------------------------------------------------------------------- |
| Next.js               | [Next.js Docs](https://nextjs.org/docs)                                               |
| React                 | [React Docs](https://react.dev/)                                                      |
| TypeScript            | [TypeScript Docs](https://www.typescriptlang.org/docs/)                               |
| Feature-Sliced Design | [FSD Docs](https://feature-sliced.design/)                                            |
| pnpm                  | [pnpm Docs](https://pnpm.io/)                                                         |
| ESLint                | [ESLint Docs](https://eslint.org/docs/latest/)                                        |
| Prettier              | [Prettier Docs](https://prettier.io/docs/)                                            |
| Stylelint             | [Stylelint Docs](https://stylelint.io/)                                               |
| Husky                 | [Husky Docs](https://typicode.github.io/husky/)                                       |
| lint-staged           | [lint-staged Docs](https://github.com/lint-staged/lint-staged)                        |
| Vitest                | [Vitest Docs](https://vitest.dev/guide/)                                              |
| React Testing Library | [Testing Library Docs](https://testing-library.com/docs/react-testing-library/intro/) |

### Planned Tools

| Tool                | Official documentation                                                                  |
| ------------------- | --------------------------------------------------------------------------------------- |
| Radix UI Primitives | [Radix Primitives Docs](https://www.radix-ui.com/primitives/docs/overview/introduction) |
| Storybook           | [Storybook Docs](https://storybook.js.org/docs)                                         |
| TanStack Query      | [TanStack Query Docs](https://tanstack.com/query/latest/docs/framework/react/overview)  |

## Environment Variables

Create a `.env.local` file in the project root based on `.env.example`.

Update `NEXT_PUBLIC_API_URL` to point to the API Gateway URL accessible from the user's browser.
The current API Gateway URL is a placeholder.
