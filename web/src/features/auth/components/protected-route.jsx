"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import { useAuth } from "@/features/auth/auth-context";
import { isAdmin } from "@/features/auth/roles";
import { PageSpinner } from "@/components/shared/states";

/** Renders children only for signed-in users (and only `role`, when given). */
export default function ProtectedRoute({ children, role }) {
  const { ready, user } = useAuth();
  const router = useRouter();

  let redirectTo = null;
  if (!user) redirectTo = ROUTES.auth;
  else if (role && user.role !== role) redirectTo = isAdmin(user) ? ROUTES.dashboard : ROUTES.home;

  useEffect(() => {
    if (ready && redirectTo) router.replace(redirectTo);
  }, [ready, redirectTo, router]);

  return ready && !redirectTo ? children : <PageSpinner />;
}
