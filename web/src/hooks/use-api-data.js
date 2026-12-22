"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Loads data when a component mounts.
 * `fetcher` must be stable (a module-level function, or wrapped in useCallback).
 *
 * data is null until the first successful load.
 */
export function useApiData(fetcher) {
  const [state, setState] = useState({ data: null, error: "" });

  const reload = useCallback(
    () =>
      fetcher()
        .then((data) => setState({ data, error: "" }))
        .catch((error) =>
          setState((previous) => ({ ...previous, error: error.message || "Failed to load." })),
        ),
    [fetcher],
  );

  useEffect(() => {
    reload();
  }, [reload]);

  return { ...state, reload };
}
