import { useFormState } from "react-hook-form";
import { Spinner } from "@/components/shared/states";
import { Button } from "@/components/ui/button";

/** Disables itself and shows a spinner while the surrounding <Form> submits. */
export function SubmitButton({ children, ...props }) {
  const { isSubmitting } = useFormState();
  return (
    <Button type="submit" size="lg" disabled={isSubmitting} {...props}>
      {isSubmitting && <Spinner />}
      {children}
    </Button>
  );
}
