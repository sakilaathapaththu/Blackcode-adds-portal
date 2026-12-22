import Link from "next/link";
import { Pencil, Timer, Trash2, Wallet } from "lucide-react";
import { ROUTES } from "@/config/routes";
import PostCardShell from "@/features/posts/components/post-card-shell";
import PostSchedule from "@/features/posts/components/post-schedule";
import SponsoredBadge from "@/features/posts/components/sponsored-badge";
import StatusBadge from "@/features/posts/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDateTime, formatDeliveryTime, formatLKR } from "@/lib/format";

/** The owner's view of their own post, with edit and delete. */
export default function MyPostCard({ post, onDelete }) {
  return (
    <PostCardShell post={post} imageFit="object-contain" imageClassName="h-52">
      <div className="flex flex-wrap gap-2">
        <Badge>{post.category || "Category"}</Badge>
        <StatusBadge status={post.status} />
        {post.sponsored && <SponsoredBadge />}
      </div>
      <h2 className="font-bold">{post.title}</h2>
      <p className="line-clamp-2 text-sm text-muted-foreground">{post.description}</p>
      <div className="flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-1 font-semibold">
          <Wallet className="size-4" /> {formatLKR(post.price)}
        </span>
        <span className="flex items-center gap-1">
          <Timer className="size-4" /> {formatDeliveryTime(post.deliveryTime)}
        </span>
      </div>
      <PostSchedule post={post} className="border-t pt-2" />
      <p className="text-xs text-muted-foreground">Created: {formatDateTime(post.createdAt)}</p>
      <div className="mt-auto flex gap-2 pt-2">
        <Button asChild size="lg">
          <Link href={ROUTES.editPost(post._id)}>
            <Pencil /> Edit
          </Link>
        </Button>
        <Button variant="destructive" size="lg" onClick={() => onDelete(post)}>
          <Trash2 /> Delete
        </Button>
      </div>
    </PostCardShell>
  );
}
