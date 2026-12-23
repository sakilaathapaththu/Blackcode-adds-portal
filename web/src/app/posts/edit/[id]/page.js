import ProtectedRoute from "@/features/auth/components/protected-route";
import EditPostView from "@/features/posts/views/edit-post-view";

export default async function EditPostPage({ params }) {
  const { id } = await params;
  return (
    <ProtectedRoute>
      <EditPostView id={id} />
    </ProtectedRoute>
  );
}
