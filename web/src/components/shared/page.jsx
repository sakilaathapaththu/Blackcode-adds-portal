/** Page width, spacing and headings, so every screen lines up the same way. */
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function PageContainer({ className, children }) {
  return <div className={cn("mx-auto max-w-6xl px-4 py-10", className)}>{children}</div>;
}

export function PageHeader({ title, description, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold">{title}</h1>
        {description && <p className="text-sm break-words text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}

/** The small centred card used by login, registration and password reset. */
export function CenteredCard({ title, description, children }) {
  return (
    <div className="flex justify-center px-4 py-12">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  );
}
