import { ShoppingBag } from "lucide-react";
import { SITE } from "@/config/site";

export default function Logo({ name = SITE.name }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-[#007bff] to-[#00c853] text-white shadow-md">
        <ShoppingBag className="size-5" />
      </span>
      <span className="bg-gradient-to-br from-[#007bff] to-[#00c853] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
        {name}
      </span>
    </span>
  );
}
