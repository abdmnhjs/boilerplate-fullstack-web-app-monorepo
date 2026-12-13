import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link, useNavigate } from "@tanstack/react-router"
import type { ComponentProps } from "react"

import type { LoginFormValues } from "@/components/auth/dtos/login.schema"
import { loginSchema } from "@/components/auth/dtos/login.schema"
import { GoogleIcon } from "@/components/auth/google-icon"
import { authClient } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export function LoginForm({
  className,
  ...props
}: Omit<ComponentProps<"form">, "onSubmit">) {
  const navigate = useNavigate()
  const [socialPending, setSocialPending] = useState(false)
  const [rootError, setRootError] = useState<string | null>(null)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  async function onGoogleSignIn() {
    setRootError(null)
    setSocialPending(true)
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/`,
      })
    } catch {
      setRootError("Google sign-in could not be started. Try again.")
    } finally {
      setSocialPending(false)
    }
  }

  async function onSubmit(values: LoginFormValues) {
    setRootError(null)
    const result = await authClient.signIn.email({
      email: values.email,
      password: values.password,
      callbackURL: `${window.location.origin}/`,
    })
    if (result.error) {
      setRootError(result.error.message ?? "Sign-in failed.")
      return
    }
    await navigate({ to: "/" })
  }

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form

  return (
    <form
      {...props}
      className={cn("flex flex-col gap-6", className)}
      onSubmit={handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your email and password to sign in to your account
          </p>
        </div>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="login-email">Email</FieldLabel>
          <Input
            id="login-email"
            type="email"
            placeholder="m@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          <FieldError errors={errors.email ? [errors.email] : undefined} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="login-password">Password</FieldLabel>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
          <FieldError
            errors={errors.password ? [errors.password] : undefined}
          />
        </Field>
        {rootError ? (
          <FieldDescription className="text-center text-destructive">
            {rootError}
          </FieldDescription>
        ) : null}
        <Field>
          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting || socialPending}
          >
            {isSubmitting ? "Signing in…" : "Sign in"}
          </Button>
        </Field>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field>
          <Button
            type="button"
            variant="outline"
            className="w-full gap-2"
            disabled={socialPending || isSubmitting}
            onClick={() => void onGoogleSignIn()}
          >
            <GoogleIcon className="size-4 shrink-0" />
            Continue with Google
          </Button>
          <FieldDescription className="px-6 text-center">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Sign up
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}
