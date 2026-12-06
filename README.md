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
- [Planned Integrations](#planned-integrations)
- [Documentation](#documentation)

## Tech Stack

Versions below are declared in `package.json`. A caret (`^`) denotes a compatible version range.

| Area         | Tool                  | Version          | Purpose                            |
| ------------ | --------------------- | ---------------- | ---------------------------------- |
| Core         | Next.js               | 16.4.6           | App Router and application build   |
| Core         | React                 | 19.3.0           | UI rendering                       |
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
- Node.js
- pnpm 11.23.0

The currently checked local environment uses Node.js 25.2.1 and pnpm 11.23.0. A shared Node.js version for the team and CI/CD has not yet been agreed. Compatibility with other Node.js versions has not been verified.

## Getting Started

```bash
git clone https://github.com/kind-cyborgs-team/inctagram-frontend.git
cd inctagram-frontend
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). If port 3000 is occupied, check the terminal for the port selected by Next.js. The current home page is `src/app/page.tsx`.

The `prepare` script runs during dependency installation and configures Husky in the local Git repository.

## Available Scripts

| Command                          | Purpose                                     | Effect on files                                    |
| -------------------------------- | ------------------------------------------- | -------------------------------------------------- |
| `pnpm install --frozen-lockfile` | Install dependencies from the lockfile      | Writes `node_modules` and prepares Husky           |
| `pnpm dev`                       | Start the Next.js development server        | May generate ignored Next.js files                 |
| `pnpm build`                     | Create a production build with Next.js      | Writes ignored build output                        |
| `pnpm start`                     | Serve an existing production build          | Does not format source files                       |
| `pnpm lint`                      | Run ESLint                                  | Checks only                                        |
| `pnpm lint:css`                  | Run Stylelint on `src/**/*.css`             | Checks only                                        |
| `pnpm lint:css:fix`              | Run Stylelint with automatic fixes          | May change CSS files                               |
| `pnpm format`                    | Run Prettier across the project             | May change source and documentation files          |
| `pnpm format:check`              | Check Prettier formatting                   | Checks only                                        |
| `pnpm test`                      | Run Vitest once                             | Checks only; may write ignored cache files         |
| `pnpm test:watch`                | Run Vitest in watch mode                    | Checks only; may write ignored cache files         |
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

The project follows FSD principles adapted to Next.js App Router. The current structure is a scaffold; the new layers contain `.gitkeep` files rather than implemented slices.

```text
src/
├── app/
├── views/
├── widgets/
├── features/
├── entities/
└── shared/
```

| Layer      | Intended responsibility                                                                     |
| ---------- | ------------------------------------------------------------------------------------------- |
| `app`      | Next.js routing, layouts, global styles, application configuration, and providers           |
| `views`    | Page-level UI implementation and composition                                                |
| `widgets`  | Reusable, self-contained UI blocks                                                          |
| `features` | User interactions and business capabilities                                                 |
| `entities` | Business models, API-related logic, and reusable entity-specific UI                         |
| `shared`   | UI primitives, utilities, configuration, and infrastructure independent of business domains |

The standard FSD `pages` layer is named `views` here to avoid a naming conflict with the Next.js Pages Router. It retains the standard page-level purpose: `src/app` owns App Router routes and layouts, while `src/views` is intended for page implementation and composition.

Git does not track empty directories. Each empty FSD layer contains a `.gitkeep` file, which can be removed when real tracked files are added to that layer.

### FSD Dependency Rules

```text
app → views → widgets → features → entities → shared
```

Higher layers may import lower layers; lower layers must not import higher layers. Cross-slice imports within the same layer should generally be avoided. Slices should expose a public API through `index.ts` where appropriate, and business logic should live in the layer that owns it. These are architectural principles for future team development; ESLint does not currently enforce FSD boundaries.

### Absolute Imports

The `@/*` alias maps to `src/*` in `tsconfig.json` and `vitest.config.ts`. For example, a future component might be imported as follows:

```ts
import { Button } from '@/shared/ui/button';
```

This is an illustrative example, not an existing component or a tested component import.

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
        ├── Button.module.css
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
pnpm lint
pnpm lint:css
pnpm format:check
pnpm exec tsc --noEmit
pnpm test
pnpm build
```

These checks have passed in the current local environment. A clean installation on another developer's machine or in CI/CD has not yet been verified.

## Planned Integrations

| Planned tool               | Intended use                                                              |
| -------------------------- | ------------------------------------------------------------------------- |
| Radix UI Primitives        | Accessible building blocks for the future UI Kit                          |
| Storybook                  | Isolated UI development and documentation                                 |
| TanStack Query             | Server-state management for future API integration                        |
| E2E testing infrastructure | Browser-level user journey testing; the tool will be chosen with the team |

Radix UI and Storybook are planned before UI Kit development. TanStack Query is planned before API interaction work. Base pages, further FSD implementation, and Kubernetes deployment belong to later tasks. Kubernetes deployment is not complete, and its exact Jira dependencies have not been confirmed.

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
