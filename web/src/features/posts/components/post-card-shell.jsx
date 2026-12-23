/** The frame every post card shares: image on top, content below. */
import PostImage from "@/features/posts/components/post-image";
import { imageURL } from "@/features/posts/utils";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function PostCardShell({ post, imageFit, imageClassName, className, children }) {
  return (
    <Card className={cn("relative gap-0 overflow-hidden py-0", className)}>
      <PostImage
        src={imageURL(post.image)}
        alt={post.title}
        fit={imageFit}
        className={imageClassName}
      />
      <div className="flex flex-1 flex-col gap-2 p-4">{children}</div>
    </Card>
  );
}
