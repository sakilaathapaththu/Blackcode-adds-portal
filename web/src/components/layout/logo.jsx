import Image from "next/image";
import logo from "@/assets/img/campushub-logo-full.png";
import { cn } from "@/lib/utils";
import { SITE } from "@/config/site";

export default function Logo({ className }) {
  return (
    <Image src={logo} alt={SITE.name} sizes="200px" className={cn("h-14 w-auto", className)} />
  );
}
