import { z } from "zod";
import { MAX_DESCRIPTION_WORDS } from "@/features/posts/constants";
import { countWords } from "@/lib/format";

const required = (message) => z.string().trim().min(1, message);

/** Fields common to creating and editing a post. */
const basePost = z.object({
  title: required("Title is required."),
  category: z.string().min(1, "Category is required."),
  price: z.string().trim(),
  deliveryTime: z.string().trim(),
  contact: z.string().trim(),
  description: required("Description is required."),
  specializations: z.string(),
});

export const createPostSchema = basePost
  .extend({
    isNegotiable: z.boolean(),
    contact: z.string().regex(/^\d{10}$/, "Phone number must be exactly 10 digits."),
    description: required("Description is required.").refine(
      (text) => countWords(text) <= MAX_DESCRIPTION_WORDS,
      `Description cannot exceed ${MAX_DESCRIPTION_WORDS} words.`,
    ),
  })
  .superRefine((values, ctx) => {
    if (!values.isNegotiable && !(Number(values.price) > 0)) {
      ctx.addIssue({
        code: "custom",
        path: ["price"],
        message: "Enter a price, or mark it negotiable.",
      });
    }
  });

/** Editing is more lenient, so that older posts can still be saved. */
export const editPostSchema = basePost.extend({
  price: z
    .string()
    .trim()
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid number (max 2 decimals)"),
  status: z.string(),
  sponsored: z.boolean(),
});

export const EMPTY_POST = {
  title: "",
  category: "",
  price: "",
  deliveryTime: "",
  contact: "",
  description: "",
  specializations: "",
  isNegotiable: false,
};

/** API post -> edit form values. */
export const toEditValues = (post) => ({
  title: post.title || "",
  category: post.category || "",
  price: String(post.price ?? ""),
  deliveryTime: post.deliveryTime || "",
  contact: post.contact || "",
  description: post.description || "",
  specializations: (post.specializations || []).join(", "),
  status: post.status || "pending",
  sponsored: !!post.sponsored,
});
