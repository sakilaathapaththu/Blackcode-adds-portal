"use client";

import { useEffect } from "react";
import { getSiteStats } from "@/features/site/api";
import { useApiData } from "@/hooks/use-api-data";

const REFRESH_MS = 45_000;
const STATS = [
  ["onlineNow", "online now"],
  ["uniqueToday", "visitors today"],
  ["pageViewsToday", "views today"],
  ["registeredUsers", "members"],
];

/** Visitor counters in the footer. */
export default function LiveStats() {
  const { data, error, reload } = useApiData(getSiteStats);

  useEffect(() => {
    const id = setInterval(reload, REFRESH_MS);
    return () => clearInterval(id);
  }, [reload]);

  return (
    <dl title={error || "Live site stats"} className="grid grid-cols-4 gap-2 md:grid-cols-2">
      {STATS.map(([key, label]) => (
        <div
          key={key}
          className="flex flex-col-reverse rounded-xl border border-white/10 bg-white/5 px-4 py-2 md:min-w-28"
        >
          <dt className="text-xs">{label}</dt>
          <dd className="text-xl font-bold text-white">{data?.[key] ?? 0}</dd>
        </div>
      ))}
    </dl>
  );
}
