"use client";

/**
 * Form controls bound to react-hook-form by `name`. Use them inside <Form>.
 * Each one renders its own label and validation message.
 */
import { useState } from "react";
import { useController } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Field } from "@/components/form/field";
import { OptionSelect } from "@/components/form/option-select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

/** `transform` cleans the typed value before it is stored (e.g. digits only). */
function useTextControl(name, transform) {
  const { field, fieldState } = useController({ name });
  return {
    error: fieldState.error?.message,
    props: {
      ...field,
      id: name,
      "aria-invalid": fieldState.invalid,
      onChange: (e) => field.onChange(transform ? transform(e.target.value) : e.target.value),
    },
  };
}

export function TextField({ name, label, hint, transform, ...inputProps }) {
  const control = useTextControl(name, transform);
  return (
    <Field label={label} htmlFor={name} hint={hint} error={control.error}>
      <Input {...inputProps} {...control.props} />
    </Field>
  );
}

export function PasswordField({ name, label, ...inputProps }) {
  const [visible, setVisible] = useState(false);
  const control = useTextControl(name);
  return (
    <Field label={label} htmlFor={name} error={control.error}>
      <div className="relative">
        <Input
          {...inputProps}
          {...control.props}
          type={visible ? "text" : "password"}
          className="pr-10"
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute top-0.5 right-0.5"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? <EyeOff /> : <Eye />}
        </Button>
      </div>
    </Field>
  );
}

/** `children` renders under the textarea, e.g. a word counter. */
export function TextareaField({ name, label, hint, children, ...textareaProps }) {
  const control = useTextControl(name);
  return (
    <Field label={label} htmlFor={name} hint={hint} error={control.error}>
      <Textarea {...textareaProps} {...control.props} />
      {children}
    </Field>
  );
}

export function SelectField({ name, label, options, placeholder }) {
  const { field, fieldState } = useController({ name });
  return (
    <Field label={label} htmlFor={name} error={fieldState.error?.message}>
      <OptionSelect
        id={name}
        aria-invalid={fieldState.invalid}
        options={options}
        placeholder={placeholder}
        value={field.value}
        onChange={field.onChange}
      />
    </Field>
  );
}

export function CheckboxField({ name, label, onCheckedChange, className }) {
  const { field } = useController({ name });
  return (
    <Label className={className}>
      <Checkbox
        checked={field.value}
        onCheckedChange={(state) => {
          const checked = state === true;
          field.onChange(checked);
          onCheckedChange?.(checked);
        }}
      />
      {label}
    </Label>
  );
}
