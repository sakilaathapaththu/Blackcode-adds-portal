import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function SponsoredBadge({ className }) {
  return (
    <Badge className={cn("bg-amber-400 font-bold text-black", className)}>
      <Star /> Sponsored
    </Badge>
  );
}
