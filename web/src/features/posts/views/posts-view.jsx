"use client";

import { useMemo, useState } from "react";
import { getPublicPosts } from "@/features/posts/api";
import PostCard from "@/features/posts/components/post-card";
import PostDetails from "@/features/posts/components/post-details";
import PostFilters from "@/features/posts/components/post-filters";
import SponsoredCarousel from "@/features/posts/components/sponsored-carousel";
import { DEFAULT_FILTERS, filterPosts } from "@/features/posts/filter-posts";
import { useApiData } from "@/hooks/use-api-data";
import { EmptyState, ErrorState, PageSpinner } from "@/components/shared/states";

export default function PostsView() {
  const { data: posts, error, reload } = useApiData(getPublicPosts);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [selected, setSelected] = useState(null);
  const visible = useMemo(() => filterPosts(posts || [], filters), [posts, filters]);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!posts) return <PageSpinner />;

  const sponsored = visible.filter((post) => post.sponsored);
  const regular = visible.filter((post) => !post.sponsored);

  return (
    <div className="mx-auto flex max-w-[1600px] gap-6 px-4 py-6 md:px-6">
      <PostFilters value={filters} onChange={setFilters} />
      <div className="min-w-0 flex-1">
        {sponsored.length > 0 && <SponsoredCarousel posts={sponsored} onView={setSelected} />}
        {regular.length > 0 && (
          <section>
            <h2 className="mb-4 text-xl font-bold text-primary">All Advertisements</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {regular.map((post) => (
                <PostCard key={post._id} post={post} onView={setSelected} />
              ))}
            </div>
          </section>
        )}
        {visible.length === 0 && (
          <EmptyState title="No posts found" description="Try adjusting your filters" />
        )}
      </div>
      <PostDetails post={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
