"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import EditPostDialog from "@/features/admin/components/edit-post-dialog";
import { deletePost } from "@/features/posts/api";
import PostCardShell from "@/features/posts/components/post-card-shell";
import PostSchedule from "@/features/posts/components/post-schedule";
import StatusBadge from "@/features/posts/components/status-badge";
import { ownerName } from "@/features/posts/utils";
import { useConfirm } from "@/components/shared/use-confirm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatLKR } from "@/lib/format";
import { runAction } from "@/lib/run-action";

/** Card grid of all posts with edit and delete. */
export default function PostManager({ posts, onChanged }) {
  const [editing, setEditing] = useState(null);
  const [confirm, confirmDialog] = useConfirm();

  const confirmDelete = (post) =>
    confirm({
      title: "Delete post?",
      description: `"${post.title}" will be permanently removed.`,
      action: "Delete",
      onConfirm: async () => {
        if (await runAction(() => deletePost(post._id), "Post deleted")) onChanged();
      },
    });

  if (posts.length === 0) {
    return <p className="py-12 text-center text-muted-foreground">No posts found</p>;
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {posts.map((post) => (
        <PostCardShell key={post._id} post={post} imageClassName="h-40">
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-sm font-bold">{post.title}</h2>
            <StatusBadge status={post.status} />
          </div>
          <p className="text-xs text-muted-foreground">
            {ownerName(post)} • {post.category || "—"}
          </p>
          <div className="flex items-center justify-between">
            <span className="font-bold">{formatLKR(post.price)}</span>
            <Badge variant="outline">sort: {post.sortCount || 0}</Badge>
          </div>
          <PostSchedule post={post} />
          <div className="mt-auto flex gap-2 pt-1">
            <Button variant="outline" onClick={() => setEditing(post)}>
              <Pencil /> Edit
            </Button>
            <Button variant="destructive" onClick={() => confirmDelete(post)}>
              <Trash2 /> Delete
            </Button>
          </div>
        </PostCardShell>
      ))}
      {editing && (
        <EditPostDialog post={editing} onClose={() => setEditing(null)} onSaved={onChanged} />
      )}
      {confirmDialog}
    </div>
  );
}
