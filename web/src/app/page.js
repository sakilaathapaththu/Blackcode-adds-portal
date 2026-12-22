import PostsView from "@/features/posts/views/posts-view";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return <PostsView />;
}
