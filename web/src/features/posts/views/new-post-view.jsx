"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useWatch } from "react-hook-form";
import { ROUTES } from "@/config/routes";
import { createPost } from "@/features/posts/api";
import PostFields from "@/features/posts/components/post-fields";
import PostPreview from "@/features/posts/components/post-preview";
import { createPostSchema, EMPTY_POST } from "@/features/posts/schemas";
import { toPostFormData } from "@/features/posts/utils";
import { useObjectURL } from "@/hooks/use-object-url";
import { useZodForm } from "@/hooks/use-zod-form";
import { CheckboxField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { ImageField } from "@/components/form/image-field";
import { SubmitButton } from "@/components/form/submit-button";
import { PageContainer, PageHeader } from "@/components/shared/page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { digitsOnly } from "@/lib/format";
import { runAction } from "@/lib/run-action";

export default function NewPostView() {
  const router = useRouter();
  const [image, setImage] = useState(null);
  const preview = useObjectURL(image);
  const form = useZodForm(createPostSchema, EMPTY_POST);
  const isNegotiable = useWatch({ control: form.control, name: "isNegotiable" });

  const onSubmit = async (values) => {
    const ok = await runAction(
      () => createPost(toPostFormData(values, image)),
      "Post created (pending approval)",
    );
    if (ok) router.push(ROUTES.profile);
  };

  const clearPrice = (checked) => {
    if (checked) form.setValue("price", "", { shouldValidate: true });
  };

  return (
    <PageContainer>
      <PageHeader
        title="Create New Advertisement"
        description="Fill in the details and see a live preview of your post"
      />
      <div className="grid items-start gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Post Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Form form={form} onSubmit={onSubmit}>
              <PostFields
                showWordCount
                priceProps={{ disabled: isNegotiable, transform: digitsOnly() }}
                priceExtra={
                  <CheckboxField
                    name="isNegotiable"
                    label="Price can be negotiated"
                    className="font-normal"
                    onCheckedChange={clearPrice}
                  />
                }
                contactProps={{ transform: digitsOnly(10) }}
              />
              <ImageField label="Image (optional, up to 4 MB)" onChange={setImage} />
              <div className="flex justify-end gap-2 border-t pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => router.push(ROUTES.profile)}
                >
                  Cancel
                </Button>
                <SubmitButton>Create Post</SubmitButton>
              </div>
            </Form>
          </CardContent>
        </Card>
        <PostPreview control={form.control} imageSrc={preview} />
      </div>
    </PageContainer>
  );
}
