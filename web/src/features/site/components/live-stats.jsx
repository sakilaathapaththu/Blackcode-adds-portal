"use client";

import { useEffect } from "react";
import { getSiteStats } from "@/features/site/api";
import { useApiData } from "@/hooks/use-api-data";

const REFRESH_MS = 45_000;
const STATS = [
  ["onlineNow", "online"],
  ["uniqueToday", "uniques"],
  ["pageViewsToday", "views"],
  ["registeredUsers", "users"],
];

/** Visitor counters in the footer. */
export default function LiveStats() {
  const { data, error, reload } = useApiData(getSiteStats);

  useEffect(() => {
    const id = setInterval(reload, REFRESH_MS);
    return () => clearInterval(id);
  }, [reload]);

  return (
    <p
      title={error || "Live site stats"}
      className="flex flex-wrap justify-center gap-x-4 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white"
    >
      {STATS.map(([key, label]) => (
        <span key={key}>
          <b>{data?.[key] ?? 0}</b> {label}
        </span>
      ))}
    </p>
  );
}
