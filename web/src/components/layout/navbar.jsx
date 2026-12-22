"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, LogIn, LogOut, Menu, Plus, UserCircle } from "lucide-react";
import { toast } from "sonner";
import { ROUTES } from "@/config/routes";
import { SITE } from "@/config/site";
import { useAuth } from "@/features/auth/auth-context";
import LoginRequiredDialog from "@/components/layout/login-required-dialog";
import Logo from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [askLogin, setAskLogin] = useState(false);

  const go = (href) => {
    setMenuOpen(false);
    router.push(href);
  };

  const postAd = () => {
    if (user) return go(ROUTES.newPost);
    setMenuOpen(false);
    setAskLogin(true);
    toast.info("Please log in to continue.");
  };

  const actions = (
    <>
      <Button variant="ghost" size="lg" onClick={() => go(ROUTES.home)}>
        <Home /> All Ads
      </Button>
      <span className="hidden flex-1 lg:block" />
      {user ? (
        <>
          <Button variant="ghost" size="lg" onClick={() => go(ROUTES.profile)}>
            <UserCircle /> {user.name || "Profile"}
          </Button>
          <Button variant="destructive" size="lg" onClick={() => logout(ROUTES.home)}>
            <LogOut /> Logout
          </Button>
        </>
      ) : (
        <Button
          variant="outline"
          size="lg"
          className="border-2 border-primary text-primary"
          onClick={() => go(ROUTES.login)}
        >
          <LogIn /> Login
        </Button>
      )}
      <Button
        size="lg"
        className="bg-gradient-to-br from-[#007bff] to-[#00c853] font-bold"
        onClick={postAd}
      >
        <Plus /> POST YOUR AD
      </Button>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center gap-6 px-4 lg:px-8">
        <Link href={ROUTES.home}>
          <Logo />
        </Link>
        <nav className="hidden flex-1 items-center gap-2 lg:flex">{actions}</nav>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className="ml-auto lg:hidden"
              aria-label="Open menu"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent aria-describedby={undefined}>
            <SheetHeader>
              <SheetTitle>{SITE.name}</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-3 px-4">{actions}</nav>
          </SheetContent>
        </Sheet>
      </div>

      <LoginRequiredDialog open={askLogin} onOpenChange={setAskLogin} />
    </header>
  );
}
