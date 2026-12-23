"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { createCategory, deleteCategory, renameCategory } from "@/features/admin/api";
import DataTable from "@/features/admin/components/data-table";
import { useConfirm } from "@/components/shared/use-confirm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TableCell, TableRow } from "@/components/ui/table";
import { runAction } from "@/lib/run-action";

const COLUMNS = ["Category", "Ads", "Actions"];

/** A one-line name form, used to add a category and to rename one. */
function NameForm({ initial = "", label, submitText, onSubmit, onCancel }) {
  const [name, setName] = useState(initial);
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    if (await onSubmit(name.trim())) setName("");
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className="flex max-w-md gap-2">
      <Input
        aria-label={label}
        placeholder={label}
        maxLength={40}
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="h-9 bg-white"
      />
      <Button type="submit" size="lg" disabled={busy || !name.trim()}>
        {submitText}
      </Button>
      {onCancel && (
        <Button type="button" variant="ghost" size="lg" onClick={onCancel}>
          Cancel
        </Button>
      )}
    </form>
  );
}

export default function CategoryManager({ categories, onChanged }) {
  const [editingId, setEditingId] = useState(null);
  const [confirm, confirmDialog] = useConfirm();

  const save = async (request, message) => {
    const ok = await runAction(request, message);
    if (ok) await onChanged();
    return ok;
  };

  const rename = async (category, name) => {
    const ok = await save(() => renameCategory(category._id, name), "Category renamed");
    if (ok) setEditingId(null);
    return ok;
  };

  const remove = (category) =>
    confirm({
      title: "Delete category?",
      description: `"${category.name}" will no longer be available for new ads.`,
      action: "Delete",
      onConfirm: () => save(() => deleteCategory(category._id), "Category deleted"),
    });

  return (
    <div className="grid gap-4">
      <NameForm
        label="New category name"
        submitText={
          <>
            <Plus /> Add
          </>
        }
        onSubmit={(name) => save(() => createCategory(name), "Category added")}
      />

      <DataTable columns={COLUMNS} rows={categories} emptyMessage="No categories found">
        {(category) => (
          <TableRow key={category._id}>
            <TableCell className="px-4 py-3 font-medium">
              {editingId === category._id ? (
                <NameForm
                  initial={category.name}
                  label="Category name"
                  submitText="Save"
                  onSubmit={(name) => rename(category, name)}
                  onCancel={() => setEditingId(null)}
                />
              ) : (
                category.name
              )}
            </TableCell>
            <TableCell>{category.postCount}</TableCell>
            <TableCell>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setEditingId(category._id)}>
                  <Pencil /> Rename
                </Button>
                <Button
                  variant="destructive"
                  disabled={category.postCount > 0}
                  title={category.postCount > 0 ? "Ads are using this category" : undefined}
                  onClick={() => remove(category)}
                >
                  <Trash2 /> Delete
                </Button>
              </div>
            </TableCell>
          </TableRow>
        )}
      </DataTable>
      {confirmDialog}
    </div>
  );
}
