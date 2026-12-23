import { ROLES } from "@/features/auth/roles";
import ProtectedRoute from "@/features/auth/components/protected-route";
import NewPostView from "@/features/posts/views/new-post-view";

export default function NewPostPage() {
  return (
    <ProtectedRoute role={ROLES.user}>
      <NewPostView />
    </ProtectedRoute>
  );
}
