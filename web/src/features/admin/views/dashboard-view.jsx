"use client";

import { LogOut } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { getUsers } from "@/features/admin/api";
import AdminPanel from "@/features/admin/components/admin-panel";
import ModerationQueue from "@/features/admin/components/moderation-queue";
import PostManager from "@/features/admin/components/post-manager";
import UsersTable from "@/features/admin/components/users-table";
import { useAuth } from "@/features/auth/auth-context";
import { getAllPosts } from "@/features/posts/api";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const byStatus = (status) =>
  function Queue(posts, reload) {
    return <ModerationQueue posts={posts.filter((p) => p.status === status)} onChanged={reload} />;
  };

export default function DashboardView() {
  const { user, logout } = useAuth();

  // To add a tab, add one entry here.
  const tabs = [
    { value: "pending", label: "Pending Posts", fetcher: getAllPosts, render: byStatus("pending") },
    {
      value: "approved",
      label: "Approved Posts",
      fetcher: getAllPosts,
      render: byStatus("approved"),
    },
    {
      value: "posts",
      label: "All Posts",
      fetcher: getAllPosts,
      render: (posts, reload) => <PostManager posts={posts} onChanged={reload} />,
    },
    {
      value: "providers",
      label: "Providers",
      fetcher: getUsers,
      render: (users, reload) => (
        <UsersTable users={users} currentUserId={user.id || user._id} onChanged={reload} />
      ),
    },
  ];

  return (
    <div className="min-h-screen">
      <header className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-4 py-3 text-white">
        <h1 className="text-lg font-bold">Admin Console</h1>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-slate-300">
            {user.name || user.username} ({user.role})
          </span>
          <Button variant="secondary" onClick={() => logout(ROUTES.login)}>
            <LogOut /> Logout
          </Button>
        </div>
      </header>

      <Tabs defaultValue={tabs[0].value} className="p-4">
        <TabsList className="max-w-full justify-start overflow-x-auto">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {/* Only the open tab is mounted, so switching tabs loads fresh data. */}
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <AdminPanel fetcher={tab.fetcher}>{tab.render}</AdminPanel>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
