import { Field } from "@/components/form/field";
import { Input } from "@/components/ui/input";

export function ImageField({ label, onChange }) {
  return (
    <Field label={label} htmlFor="image">
      <Input
        id="image"
        type="file"
        accept="image/*"
        onChange={(e) => onChange(e.target.files?.[0] || null)}
      />
    </Field>
  );
}
