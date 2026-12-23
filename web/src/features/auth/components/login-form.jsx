"use client";

import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { loginUser } from "@/features/auth/api";
import { loginSchema } from "@/features/auth/schemas";
import { useSignIn } from "@/features/auth/use-sign-in";
import GoogleSignIn from "@/features/auth/components/google-sign-in";
import { useZodForm } from "@/hooks/use-zod-form";
import { PasswordField, TextField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";

export default function LoginForm() {
  const signIn = useSignIn();
  const form = useZodForm(loginSchema, { identifier: "", password: "" });

  return (
    <div className="grid gap-4">
      <Form form={form} onSubmit={(values) => signIn(() => loginUser(values))}>
        <TextField name="identifier" label="Username or Phone" autoComplete="username" />
        <PasswordField name="password" label="Password" autoComplete="current-password" />
        <Link
          href={ROUTES.forgotPassword}
          className="-mt-2 justify-self-end text-sm text-primary hover:underline"
        >
          Forgot password?
        </Link>
        <SubmitButton>Log in</SubmitButton>
      </Form>

      <GoogleSignIn />

      <p className="text-center text-sm">
        Don’t have an account?{" "}
        <Link href={ROUTES.register} replace className="font-semibold text-primary hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
}
