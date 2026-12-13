# boilerplate-backend-nestjs

[A short description about the project.]

## Install

```bash
npm install
```

## Environment

Create `.env` at the repo root (do not commit it):

```env
DATABASE_URL=postgresql://<username>:<password>@localhost:5432/<your-db-name>
BETTER_AUTH_SECRET=<your-secret>
BETTER_AUTH_URL=http://localhost:3000
```

`DATABASE_URL` must be set before running Prisma or the Better Auth CLI—Prisma 7 requires a driver adapter backed by that URL (see `lib/db/prisma-client.ts`).

## First-time setup

Use these steps after cloning the template. The Prisma schema starts minimal; use the Better Auth CLI to add auth models, then migrate.

1. **Generate the Prisma client** (output: `generated/prisma`):

   ```bash
   npx prisma generate
   ```

   The schema sets `moduleFormat = "cjs"` so the client works with NestJS (Prisma 7 defaults to ESM, which causes `exports is not defined` at runtime).

2. **Add Better Auth models** to `prisma/schema.prisma` from `lib/auth/auth.ts`:

   ```bash
   npx auth@latest generate --config lib/auth/auth.ts
   ```

   Auth config imports `lib/db/prisma-client.ts` with relative paths (no `@/` aliases). That module loads `.env` and constructs `PrismaClient` with the PostgreSQL adapter required by Prisma 7.

3. **Apply the schema** to your database:

   ```bash
   npx prisma migrate dev --name init
   ```

   For quick local tries only: `npx prisma db push`.

4. **Regenerate the client** after schema changes:

   ```bash
   npx prisma generate
   ```

5. **Run the server:**

   ```bash
   npm run start:dev
   ```

When you change auth config (plugins, extra fields, OAuth, etc.), repeat steps 2–4.

More detail: [Better Auth — Database](https://www.better-auth.com/docs/concepts/database).

