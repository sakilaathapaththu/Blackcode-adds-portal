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

// Sellers often paste "**bold**" from chat apps. Show it as bold, as plain React text (no HTML).
function withBold(text = "") {
  return text
    .split(/\*\*([^*\n]+)\*\*/)
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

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
      {/* phone: one scrolling column. wider: picture and buttons stay put, only the text scrolls */}
      <DialogContent className="flex max-h-[92vh] flex-col gap-0 overflow-y-auto p-0 sm:max-w-5xl md:grid md:h-[85vh] md:grid-cols-2 md:grid-rows-[minmax(0,1fr)] md:overflow-hidden [&>[data-slot=dialog-close]]:z-10 [&>[data-slot=dialog-close]]:bg-white [&>[data-slot=dialog-close]]:shadow">
        {post && (
          <>
            {image ? (
              <Dialog>
                <DialogTrigger
                  className="block shrink-0 cursor-zoom-in md:h-full md:min-h-0"
                  aria-label="View full image"
                >
                  <PostImage
                    src={image}
                    alt={post.title}
                    fit="object-contain"
                    className="h-72 bg-brand-navy md:h-full"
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
              <PostImage className="h-48 shrink-0 md:h-full" />
            )}

            <div className="flex flex-col md:min-h-0">
              <div className="space-y-4 p-6 md:flex-1 md:overflow-y-auto">
                <Badge variant="secondary">{post.category}</Badge>
                <DialogTitle className="pr-6 text-xl leading-snug font-bold">
                  {post.title}
                </DialogTitle>

                <div className="flex items-center gap-3">
                  <OwnerAvatar name={post.owner?.name} />
                  <div>
                    <p className="font-semibold">{post.owner?.name || "Anonymous"}</p>
                    <p className="text-xs text-muted-foreground">Service provider</p>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-muted p-3">
                    <dt className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Wallet className="size-4" /> Price
                    </dt>
                    <dd className="mt-1 font-bold">
                      {hasPrice(post.price) ? formatLKR(post.price) : "Negotiable"}
                    </dd>
                  </div>
                  <div className="rounded-lg bg-muted p-3">
                    <dt className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Timer className="size-4" /> Delivery time
                    </dt>
                    <dd className="mt-1 font-semibold">{formatDeliveryTime(post.deliveryTime)}</dd>
                  </div>
                </dl>

                <DialogDescription className="leading-relaxed break-words whitespace-pre-line text-foreground">
                  {withBold(post.description)}
                </DialogDescription>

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
              </div>

              <div className="sticky bottom-0 border-t bg-popover p-4">
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <Phone className="size-4" /> {phone || "Contact not provided"}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <ContactButton href={tel && `tel:${tel}`} className="h-11">
                    <Phone /> Call now
                  </ContactButton>
                  <ContactButton
                    href={whatsAppLink(phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 bg-[#25D366] hover:bg-[#1ebe5d]"
                  >
                    <MessageCircle /> WhatsApp
                  </ContactButton>
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
