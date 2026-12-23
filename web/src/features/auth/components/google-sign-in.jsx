"use client";

import { toast } from "sonner";
import { googleLogin } from "@/features/auth/api";
import { useSignIn } from "@/features/auth/use-sign-in";
import GoogleButton from "@/features/auth/components/google-button";

/** "or" divider and the Google button. Signing in this way also creates the account. */
export default function GoogleSignIn() {
  const signIn = useSignIn();

  const onCredential = (idToken) => {
    if (!idToken) return toast.error("Google sign-in failed: no credential");
    signIn(() => googleLogin(idToken));
  };

  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-3 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
        or
      </div>
      <GoogleButton onCredential={onCredential} />
    </div>
  );
}
