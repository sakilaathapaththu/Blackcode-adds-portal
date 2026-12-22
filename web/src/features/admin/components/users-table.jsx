"use client";

import DataTable from "@/features/admin/components/data-table";
import { deleteUser, setUserRole } from "@/features/admin/api";
import { isAdmin, ROLES } from "@/features/auth/roles";
import { useConfirm } from "@/components/shared/use-confirm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { runAction } from "@/lib/run-action";

const COLUMNS = ["Name", "Username", "Email", "Phone", "Role", "Actions"];

export default function UsersTable({ users, currentUserId, onChanged }) {
  const [confirm, confirmDialog] = useConfirm();

  const confirmThen = ({ request, success, ...dialog }) =>
    confirm({
      ...dialog,
      onConfirm: async () => {
        if (await runAction(request, success)) onChanged();
      },
    });

  const promote = (user) =>
    confirmThen({
      title: "Promote to provider?",
      description: `${user.name || user.username} will get full admin access.`,
      action: "Promote",
      request: () => setUserRole(user._id, ROLES.admin),
      success: "User promoted to provider",
    });

  const remove = (user) =>
    confirmThen({
      title: "Delete this user account?",
      description: `${user.name || user.username} and all their posts will be removed. This cannot be undone.`,
      action: "Delete",
      request: () => deleteUser(user._id),
      success: "User deleted",
    });

  return (
    <>
      <DataTable columns={COLUMNS} rows={users} emptyMessage="No users">
        {(user) => {
          const isSelf = user._id === currentUserId;
          return (
            <TableRow key={user._id}>
              <TableCell>{user.name || "-"}</TableCell>
              <TableCell>{user.username || "-"}</TableCell>
              <TableCell>{user.email || "-"}</TableCell>
              <TableCell>{user.phone || "-"}</TableCell>
              <TableCell>
                <Badge variant="secondary">{user.role}</Badge>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  {!isAdmin(user) && (
                    <Button onClick={() => promote(user)}>Promote to Provider</Button>
                  )}
                  <Button
                    variant="destructive"
                    disabled={isSelf}
                    title={isSelf ? "You cannot delete your own account" : "Delete this user"}
                    onClick={() => remove(user)}
                  >
                    Delete User
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          );
        }}
      </DataTable>
      {confirmDialog}
    </>
  );
}
