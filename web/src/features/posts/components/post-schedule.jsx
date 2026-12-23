import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

/** When the post is visible to the public. */
export default function PostSchedule({ post, className }) {
  return (
    <div className={cn("text-xs text-muted-foreground", className)}>
      <div>Start: {formatDateTime(post.startDate)}</div>
      <div>End: {formatDateTime(post.endDate)}</div>
    </div>
  );
}
