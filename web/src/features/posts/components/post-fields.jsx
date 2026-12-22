"use client";

import { useWatch } from "react-hook-form";
import { CATEGORIES, MAX_DESCRIPTION_WORDS } from "@/features/posts/constants";
import { SelectField, TextareaField, TextField } from "@/components/form/fields";
import { Progress } from "@/components/ui/progress";
import { countWords } from "@/lib/format";

function categoryOptions(current) {
  // keep an older, unlisted category selectable while editing
  const names = current && !CATEGORIES.includes(current) ? [current, ...CATEGORIES] : CATEGORIES;
  return names.map((name) => ({ value: name, label: name }));
}

function WordCounter() {
  const words = countWords(useWatch({ name: "description" }));
  return (
    <>
      <Progress value={Math.min(100, (words / MAX_DESCRIPTION_WORDS) * 100)} />
      <p className="text-xs text-muted-foreground">
        {words}/{MAX_DESCRIPTION_WORDS} words
      </p>
    </>
  );
}

/**
 * The inputs shared by "new post" and "edit post". Use inside <Form>.
 * priceExtra renders under the price, e.g. the negotiable checkbox.
 */
export default function PostFields({ priceProps, priceExtra, contactProps, showWordCount }) {
  const category = useWatch({ name: "category" });

  return (
    <>
      <TextField name="title" label="Title" />
      <SelectField
        name="category"
        label="Category"
        placeholder="Select a category"
        options={categoryOptions(category)}
      />
      <TextField name="price" label="Price (LKR)" inputMode="decimal" {...priceProps} />
      {priceExtra}
      <TextField name="deliveryTime" label="Delivery Time (optional)" />
      <TextField name="contact" label="Contact" inputMode="numeric" {...contactProps} />
      <TextareaField name="description" label="Description" rows={4}>
        {showWordCount && <WordCounter />}
      </TextareaField>
      <TextField
        name="specializations"
        label="Specializations (optional)"
        hint="Separate with commas"
        placeholder="React, Node.js, MongoDB"
      />
    </>
  );
}
