import { ROLES } from "@/features/auth/roles";
import ProtectedRoute from "@/features/auth/components/protected-route";
import DashboardView from "@/features/admin/views/dashboard-view";

export default function DashboardPage() {
  return (
    <ProtectedRoute role={ROLES.admin}>
      <DashboardView />
    </ProtectedRoute>
  );
}
