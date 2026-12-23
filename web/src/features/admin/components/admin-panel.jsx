"use client";

import { useState } from "react";
import { RefreshCw, Search } from "lucide-react";
import { useApiData } from "@/hooks/use-api-data";
import { ErrorState, PageSpinner } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * What every dashboard section does: heading, counts, search, refresh, loading and errors.
 * `children` receives (matchingItems, reload).
 */
export default function AdminPanel({ title, description, fetcher, stats, searchText, children }) {
  const { data, error, reload } = useApiData(fetcher);
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="flex w-full gap-2 sm:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              aria-label="Search"
              placeholder="Search..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-9 bg-white pl-9"
            />
          </div>
          <Button variant="outline" size="lg" onClick={reload}>
            <RefreshCw /> Refresh
          </Button>
        </div>
      </div>

      {error && <ErrorState message={error} onRetry={reload} />}
      {!error && !data && <PageSpinner />}
      {data && (
        <>
          <dl className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {stats(data).map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse rounded-xl border bg-card p-4">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="text-2xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>
          {children(
            needle ? data.filter((item) => searchText(item).toLowerCase().includes(needle)) : data,
            reload,
          )}
        </>
      )}
    </>
  );
}
