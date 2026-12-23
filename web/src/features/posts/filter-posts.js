import { MAX_FILTER_PRICE, SORT_OPTIONS } from "@/features/posts/constants";

export const DEFAULT_FILTERS = {
  search: "",
  category: "all",
  price: [0, MAX_FILTER_PRICE],
  sort: SORT_OPTIONS[0].value,
};

const SORT_DIRECTION = { "price-low": 1, "price-high": -1 };

/** Applies the home page filters. "newest" keeps the order the API returned. */
export function filterPosts(posts, { search, category, price: [min, max], sort }) {
  const query = search.toLowerCase();

  const matches = posts.filter((post) => {
    const price = Number(post.price || 0);
    return (
      String(post.title || "")
        .toLowerCase()
        .includes(query) &&
      (category === "all" || post.category === category) &&
      price >= min &&
      (max >= MAX_FILTER_PRICE || price <= max)
    );
  });

  const direction = SORT_DIRECTION[sort];
  if (!direction) return matches;
  return matches.sort((a, b) => direction * (Number(a.price || 0) - Number(b.price || 0)));
}
