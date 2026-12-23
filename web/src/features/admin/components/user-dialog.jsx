"use client";

import { createUser, updateUser } from "@/features/admin/api";
import { accountSchema } from "@/features/admin/schemas";
import { ROLES } from "@/features/auth/roles";
import { useZodForm } from "@/hooks/use-zod-form";
import { PasswordField, SelectField, TextField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { runAction } from "@/lib/run-action";

const ROLE_OPTIONS = [
  { value: ROLES.admin, label: "Admin (provider)" },
  { value: ROLES.user, label: "User" },
];

/** Add a new account, or edit `user` when it has an id. */
export default function UserDialog({ user, isSelf, onClose, onSaved }) {
  const isNew = !user._id;
  const form = useZodForm(accountSchema(user), {
    name: user.name || "",
    username: user.username || "",
    email: user.email || "",
    phone: user.phone || "",
    role: user.role || ROLES.admin,
    password: "",
  });

  const onSubmit = async (values) => {
    const save = () => (isNew ? createUser(values) : updateUser(user._id, values));
    if (await runAction(save, isNew ? "Account created" : "Account updated")) {
      onClose();
      onSaved();
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[90vh] overflow-y-auto sm:max-w-xl"
      >
        <DialogHeader>
          <DialogTitle>{isNew ? "Add admin" : `Edit ${user.name || user.username}`}</DialogTitle>
        </DialogHeader>
        <Form form={form} onSubmit={onSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="name" label="Full name" autoComplete="off" />
            <TextField name="username" label="Username" autoComplete="off" />
            <TextField name="email" label="Email" type="email" autoComplete="off" />
            <TextField name="phone" label="Phone" inputMode="tel" autoComplete="off" />
          </div>
          {!isSelf && <SelectField name="role" label="Role" options={ROLE_OPTIONS} />}
          <PasswordField
            name="password"
            label={isNew ? "Password" : "New password (leave empty to keep current)"}
            autoComplete="new-password"
          />
          {isSelf && (
            <p className="text-xs text-muted-foreground">
              Changing your own password will sign you out.
            </p>
          )}
          <DialogFooter>
            <Button type="button" variant="outline" size="lg" onClick={onClose}>
              Cancel
            </Button>
            <SubmitButton>{isNew ? "Create account" : "Save changes"}</SubmitButton>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
