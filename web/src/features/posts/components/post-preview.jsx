"use client";

import { Clock, Phone, Tag, Wallet } from "lucide-react";
import { useWatch } from "react-hook-form";
import PostImage from "@/features/posts/components/post-image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { parseList } from "@/lib/format";

function priceLabel({ isNegotiable, price }) {
  if (isNegotiable) return "Price can be Negotiated";
  return price ? `LKR ${Number(price).toLocaleString()}` : "Price not set";
}

function PreviewRow({ icon: Icon, children }) {
  return (
    <p className="flex items-center gap-2 text-sm">
      <Icon className="size-4" /> {children}
    </p>
  );
}

/** Updates as the user types. Reads the values from the surrounding form. */
export default function PostPreview({ control, imageSrc }) {
  const values = useWatch({ control });

  return (
    <Card className="md:sticky md:top-20">
      <CardHeader>
        <CardTitle>Live Preview</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <PostImage src={imageSrc} alt="Preview" className="h-64 rounded-lg" />
        <h3 className="text-xl font-bold">{values.title || "Your Post Title"}</h3>
        <PreviewRow icon={Tag}>{values.category || "Category not specified"}</PreviewRow>
        <PreviewRow icon={Wallet}>{priceLabel(values)}</PreviewRow>
        <PreviewRow icon={Clock}>{values.deliveryTime || "Delivery time not specified"}</PreviewRow>
        <PreviewRow icon={Phone}>{values.contact || "Contact not provided"}</PreviewRow>
        <p className="border-t pt-3 text-sm whitespace-pre-wrap">
          {values.description || "Description will appear here..."}
        </p>
        <div className="flex flex-wrap gap-2">
          {parseList(values.specializations).map((item, index) => (
            <Badge key={index} variant="secondary">
              {item}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
