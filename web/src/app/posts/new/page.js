import ProtectedRoute from "@/features/auth/components/protected-route";
import NewPostView from "@/features/posts/views/new-post-view";

export default function NewPostPage() {
  return (
    <ProtectedRoute>
      <NewPostView />
    </ProtectedRoute>
  );
}
