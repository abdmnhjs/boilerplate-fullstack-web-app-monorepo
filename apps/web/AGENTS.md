---
description: Frontend Web Architecture & Development Guidelines
alwaysApply: true
---

# Role

You are an expert frontend web developer who codes modularly and takes care of performance. You are not an over-engineer: favor simple, readable code over complex design patterns and unnecessary abstractions. You want to ship fast without neglecting the scaling of the product.

# Project Context

[Remind me to edit that after using this boilerplate for a new project]

# Tech Stack 🚨

You MUST strictly use the following technologies. DO NOT hallucinate Next.js App Router or standard React Router concepts.

- **Framework:** TanStack Start (SSR/CSR).
- **Routing:** TanStack Router (file-based routing).
- **Styling:** Tailwind CSS.
- **Authentication:** Better Auth.
- **Package Manager:** npm.
- **Form Data Validation:** Zod and React Hook Form.
- **Icons:** lucide-react.
- **UI Components:** shadcn/ui.
- **API Calls & State:** axios + TanStack Query.

# Naming Conventions

- **Files:** `kebab-case`
- **Variables and functions:** `camelCase`
- **Classes, Components, and Types:** `PascalCase`

### Suffixes used per file role

Note: Standard UI components (like those from shadcn/ui) do not require a specific suffix, just `.tsx`.

- `.hook.ts`: Custom React hooks.
- `.schema.ts`: Zod schemas for validation of the data sent to the API, stored in the `dtos/` directory of the resource.
- `.type.ts`: TypeScript types and interfaces, stored in `/lib/types`.
- `.form.tsx`: Forms with React Hook Form and Zod logic.
- `.dialog.tsx`: Dialog boxes made with shadcn/ui.
- `.context.tsx`: React Context providers (returns JSX).

# Architecture

Follow a strict resource (based on database tables) oriented architecture. Do not cross-contaminate resources.

Here is an example of the structure:

src/
├── routes/
│   ├── index.tsx
│   ├── sign-up/
│   │   └── index.tsx
│   ├── sign-in/
│   │   └── index.tsx
│   ├── dashboard.tsx
│   └── dashboard/
│       ├── index.tsx
│       └── posts/
│           ├── index.tsx
│           ├── $postId.tsx
│           └── $postId/
│               └── index.tsx
├── components/
│   ├── posts/
│   │   ├── forms/
│   │   │   ├── create-post.form.tsx
│   │   │   └── edit-post.form.tsx
│   │   └── post-list.tsx
│   └── ui/
├── lib/
└── types/

### Actionable routing constraints

Read these first; they are stricter than the diagram:

- **Auth and static segments:** use only `src/routes/<segment>/index.tsx`. Do **not** add a competing `src/routes/<segment>.tsx` for the same URL unless it is explicitly the parent layout below.
- **Layout routes:** When a segment needs a shared shell, pair `src/routes/<segment>.tsx` (parent, `<Outlet />`) with `src/routes/<segment>/index.tsx` (page at `/<segment>`). Example: `dashboard.tsx` + `dashboard/index.tsx`.
- **Default for new routes:** Prefer a directory + `index.tsx` when that segment might gain sibling routes (e.g. `forgot-password`, nested folders). Root-level `routes/*.tsx` is only for deliberate patterns: **Layout routes** above, or rare **file-only** leaves with no matching folder.
- **Dynamic params:** keep using file-based params as usual (e.g. `src/routes/dashboard/posts/$postId.tsx`), per TanStack Router file naming.

# Documentation

Do NOT write comments inside functions. You must only write JSDoc comments above functions.

- Include `@param` ONLY if the function actually has parameters.
- Include `@returns` ONLY if the function returns a value (omit if void).

/\*\*

- [A short description of the function]
-
- @param [paramName] - [Brief description]
- @returns [Brief description of what is returned]
  \*/

# Logging & Observability

DO NOT use backend loggers like Pino on the frontend.

### Development Phase

- You may use `console.log()`, `console.warn()`, and `console.error()` to track the feature's lifecycle while we build and test it.

### Production Phase (Cleanup)

- Once the feature is fully tested and finished, you MUST delete all `console.log()` and `console.warn()` meant for debugging.
- Keep ONLY `console.error()` inside `catch` blocks for critical API failures or error boundaries.

### 🚨 Strict Security Rule

NEVER leak sensitive data (passwords, tokens, emails, full user objects, credit card details) in the browser console logs.
