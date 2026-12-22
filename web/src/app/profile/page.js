import { ROLES } from "@/features/auth/roles";
import ProtectedRoute from "@/features/auth/components/protected-route";
import ProfileView from "@/features/posts/views/profile-view";

export default function ProfilePage() {
  return (
    <ProtectedRoute role={ROLES.user}>
      <ProfileView />
    </ProtectedRoute>
  );
}
