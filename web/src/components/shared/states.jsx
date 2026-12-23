/** Loading, error and empty placeholders used by every screen. */
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Spinner({ className }) {
  return <Loader2 aria-label="Loading" className={cn("size-4 animate-spin", className)} />;
}

export function PageSpinner() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Spinner className="size-10 text-primary" />
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="py-10 text-center">
      <p className="mb-3 text-destructive">{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-xl bg-card px-6 py-16 text-center shadow-sm">
      <p className="text-lg font-bold">{title}</p>
      <p className="text-sm text-muted-foreground">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
