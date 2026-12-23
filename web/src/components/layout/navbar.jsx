"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogIn, LogOut, Menu, Plus, UserCircle } from "lucide-react";
import { toast } from "sonner";
import { ROUTES } from "@/config/routes";
import { SITE } from "@/config/site";
import { useAuth } from "@/features/auth/auth-context";
import { isAdmin } from "@/features/auth/roles";
import LoginRequiredDialog from "@/components/layout/login-required-dialog";
import Logo from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const admin = isAdmin(user);
  const onHome = usePathname() === ROUTES.home;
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

  const browseLink = (
    <Link
      href={ROUTES.home}
      onClick={() => setMenuOpen(false)}
      aria-current={onHome ? "page" : undefined}
      className={cn(
        "border-b-2 border-transparent py-2 text-sm font-medium text-muted-foreground hover:text-foreground",
        onHome && "border-brand-yellow text-foreground",
      )}
    >
      Browse ads
    </Link>
  );

  const account = user ? (
    <>
      <Button
        variant="ghost"
        size="lg"
        onClick={() => go(admin ? ROUTES.dashboard : ROUTES.profile)}
      >
        {admin ? <LayoutDashboard /> : <UserCircle />}
        <span className="max-w-40 truncate">{admin ? "Dashboard" : user.name || "Profile"}</span>
      </Button>
      <Button variant="ghost" size="lg" onClick={() => logout(ROUTES.home)}>
        <LogOut /> Log out
      </Button>
    </>
  ) : (
    <Button variant="ghost" size="lg" onClick={() => go(ROUTES.login)}>
      <LogIn /> Log in
    </Button>
  );

  // admins moderate ads, they do not post them
  const postButton = !admin && (
    <Button
      size="lg"
      className="h-10 bg-brand-yellow px-4 font-semibold text-brand-navy hover:bg-brand-yellow/85"
      onClick={postAd}
    >
      <Plus /> Post an ad
    </Button>
  );

  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-8 px-4 md:px-6">
        <Link href={ROUTES.home} aria-label={`${SITE.name} home`}>
          <Logo />
        </Link>
        <nav className="hidden flex-1 items-center gap-2 lg:flex">
          {browseLink}
          <span className="flex-1" />
          {account}
          {postButton}
        </nav>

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
            <nav className="flex flex-col items-start gap-3 px-4">
              {browseLink}
              {account}
              {postButton}
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      <LoginRequiredDialog open={askLogin} onOpenChange={setAskLogin} />
    </header>
  );
}
