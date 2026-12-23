"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import { requestPasswordReset, resetPassword } from "@/features/auth/api";
import { requestOtpSchema, resetPasswordSchema } from "@/features/auth/schemas";
import { useZodForm } from "@/hooks/use-zod-form";
import { runAction } from "@/lib/run-action";
import { PasswordField, TextField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { CenteredCard } from "@/components/shared/page";

/** Step 1: ask the API to email a one-time code. */
function RequestOtpForm({ onSent }) {
  const form = useZodForm(requestOtpSchema, { email: "" });

  const onSubmit = ({ email }) =>
    runAction(async () => {
      const { resetId } = await requestPasswordReset(email);
      onSent(resetId);
    }, "OTP sent to your email.");

  return (
    <Form form={form} onSubmit={onSubmit}>
      <TextField name="email" label="Registered Email" type="email" autoComplete="email" />
      <SubmitButton>Send OTP</SubmitButton>
    </Form>
  );
}

/** Step 2: exchange the code for a new password. */
function ResetPasswordForm({ resetId }) {
  const router = useRouter();
  const form = useZodForm(resetPasswordSchema, { otp: "", password: "", confirmPassword: "" });

  const onSubmit = async ({ otp, password }) => {
    const ok = await runAction(
      () => resetPassword({ resetId, otp, newPassword: password }),
      "Password updated. Please log in.",
    );
    if (ok) router.push(ROUTES.login);
  };

  return (
    <Form form={form} onSubmit={onSubmit}>
      <TextField name="otp" label="OTP" inputMode="numeric" autoComplete="one-time-code" />
      <PasswordField name="password" label="New Password" autoComplete="new-password" />
      <PasswordField name="confirmPassword" label="Confirm Password" autoComplete="new-password" />
      <SubmitButton>Reset Password</SubmitButton>
    </Form>
  );
}

export default function ForgotPasswordView() {
  // undefined = still on step 1. The API answers null for unknown emails.
  const [resetId, setResetId] = useState(undefined);
  const isFirstStep = resetId === undefined;

  return (
    <CenteredCard
      title="Forgot Password"
      description={
        isFirstStep
          ? "Enter your registered email. We'll send a one-time OTP."
          : "Enter the OTP we emailed you and set a new password."
      }
    >
      {isFirstStep ? (
        <RequestOtpForm onSent={setResetId} />
      ) : (
        <ResetPasswordForm resetId={resetId} />
      )}
    </CenteredCard>
  );
}
