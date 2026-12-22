import http from "@/lib/http";

export const getSiteStats = () => http.get("/metrics/summary").then((res) => res.data || {});
