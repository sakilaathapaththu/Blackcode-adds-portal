import { POST_STATUSES } from "@/features/posts/constants";
import { Badge } from "@/components/ui/badge";

export default function StatusBadge({ status }) {
  const known = POST_STATUSES.find((item) => item.value === status);
  return (
    <Badge variant="secondary" className={known?.badgeClass}>
      {known?.label || status || "Unknown"}
    </Badge>
  );
}
