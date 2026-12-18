"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import "@/i18n/config";
import { Radio } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { receiveLiveItem, revealPending } from "@/store/slices/liveSlice";
import type { ContentCategory, ContentItem } from "@/types/content";

export function LiveBanner({ categories }: { categories: ContentCategory[] }) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const pendingCount = useAppSelector((state) => state.live.pending.length);
  const categoryKey = categories.join(",");

  useEffect(() => {
    const params = new URLSearchParams();
    if (categoryKey) params.set("categories", categoryKey);
    const source = new EventSource(`/api/live?${params.toString()}`);

    source.addEventListener("item", (event: MessageEvent<string>) => {
      try {
        const item = JSON.parse(event.data) as ContentItem;
        dispatch(receiveLiveItem(item));
      } catch {
        // ignore malformed event
      }
    });

    return () => source.close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryKey]);

  return (
    <AnimatePresence>
      {pendingCount > 0 && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: -8, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -8, height: 0 }}
          onClick={() => dispatch(revealPending())}
          data-testid="live-banner"
          className="glass-panel glass-panel-pink neon-text flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[color:var(--neon-pink)] transition hover:bg-[color:var(--neon-pink)]/10"
        >
          <Radio className="h-4 w-4 animate-pulse" />
          {t(pendingCount === 1 ? "live_new_posts_one" : "live_new_posts_other", {
            count: pendingCount,
          })}
          <span className="underline">{t("live_show")}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
