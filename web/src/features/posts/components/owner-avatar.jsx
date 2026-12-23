import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function colorFor(name) {
  let hash = 0;
  for (const ch of name) hash = ch.charCodeAt(0) + ((hash << 5) - hash);
  return `#${[0, 8, 16].map((s) => ((hash >> s) & 0xff).toString(16).padStart(2, "0")).join("")}`;
}

export default function OwnerAvatar({ name, className }) {
  const safe = name || "A";
  return (
    <Avatar size="sm" className={className}>
      <AvatarFallback
        className="font-semibold text-white"
        style={{ backgroundColor: colorFor(safe) }}
      >
        {safe[0].toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
}
