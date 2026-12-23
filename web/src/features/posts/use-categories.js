"use client";

import { getCategories } from "@/features/posts/api";
import { useApiData } from "@/hooks/use-api-data";

/** Category names, as managed in the admin panel. Empty until loaded. */
export function useCategories() {
  const { data } = useApiData(getCategories);
  return data ? data.map((category) => category.name) : [];
}
