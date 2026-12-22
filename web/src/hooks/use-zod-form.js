import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

/** react-hook-form with a Zod schema: validate on leaving a field, then live. */
export function useZodForm(schema, defaultValues) {
  return useForm({ resolver: zodResolver(schema), defaultValues, mode: "onTouched" });
}
