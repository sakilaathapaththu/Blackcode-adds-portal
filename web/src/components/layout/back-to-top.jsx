"use client";

import { ArrowUp } from "lucide-react";
import { useScrolledPast } from "@/hooks/use-scrolled-past";
import { Button } from "@/components/ui/button";

export default function BackToTop() {
  if (!useScrolledPast(300)) return null;

  return (
    <Button
      size="icon"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed right-5 bottom-5 z-30 size-12 rounded-full bg-gradient-to-br from-[#007bff] to-[#00c853] shadow-lg"
    >
      <ArrowUp className="size-5" />
    </Button>
  );
}
