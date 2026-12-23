"use client";

import { Send } from "lucide-react";
import { z } from "zod";
import { sendContactMessage } from "@/features/site/api";
import { useZodForm } from "@/hooks/use-zod-form";
import { TextareaField, TextField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { runAction } from "@/lib/run-action";

const required = (label, max) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} is too long`);

const schema = z.object({
  name: required("Name", 80),
  email: required("Email", 120).regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Enter a valid email"),
  subject: required("Subject", 120),
  message: required("Message", 2000),
});

const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const form = useZodForm(schema, EMPTY);

  const onSubmit = async (values) => {
    if (
      await runAction(() => sendContactMessage(values), "Message sent. We will reply by email.")
    ) {
      form.reset(EMPTY);
    }
  };

  return (
    <Form form={form} onSubmit={onSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="name" label="Your name" autoComplete="name" />
        <TextField name="email" label="Email" type="email" autoComplete="email" />
      </div>
      <TextField name="subject" label="Subject" />
      <TextareaField name="message" label="Message" rows={6} />
      <SubmitButton>
        <Send /> Send message
      </SubmitButton>
    </Form>
  );
}
