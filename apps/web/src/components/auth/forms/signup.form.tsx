import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link, useNavigate } from "@tanstack/react-router"
import type { ComponentProps } from "react"

import type { SignupFormValues } from "@/components/auth/dtos/signup.schema"
import { signupSchema } from "@/components/auth/dtos/signup.schema"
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

export function SignupForm({
  className,
  ...props
}: Omit<ComponentProps<"form">, "onSubmit">) {
  const navigate = useNavigate()
  const [socialPending, setSocialPending] = useState(false)
  const [rootError, setRootError] = useState<string | null>(null)

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  })

  async function onGoogleSignUp() {
    setRootError(null)
    setSocialPending(true)
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/`,
      })
    } catch {
      setRootError("Google sign-up could not be started. Try again.")
    } finally {
      setSocialPending(false)
    }
  }

  async function onSubmit(values: SignupFormValues) {
    setRootError(null)
    const result = await authClient.signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
      callbackURL: `${window.location.origin}/`,
    })
    if (result.error) {
      setRootError(result.error.message ?? "Sign-up failed.")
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
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Fill in the form below to create your account
          </p>
        </div>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="signup-name">Full Name</FieldLabel>
          <Input
            id="signup-name"
            type="text"
            placeholder="John Doe"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          <FieldError errors={errors.name ? [errors.name] : undefined} />
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="signup-email">Email</FieldLabel>
          <Input
            id="signup-email"
            type="email"
            placeholder="m@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          <FieldDescription>
            We&apos;ll use this to contact you. We will not share your email
            with anyone else.
          </FieldDescription>
          <FieldError errors={errors.email ? [errors.email] : undefined} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="signup-password">Password</FieldLabel>
          <Input
            id="signup-password"
            type="password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
          <FieldDescription>Must be at least 8 characters long.</FieldDescription>
          <FieldError
            errors={errors.password ? [errors.password] : undefined}
          />
        </Field>
        <Field data-invalid={!!errors.confirmPassword}>
          <FieldLabel htmlFor="signup-confirm-password">
            Confirm Password
          </FieldLabel>
          <Input
            id="signup-confirm-password"
            type="password"
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
            {...register("confirmPassword")}
          />
          <FieldDescription>Please confirm your password.</FieldDescription>
          <FieldError
            errors={
              errors.confirmPassword ? [errors.confirmPassword] : undefined
            }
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
            {isSubmitting ? "Creating account…" : "Create Account"}
          </Button>
        </Field>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field>
          <Button
            type="button"
            variant="outline"
            className="w-full gap-2"
            disabled={socialPending || isSubmitting}
            onClick={() => void onGoogleSignUp()}
          >
            <GoogleIcon className="size-4 shrink-0" />
            Continue with Google
          </Button>
          <FieldDescription className="px-6 text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}
