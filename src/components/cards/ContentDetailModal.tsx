"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, TrendingUp } from "lucide-react";
import type { ContentItem } from "@/types/content";

export function ContentDetailModal({
  item,
  onClose,
}: {
  item: ContentItem | null;
  onClose: () => void;
}) {
  // Each card lives inside a framer-motion element that gets its own CSS
  // transform (for the layout/hover animations), which turns it into the
  // containing block for any `position: fixed` descendant - without a
  // portal this modal would get clipped to that one card instead of
  // covering the viewport. `item` is only ever non-null after a user click,
  // which can't happen before hydration, so there's no SSR/client mismatch
  // from skipping the portal on the server.
  if (typeof document === "undefined") return null;

  const modal = (
    <AnimatePresence>
      {item && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-border-color bg-surface shadow-2xl"
          >
            <div className="relative h-48 w-full bg-surface-muted">
              <Image src={item.imageUrl} alt="" fill unoptimized className="object-cover" />
              <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow hover:scale-110 dark:bg-slate-900/80"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white">
                {item.category}
              </span>
            </div>

            <div className="flex max-h-[50vh] flex-col gap-3 overflow-y-auto p-5">
              <h2 className="text-lg font-semibold text-foreground">{item.title}</h2>
              <p className="text-sm leading-relaxed text-slate-500">{item.description}</p>
              <div className="flex items-center justify-between border-t border-border-color pt-3 text-xs text-slate-400">
                <span>{item.author}</span>
                <span className="flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> {item.trendingScore} trending
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return createPortal(modal, document.body);
}
