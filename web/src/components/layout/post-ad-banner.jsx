"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { useAuth } from "@/features/auth/auth-context";
import { isAdmin } from "@/features/auth/roles";

/** Call to action above the footer. Hidden for admins, who cannot post ads. */
export default function PostAdBanner() {
  const { user } = useAuth();
  if (isAdmin(user)) return <div className="-mb-12 h-12" />;

  return (
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <div className="relative z-10 -mb-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand-yellow p-6 text-brand-navy shadow-lg md:flex-row md:items-center md:px-10">
        <div>
          <h2 className="text-xl font-bold md:text-2xl">
            Got something to sell or a skill to offer?
          </h2>
          <p className="mt-1 text-sm">Put it in front of students on your campus.</p>
        </div>
        <Link
          href={ROUTES.newPost}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-navy px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          <Plus className="size-4" /> Post an ad
        </Link>
      </div>
    </div>
  );
}
