import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
  baseURL: import.meta.env.DEV
    ? "http://localhost:4000"
    : import.meta.env.VITE_BETTER_AUTH_URL,
})