"use client";

import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import PostCard from "@/features/posts/components/post-card";
import { Button } from "@/components/ui/button";

export default function SponsoredCarousel({ posts, onView }) {
  const track = useRef(null);

  const move = useCallback((direction) => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!card) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    if (direction > 0 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
  }, []);

  useEffect(() => {
    const id = setInterval(() => move(1), 4000);
    return () => clearInterval(id);
  }, [move]);

  return (
    <section className="mb-8 rounded-xl border border-amber-200 bg-amber-50/50 p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl font-bold text-orange-700">
          <Star className="size-6 fill-amber-500 text-amber-500" /> Sponsored Advertisements
        </h2>
        <div
          className={
            posts.length > 4 ? "flex gap-2" : posts.length > 1 ? "flex gap-2 lg:hidden" : "hidden"
          }
        >
          <Button variant="outline" size="icon" aria-label="Previous" onClick={() => move(-1)}>
            <ChevronLeft />
          </Button>
          <Button variant="outline" size="icon" aria-label="Next" onClick={() => move(1)}>
            <ChevronRight />
          </Button>
        </div>
      </div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto p-1 [scrollbar-width:none]"
      >
        {posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            sponsored
            onView={onView}
            className="w-full shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]"
          />
        ))}
      </div>
    </section>
  );
}
