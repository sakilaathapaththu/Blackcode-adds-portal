"use client";

import { useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import { useAuth } from "@/features/auth/auth-context";
import { isAdmin } from "@/features/auth/roles";
import { runAction } from "@/lib/run-action";

/** Shared by password and Google sign-in: store the session, then go to the right page. */
export function useSignIn() {
  const { login } = useAuth();
  const router = useRouter();

  return (request) =>
    runAction(async () => {
      const { token, user } = await request();
      login(token, user);
      router.push(isAdmin(user) ? ROUTES.dashboard : ROUTES.home);
    }, "Login successful!");
}
