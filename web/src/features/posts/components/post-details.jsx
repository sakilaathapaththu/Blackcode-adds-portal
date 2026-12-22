"use client";

import { MessageCircle, Phone, Timer, Wallet } from "lucide-react";
import OwnerAvatar from "@/features/posts/components/owner-avatar";
import PostImage from "@/features/posts/components/post-image";
import { hasPrice, imageURL } from "@/features/posts/utils";
import { formatDeliveryTime, formatLKR } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// 10-digit local numbers get Sri Lanka's country code.
function whatsAppLink(phone) {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  const withCode =
    !phone.startsWith("+") && digits.length === 10 ? `94${digits.replace(/^0/, "")}` : digits;
  return `https://wa.me/${withCode}`;
}

function ContactButton({ href, className, children, ...props }) {
  return href ? (
    <Button asChild size="lg" className={className}>
      <a href={href} {...props}>
        {children}
      </a>
    </Button>
  ) : (
    <Button size="lg" disabled className={className}>
      {children}
    </Button>
  );
}

export default function PostDetails({ post, onClose }) {
  const phone = String(post?.contact || post?.owner?.phone || "").trim();
  const tel = phone.replace(/[^\d+]/g, "");
  const image = imageURL(post?.image);

  return (
    <Dialog open={!!post} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] gap-0 overflow-y-auto p-0 sm:max-w-4xl md:grid-cols-[45%_1fr]">
        {post && (
          <>
            {image ? (
              <Dialog>
                <DialogTrigger className="cursor-zoom-in" aria-label="View full image">
                  <PostImage
                    src={image}
                    alt={post.title}
                    fit="object-contain"
                    className="h-64 md:h-full md:min-h-[400px]"
                  />
                </DialogTrigger>
                <DialogContent
                  aria-describedby={undefined}
                  className="max-w-[95vw] bg-black/90 p-2 text-white sm:max-w-[95vw]"
                >
                  <DialogTitle className="sr-only">{post.title}</DialogTitle>
                  <img
                    src={image}
                    alt={post.title}
                    className="max-h-[90vh] w-full object-contain"
                  />
                </DialogContent>
              </Dialog>
            ) : (
              <PostImage className="h-64 md:h-full" />
            )}

            <div className="flex flex-col gap-4 p-6">
              <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                {post.category}
              </Badge>
              <DialogTitle className="text-2xl font-bold">{post.title}</DialogTitle>
              <DialogDescription className="whitespace-pre-line text-foreground">
                {post.description}
              </DialogDescription>

              <div className="flex items-center gap-3 border-t pt-4">
                <OwnerAvatar name={post.owner?.name} />
                <div>
                  <p className="text-xs text-muted-foreground">Service Provider</p>
                  <p className="font-semibold">{post.owner?.name || "Anonymous"}</p>
                </div>
              </div>

              <dl className="flex flex-wrap gap-8 text-sm">
                <div>
                  <dt className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Timer className="size-4" /> Delivery Time
                  </dt>
                  <dd className="font-semibold">{formatDeliveryTime(post.deliveryTime)}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Wallet className="size-4" /> Price
                  </dt>
                  <dd className="font-bold">
                    {hasPrice(post.price) ? formatLKR(post.price) : "Negotiable"}
                  </dd>
                </div>
              </dl>

              {post.specializations?.length > 0 && (
                <div>
                  <h4 className="mb-2 text-sm font-bold">Specializations</h4>
                  <div className="flex flex-wrap gap-2">
                    {post.specializations.map((s, i) => (
                      <Badge key={i} variant="outline">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-auto grid gap-2 border-t pt-4">
                <h4 className="font-bold">Contact Information</h4>
                <p className="flex items-center gap-2 text-sm">
                  <Phone className="size-4" /> {phone || "Not Provided"}
                </p>
                <ContactButton href={tel && `tel:${tel}`}>
                  <Phone /> Call Now
                </ContactButton>
                <ContactButton
                  href={whatsAppLink(phone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#1ebe5d]"
                >
                  <MessageCircle /> Message on WhatsApp
                </ContactButton>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
