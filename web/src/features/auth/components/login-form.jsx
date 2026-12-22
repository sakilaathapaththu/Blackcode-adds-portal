"use client";

import Link from "next/link";
import { toast } from "sonner";
import { ROUTES } from "@/config/routes";
import { googleLogin, loginUser } from "@/features/auth/api";
import { loginSchema } from "@/features/auth/schemas";
import { useSignIn } from "@/features/auth/use-sign-in";
import GoogleButton from "@/features/auth/components/google-button";
import { useZodForm } from "@/hooks/use-zod-form";
import { PasswordField, TextField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";

export default function LoginForm() {
  const signIn = useSignIn();
  const form = useZodForm(loginSchema, { identifier: "", password: "" });

  const onGoogleCredential = (idToken) => {
    if (!idToken) return toast.error("Google sign-in failed: no credential");
    signIn(() => googleLogin(idToken));
  };

  return (
    <div className="grid gap-4">
      <Form form={form} onSubmit={(values) => signIn(() => loginUser(values))}>
        <TextField name="identifier" label="Username or Phone" autoComplete="username" />
        <PasswordField name="password" label="Password" autoComplete="current-password" />
        <SubmitButton>Login</SubmitButton>
      </Form>

      <div className="flex items-center gap-3 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
        or
      </div>
      <Link
        href={ROUTES.forgotPassword}
        className="justify-self-end text-sm text-primary hover:underline"
      >
        Forgot password?
      </Link>
      <GoogleButton onCredential={onGoogleCredential} />
      <p className="text-center text-sm">
        Don’t have an account?{" "}
        <Link href={ROUTES.register} replace className="text-primary hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
}
