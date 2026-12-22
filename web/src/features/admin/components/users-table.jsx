"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import DataTable from "@/features/admin/components/data-table";
import UserDialog from "@/features/admin/components/user-dialog";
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
  // null = closed, {} = adding a new account, a user = editing that account
  const [editing, setEditing] = useState(null);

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
      <div className="mb-3 flex justify-end">
        <Button size="lg" onClick={() => setEditing({})}>
          <Plus /> Add admin
        </Button>
      </div>
      <DataTable columns={COLUMNS} rows={users} emptyMessage="No users found">
        {(user) => {
          const isSelf = user._id === currentUserId;
          return (
            <TableRow key={user._id}>
              <TableCell className="px-4 py-3">
                <div className="flex items-center gap-3 font-medium">
                  <span className="flex size-8 items-center justify-center rounded-full bg-muted text-xs font-bold uppercase">
                    {(user.name || user.username || "?").charAt(0)}
                  </span>
                  {user.name || "-"}
                </div>
              </TableCell>
              <TableCell>{user.username || "-"}</TableCell>
              <TableCell>{user.email || "-"}</TableCell>
              <TableCell>{user.phone || "-"}</TableCell>
              <TableCell>
                <Badge variant="secondary">{user.role}</Badge>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setEditing(user)}>
                    Edit
                  </Button>
                  {!isAdmin(user) && (
                    <Button variant="outline" onClick={() => promote(user)}>
                      Make provider
                    </Button>
                  )}
                  <Button
                    variant="destructive"
                    disabled={isSelf}
                    title={isSelf ? "You cannot delete your own account" : "Delete this user"}
                    onClick={() => remove(user)}
                  >
                    Delete
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          );
        }}
      </DataTable>
      {editing && (
        <UserDialog
          user={editing}
          isSelf={editing._id === currentUserId}
          onClose={() => setEditing(null)}
          onSaved={onChanged}
        />
      )}
      {confirmDialog}
    </>
  );
}
