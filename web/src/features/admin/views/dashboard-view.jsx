"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleCheck, Clock, ExternalLink, LayoutGrid, LogOut, Tags, Users } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { getCategoriesWithCounts, getUsers } from "@/features/admin/api";
import AdminPanel from "@/features/admin/components/admin-panel";
import CategoryManager from "@/features/admin/components/category-manager";
import ModerationQueue from "@/features/admin/components/moderation-queue";
import PostManager from "@/features/admin/components/post-manager";
import UsersTable from "@/features/admin/components/users-table";
import { useAuth } from "@/features/auth/auth-context";
import { isAdmin } from "@/features/auth/roles";
import { getAllPosts } from "@/features/posts/api";
import { ownerName } from "@/features/posts/utils";
import Logo from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const count = (items, test) => items.filter(test).length;
const postStats = (posts) => [
  ["Total posts", posts.length],
  ["Pending", count(posts, (p) => p.status === "pending")],
  ["Approved", count(posts, (p) => p.status === "approved")],
  ["Sponsored", count(posts, (p) => !!p.sponsored)],
];
const userStats = (users) => [
  ["Total users", users.length],
  ["Providers", count(users, isAdmin)],
];
const categoryStats = (categories) => [
  ["Categories", categories.length],
  ["In use", count(categories, (c) => c.postCount > 0)],
];
const postText = (post) => [post.title, post.category, ownerName(post)].join(" ");
const userText = (user) => [user.name, user.username, user.email, user.phone].join(" ");

const queue = (status) =>
  function Queue(posts, reload) {
    return <ModerationQueue posts={posts.filter((p) => p.status === status)} onChanged={reload} />;
  };

export default function DashboardView() {
  const { user, logout } = useAuth();
  const [active, setActive] = useState("pending");

  // To add a section, add one entry here.
  const postSection = { fetcher: getAllPosts, stats: postStats, searchText: postText };
  const sections = [
    {
      ...postSection,
      value: "pending",
      label: "Pending posts",
      icon: Clock,
      description: "Review new ads before they go live.",
      render: queue("pending"),
    },
    {
      ...postSection,
      value: "approved",
      label: "Approved posts",
      icon: CircleCheck,
      description: "Ads that are currently approved.",
      render: queue("approved"),
    },
    {
      ...postSection,
      value: "posts",
      label: "All posts",
      icon: LayoutGrid,
      description: "Edit schedule and ranking, or delete ads.",
      render: (posts, reload) => <PostManager posts={posts} onChanged={reload} />,
    },
    {
      value: "providers",
      label: "Users",
      icon: Users,
      description: "Manage accounts and provider access.",
      fetcher: getUsers,
      stats: userStats,
      searchText: userText,
      render: (users, reload) => (
        <UsersTable users={users} currentUserId={user.id || user._id} onChanged={reload} />
      ),
    },
    {
      value: "categories",
      label: "Categories",
      icon: Tags,
      description: "The list people choose from when they post an ad.",
      fetcher: getCategoriesWithCounts,
      stats: categoryStats,
      searchText: (category) => category.name,
      render: (categories, reload) => (
        <CategoryManager categories={categories} onChanged={reload} />
      ),
    },
  ];
  const section = sections.find((item) => item.value === active);

  return (
    <div className="min-h-screen lg:flex">
      <aside className="flex flex-col gap-4 bg-brand-navy p-4 text-white/70 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-white px-2 py-1">
            <Logo className="h-12" />
          </span>
          <span className="text-sm font-semibold text-white">Admin</span>
        </div>

        <nav aria-label="Admin sections" className="flex gap-1 overflow-x-auto lg:flex-col">
          {sections.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-current={value === active ? "page" : undefined}
              onClick={() => setActive(value)}
              className={cn(
                "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 hover:text-white",
                value === active &&
                  "bg-brand-yellow text-brand-navy hover:bg-brand-yellow hover:text-brand-navy",
              )}
            >
              <Icon className="size-4" /> {label}
            </button>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-sm lg:mt-auto lg:flex-col lg:items-stretch">
          <div>
            <p className="truncate font-semibold text-white">{user.name || user.username}</p>
            <p className="text-xs capitalize">{user.role}</p>
          </div>
          <div className="flex gap-2 lg:flex-col">
            <Button asChild variant="ghost" size="lg" className="justify-start">
              <Link href={ROUTES.home}>
                <ExternalLink /> View site
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="justify-start"
              onClick={() => logout(ROUTES.login)}
            >
              <LogOut /> Log out
            </Button>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 lg:p-8">
        {/* Keyed, so switching sections loads fresh data and clears the search. */}
        <AdminPanel
          key={section.value}
          title={section.label}
          description={section.description}
          fetcher={section.fetcher}
          stats={section.stats}
          searchText={section.searchText}
        >
          {section.render}
        </AdminPanel>
      </main>
    </div>
  );
}
