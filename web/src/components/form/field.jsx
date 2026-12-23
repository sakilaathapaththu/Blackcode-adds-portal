import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** Label + control + error/hint line */
export function Field({ label, htmlFor, error, hint, className, children }) {
  return (
    <div className={cn("grid content-start gap-1.5", className)}>
      {label && <Label htmlFor={htmlFor}>{label}</Label>}
      {children}
      {error ? (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}
