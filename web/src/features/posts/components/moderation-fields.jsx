/** Admin-only controls, used on the edit page and in the dashboard dialog. */
import { POST_STATUSES } from "@/features/posts/constants";
import { CheckboxField, SelectField } from "@/components/form/fields";

export default function ModerationFields() {
  return (
    <div className="grid items-end gap-4 sm:grid-cols-2">
      <SelectField name="status" label="Status" options={POST_STATUSES} />
      <CheckboxField name="sponsored" label="Mark as Sponsored" className="pb-2" />
    </div>
  );
}
