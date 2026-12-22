import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PostImage({ src, alt, className, fit = "object-cover" }) {
  return (
    <div
      className={cn("flex h-44 items-center justify-center overflow-hidden bg-muted", className)}
    >
      {src ? (
        <img src={src} alt={alt || ""} loading="lazy" className={cn("size-full", fit)} />
      ) : (
        <span className="flex flex-col items-center gap-1 text-xs text-muted-foreground">
          <ImageIcon className="size-10 opacity-40" />
          No image
        </span>
      )}
    </div>
  );
}
