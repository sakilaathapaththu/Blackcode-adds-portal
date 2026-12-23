"use client";

import { useForm } from "react-hook-form";
import { updatePost } from "@/features/posts/api";
import ModerationFields from "@/features/posts/components/moderation-fields";
import { TextField } from "@/components/form/fields";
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
import { digitsOnly, toISO, toLocalInput } from "@/lib/format";
import { runAction } from "@/lib/run-action";

/** Admin settings of one post: moderation, ranking and visibility window. */
export default function EditPostDialog({ post, onClose, onSaved }) {
  const form = useForm({
    defaultValues: {
      status: post.status || "pending",
      sponsored: !!post.sponsored,
      sortCount: String(post.sortCount ?? 0),
      startDate: toLocalInput(post.startDate),
      endDate: toLocalInput(post.endDate),
    },
  });

  const onSubmit = async ({ sponsored, sortCount, startDate, endDate, status }) => {
    const changes = {
      status,
      sponsored: sponsored ? 1 : 0,
      sortCount: Number(sortCount) || 0,
      startDate: toISO(startDate),
      endDate: toISO(endDate),
    };
    if (await runAction(() => updatePost(post._id, changes), "Post updated")) {
      onClose();
      onSaved();
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent aria-describedby={undefined} className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Edit Post — {post.title}</DialogTitle>
        </DialogHeader>
        <Form form={form} onSubmit={onSubmit}>
          <ModerationFields />
          <TextField
            name="sortCount"
            label="Sort count"
            inputMode="numeric"
            transform={digitsOnly()}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="startDate" label="Start Date" type="datetime-local" />
            <TextField name="endDate" label="End Date" type="datetime-local" />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" size="lg" onClick={onClose}>
              Close
            </Button>
            <SubmitButton>Save Changes</SubmitButton>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
