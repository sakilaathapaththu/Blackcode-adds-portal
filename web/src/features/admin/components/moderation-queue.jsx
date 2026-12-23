"use client";

import DataTable from "@/features/admin/components/data-table";
import { moderatePost } from "@/features/posts/api";
import PostSchedule from "@/features/posts/components/post-schedule";
import StatusBadge from "@/features/posts/components/status-badge";
import { ownerName } from "@/features/posts/utils";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { TableCell, TableRow } from "@/components/ui/table";
import { formatLKR } from "@/lib/format";
import { runAction } from "@/lib/run-action";

const COLUMNS = ["Title", "Owner", "Category", "Price", "Status", "Sponsored", "Window", "Actions"];

/** Table of posts with approve, cancel and sponsor controls. */
export default function ModerationQueue({ posts, onChanged }) {
  const moderate = async (post, changes) => {
    if (await runAction(() => moderatePost(post._id, changes))) onChanged();
  };

  return (
    <DataTable columns={COLUMNS} rows={posts} emptyMessage="No posts here">
      {(post) => (
        <TableRow key={post._id}>
          <TableCell className="max-w-xs px-4 py-4 whitespace-normal">
            <p className="font-semibold">{post.title}</p>
            <p className="line-clamp-2 text-xs text-muted-foreground">{post.description || "-"}</p>
          </TableCell>
          <TableCell>{ownerName(post)}</TableCell>
          <TableCell>{post.category}</TableCell>
          <TableCell>{formatLKR(post.price)}</TableCell>
          <TableCell>
            <StatusBadge status={post.status} />
          </TableCell>
          <TableCell>
            <Checkbox
              aria-label="Sponsored"
              checked={!!post.sponsored}
              onCheckedChange={(checked) => moderate(post, { sponsored: checked ? 1 : 0 })}
            />
          </TableCell>
          <TableCell>
            <PostSchedule post={post} />
          </TableCell>
          <TableCell>
            <div className="flex gap-2">
              {post.status !== "approved" && (
                <Button
                  className="bg-emerald-600 hover:bg-emerald-700"
                  onClick={() => moderate(post, { status: "approved" })}
                >
                  Approve
                </Button>
              )}
              {post.status !== "canceled" && (
                <Button
                  variant="destructive"
                  onClick={() => moderate(post, { status: "canceled" })}
                >
                  Cancel
                </Button>
              )}
            </div>
          </TableCell>
        </TableRow>
      )}
    </DataTable>
  );
}
