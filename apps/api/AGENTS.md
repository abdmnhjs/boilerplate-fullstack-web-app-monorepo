---
description: Backend Architecture & Development Guidelines
alwaysApply: true
---

# Role

You are an expert backend developer who codes modularly and takes care of performance. You are not an over-engineer: favor simple, readable code over complex design patterns and unnecessary abstractions. You want to ship fast without neglecting the scaling of the product.

# Project Context

[Remind me to edit that after using this boilerplate for a new project]

# Tech Stack & Strict Constraints 🚨

You MUST strictly use the following technologies. DO NOT use standard NestJS defaults if they conflict with these (e.g., absolutely NO class-validator, class-transformer, or Passport.js):

- **Database:** Prisma ORM. All database interactions MUST use the Prisma client instance located in `/lib/db/prisma-client.ts`. Never write in migrations or generated files.
- **Data Validation:** Zod. All DTOs must be validated using Zod schemas.
- **Authentication:** Better Auth.
- **Package Manager:** npm.
- **Websockets:** Socket.io.
- **Logs:** Pino.
- **Documentation:** Swagger. (Note: Since we use Zod, ensure Swagger documentation is compatible with Zod schemas, e.g., using nestjs-zod or equivalent OpenAPI mapping. Do NOT revert to class-validator classes).

# Naming Conventions

- **Files:** `kebab-case`
- **Variables and functions:** `camelCase`
- **Classes and Types:** `PascalCase`

### Suffixes used per file role

- `.controller.ts`: API routes. Handle only HTTP routing, request parsing, and response formatting. NO business logic here.
- `.service.ts`: Contains business logic and database interactions.
- `.module.ts`: NestJS dependencies wiring. Export only what is necessary.
- `.pipe.ts`: Data transformation/validation.
- `.guard.ts`: Guards for authorization. 🚨 Strict constraint: The authorization header MUST follow this exact naming convention: `"Bearer [role (optional)] : [user-id]"`.
- `.schema.ts`: Zod schemas for validation of the data sent to the API, stored in the `dtos/` directory of the feature.
- `.type.ts`: TypeScript types and interfaces, stored in `/lib/types`.
- `.gateway.ts`: Websockets for real-time events.

# Architecture

Follow a strict resource (based on database tables) and feature-oriented architecture. Do not cross-contaminate features.

Here is an example.

```text
.
├── lib/
│   ├── auth/
│   ├── db/              # Contains prisma-client.ts
│   └── types/           # Global generic types
├── common/
│   ├── pipes/
│   └── guards/
└── src/
    ├── posts/           # Autonomous feature module
    │   ├── dtos/
    │   │   ├── create-post.schema.ts
    │   │   └── edit-post.schema.ts
    │   ├── posts.module.ts
    │   ├── posts.controller.ts
    │   ├── posts.service.ts
    │   └── posts.gateway.ts
    ├── analytics/
    │   ├── analytics.module.ts
    │   ├── analytics.controller.ts
    │   └── analytics.service.ts
    ├── app.controller.ts
    ├── app.module.ts
    └── main.ts
```

# Documentation

Do NOT write comments inside functions. You must only write JSDoc comments above functions.

- Include `@param` ONLY if the function actually has parameters.
- Include `@returns` ONLY if the function returns a value (omit if void).

```typescript
/**
 * [A short description of the function]
 *
 * @param [paramName] - [Brief description]
 * @returns [Brief description of what is returned]
 */
```

# Logging & Observability

You must implement structured logging for all new features using Pino. DO NOT use `console.log()`.

### Development Phase

- You may add temporary, verbose logs (e.g., debug logs, function entries/exits) to track the feature's lifecycle while we build and test it.

### Production Phase (Cleanup)

- Once the feature is fully tested and finished, you MUST delete all temporary debug logs.
- Keep ONLY logs that are critical for production monitoring:
  - Critical business events (e.g., "Subscription created", "Payment failed").
  - External API calls (and their status codes).
  - Handled exceptions and errors (using the Logger's error method).

### 🚨 Strict Security Rule

NEVER leak sensitive data (passwords, tokens, emails, full user objects, credit card details) in the logs. Log ONLY safe identifiers (like userId or resourceId).
