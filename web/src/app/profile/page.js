import ProtectedRoute from "@/features/auth/components/protected-route";
import ProfileView from "@/features/posts/views/profile-view";

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileView />
    </ProtectedRoute>
  );
}
