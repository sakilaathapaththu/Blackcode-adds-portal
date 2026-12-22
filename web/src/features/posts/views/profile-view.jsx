"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { useAuth } from "@/features/auth/auth-context";
import { deletePost, getMyPosts } from "@/features/posts/api";
import MyPostCard from "@/features/posts/components/my-post-card";
import { useApiData } from "@/hooks/use-api-data";
import { PageContainer, PageHeader } from "@/components/shared/page";
import { EmptyState, ErrorState } from "@/components/shared/states";
import { useConfirm } from "@/components/shared/use-confirm";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { runAction } from "@/lib/run-action";

const GRID = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";

const newPostButton = (
  <Button asChild size="lg" className="font-bold">
    <Link href={ROUTES.newPost}>
      <Plus /> Post Your Ad
    </Link>
  </Button>
);

export default function ProfileView() {
  const { user } = useAuth();
  const { data: posts, error, reload } = useApiData(getMyPosts);
  const [confirm, confirmDialog] = useConfirm();

  const confirmDelete = (post) =>
    confirm({
      title: "Delete this post?",
      description: `"${post.title}" will be permanently removed.`,
      action: "Delete",
      onConfirm: async () => {
        if (await runAction(() => deletePost(post._id), "Post deleted")) reload();
      },
    });

  const renderPosts = () => {
    if (error) return <ErrorState message={error} onRetry={reload} />;
    if (!posts) {
      return (
        <div className={GRID}>
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-80 rounded-xl" />
          ))}
        </div>
      );
    }
    if (posts.length === 0) {
      return (
        <EmptyState
          title="You haven’t created any posts yet"
          description="Click “Post Your Ad” to create your first listing."
          action={newPostButton}
        />
      );
    }
    return (
      <div className={GRID}>
        {posts.map((post) => (
          <MyPostCard key={post._id} post={post} onDelete={confirmDelete} />
        ))}
      </div>
    );
  };

  return (
    <PageContainer>
      <PageHeader
        title={user.name ? `${user.name}'s Profile` : "Your Profile"}
        description={`@${user.username} · ${user.email}`}
        action={newPostButton}
      />
      {renderPosts()}
      {confirmDialog}
    </PageContainer>
  );
}
