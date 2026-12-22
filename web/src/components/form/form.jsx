"use client";

import { FormProvider } from "react-hook-form";
import { cn } from "@/lib/utils";

/** A react-hook-form <form>. The fields inside find the form through context. */
export function Form({ form, onSubmit, className, children }) {
  return (
    <FormProvider {...form}>
      <form
        noValidate
        className={cn("grid gap-4", className)}
        onSubmit={form.handleSubmit(onSubmit)}
      >
        {children}
      </form>
    </FormProvider>
  );
}
