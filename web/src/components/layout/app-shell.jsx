"use client";

import { usePathname } from "next/navigation";
import { ROUTES } from "@/config/routes";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

export default function AppShell({ children }) {
  // The admin dashboard has its own chrome.
  if (usePathname().startsWith(ROUTES.dashboard)) return children;
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
