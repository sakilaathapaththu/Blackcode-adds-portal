"use client";

import { RefreshCw } from "lucide-react";
import { useApiData } from "@/hooks/use-api-data";
import { ErrorState, PageSpinner } from "@/components/shared/states";
import { Button } from "@/components/ui/button";

/**
 * What every dashboard tab does: load a list, offer a refresh, show loading and errors.
 * `children` receives (items, reload).
 */
export default function AdminPanel({ fetcher, children }) {
  const { data, error, reload } = useApiData(fetcher);

  return (
    <>
      <Button variant="outline" className="mb-3" onClick={reload}>
        <RefreshCw /> Refresh
      </Button>
      {error && <ErrorState message={error} onRetry={reload} />}
      {!error && !data && <PageSpinner />}
      {data && children(data, reload)}
    </>
  );
}
