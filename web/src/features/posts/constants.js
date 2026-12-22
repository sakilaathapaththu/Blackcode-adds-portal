export const CATEGORIES = [
  "Web Development",
  "Design",
  "Marketing",
  "AI & ML",
  "Consulting",
  "Content Writing",
  "Education",
  "Others",
];

/** Moderation states, matching the API's Post model. */
export const POST_STATUSES = [
  { value: "pending", label: "Pending", badgeClass: "bg-yellow-100 text-yellow-800" },
  { value: "approved", label: "Approved", badgeClass: "bg-green-100 text-green-800" },
  { value: "canceled", label: "Canceled", badgeClass: "bg-red-100 text-red-800" },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "price-low", label: "Price: Low → High" },
  { value: "price-high", label: "Price: High → Low" },
];

export const MAX_DESCRIPTION_WORDS = 150;
export const MAX_FILTER_PRICE = 100000; // the top of the slider means "no upper limit"
