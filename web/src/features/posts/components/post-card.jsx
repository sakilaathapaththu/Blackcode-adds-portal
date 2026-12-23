import { Timer } from "lucide-react";
import OwnerAvatar from "@/features/posts/components/owner-avatar";
import PostCardShell from "@/features/posts/components/post-card-shell";
import SponsoredBadge from "@/features/posts/components/sponsored-badge";
import { hasDeliveryTime, hasPrice } from "@/features/posts/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDeliveryTime, formatLKR } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Public listing card on the home page. */
export default function PostCard({ post, sponsored, onView, className }) {
  return (
    <PostCardShell
      post={post}
      className={cn(
        "transition hover:-translate-y-0.5 hover:shadow-lg",
        sponsored && "ring-2 ring-amber-300",
        className,
      )}
    >
      {sponsored && <SponsoredBadge className="absolute top-3 right-3 z-10" />}
      <Badge
        variant="secondary"
        className={cn(
          "font-semibold",
          sponsored ? "bg-amber-50 text-amber-700" : "bg-secondary text-secondary-foreground",
        )}
      >
        {post.category || "Category"}
      </Badge>
      <h3 className="line-clamp-2 min-h-[2.6em] leading-snug font-bold">{post.title}</h3>
      <p className="line-clamp-2 flex-1 text-xs text-muted-foreground">{post.description}</p>
      <div className="flex items-center justify-between border-t pt-2">
        <span className="flex items-center gap-1 text-xs">
          {hasDeliveryTime(post.deliveryTime) && (
            <>
              <Timer className="size-4" /> {formatDeliveryTime(post.deliveryTime)}
            </>
          )}
        </span>
        <OwnerAvatar name={post.owner?.name} />
      </div>
      {hasPrice(post.price) && (
        <p className={cn("text-lg font-bold", sponsored ? "text-amber-600" : "text-primary")}>
          {formatLKR(post.price)}
        </p>
      )}
      <Button
        size="lg"
        className={cn("font-bold", sponsored && "bg-amber-400 text-black hover:bg-amber-500")}
        onClick={() => onView(post)}
      >
        View Details
      </Button>
    </PostCardShell>
  );
}
