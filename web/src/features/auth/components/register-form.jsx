"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import { registerUser } from "@/features/auth/api";
import { registerSchema } from "@/features/auth/schemas";
import GoogleSignIn from "@/features/auth/components/google-sign-in";
import { useZodForm } from "@/hooks/use-zod-form";
import { digitsOnly } from "@/lib/format";
import { runAction } from "@/lib/run-action";
import { PasswordField, TextField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";

const EMPTY = { name: "", username: "", email: "", phone: "", password: "", confirmPassword: "" };

export default function RegisterForm() {
  const router = useRouter();
  const form = useZodForm(registerSchema, EMPTY);

  const onSubmit = async ({ confirmPassword, ...account }) => {
    const ok = await runAction(
      () => registerUser(account),
      "Registration successful! Please log in.",
    );
    if (ok) router.replace(ROUTES.login);
  };

  return (
    <Form form={form} onSubmit={onSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="name" label="Full Name" autoComplete="name" />
        <TextField name="username" label="Username" autoComplete="username" />
        <TextField name="email" label="Email" type="email" autoComplete="email" />
        <TextField
          name="phone"
          label="Phone (10 digits)"
          inputMode="numeric"
          autoComplete="tel"
          transform={digitsOnly(10)}
        />
        <PasswordField name="password" label="Password" autoComplete="new-password" />
        <PasswordField
          name="confirmPassword"
          label="Confirm Password"
          autoComplete="new-password"
        />
      </div>
      <SubmitButton>Sign Up</SubmitButton>
      <p className="text-center text-xs text-muted-foreground">
        By signing up you agree to our{" "}
        <Link href={ROUTES.terms} className="text-primary hover:underline">
          Terms
        </Link>{" "}
        and{" "}
        <Link href={ROUTES.privacy} className="text-primary hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
      <GoogleSignIn />
      <p className="text-center text-sm">
        Already have an account?{" "}
        <Link href={ROUTES.login} replace className="text-primary hover:underline">
          Login
        </Link>
      </p>
    </Form>
  );
}
