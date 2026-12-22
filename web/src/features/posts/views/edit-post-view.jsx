"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { useAuth } from "@/features/auth/auth-context";
import { isAdmin } from "@/features/auth/roles";
import { getPost, updatePost } from "@/features/posts/api";
import ModerationFields from "@/features/posts/components/moderation-fields";
import PostFields from "@/features/posts/components/post-fields";
import PostImage from "@/features/posts/components/post-image";
import { editPostSchema, toEditValues } from "@/features/posts/schemas";
import { imageURL, toPostFormData } from "@/features/posts/utils";
import { useApiData } from "@/hooks/use-api-data";
import { useObjectURL } from "@/hooks/use-object-url";
import { useZodForm } from "@/hooks/use-zod-form";
import { Field } from "@/components/form/field";
import { Form } from "@/components/form/form";
import { ImageField } from "@/components/form/image-field";
import { SubmitButton } from "@/components/form/submit-button";
import { PageContainer, PageHeader } from "@/components/shared/page";
import { ErrorState, PageSpinner } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toLocalInput } from "@/lib/format";
import { runAction } from "@/lib/run-action";

export default function EditPostView({ id }) {
  const needsReview = !isAdmin(useAuth().user);
  const fetchPost = useCallback(() => getPost(id), [id]);
  const { data: post, error, reload } = useApiData(fetchPost);

  return (
    <PageContainer className="max-w-3xl">
      <PageHeader
        title="Edit Post"
        description={
          needsReview ? "Changes to an approved ad are reviewed again before going public." : ""
        }
      />
      {error && <ErrorState message={error} onRetry={reload} />}
      {!error && !post && <PageSpinner />}
      {post && <EditPostForm post={post} />}
    </PageContainer>
  );
}

/** Start and end dates are shown but never sent, so the API leaves them unchanged. */
function ScheduleReadOnly({ post }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {[
        ["startDate", "Start Date"],
        ["endDate", "End Date"],
      ].map(([name, label]) => (
        <Field key={name} label={label} htmlFor={name} hint="This field is not editable.">
          <Input id={name} type="datetime-local" defaultValue={toLocalInput(post[name])} disabled />
        </Field>
      ))}
    </div>
  );
}

function EditPostForm({ post }) {
  const router = useRouter();
  const canModerate = isAdmin(useAuth().user);
  const [image, setImage] = useState(null);
  const preview = useObjectURL(image);
  const form = useZodForm(editPostSchema, toEditValues(post));

  const onSubmit = async ({ status, sponsored, ...values }) => {
    const moderation = canModerate ? { status, sponsored: sponsored ? "1" : "0" } : {};
    const body = toPostFormData({ ...values, ...moderation }, image);
    const ok = await runAction(() => updatePost(post._id, body), "Post updated");
    if (ok) router.push(canModerate ? ROUTES.dashboard : ROUTES.profile);
  };

  return (
    <Card>
      <CardContent>
        <Form form={form} onSubmit={onSubmit}>
          <PostImage
            src={preview || imageURL(post.image)}
            alt="preview"
            fit="object-contain"
            className="h-56 rounded-lg"
          />
          <ImageField label="Replace image (up to 4 MB)" onChange={setImage} />
          <PostFields />
          <ScheduleReadOnly post={post} />
          {canModerate && <ModerationFields />}
          <div className="flex gap-2">
            <SubmitButton>
              <Save /> Save Changes
            </SubmitButton>
            <Button type="button" variant="ghost" size="lg" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </Form>
      </CardContent>
    </Card>
  );
}
