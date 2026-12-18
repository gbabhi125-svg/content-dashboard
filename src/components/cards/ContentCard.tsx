"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { useDrag, useDrop } from "react-dnd";
import { Heart, TrendingUp } from "lucide-react";
import clsx from "clsx";
import type { ContentItem } from "@/types/content";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleFavorite } from "@/store/slices/favoritesSlice";
import { reorder } from "@/store/slices/feedOrderSlice";
import { ContentDetailModal } from "./ContentDetailModal";

const DRAG_TYPE = "CONTENT_CARD";

interface ContentCardProps {
  item: ContentItem;
  section: string;
  index: number;
  orderedIds: string[];
  draggable?: boolean;
}

interface DragItem {
  id: string;
  index: number;
}

export function ContentCard({ item, section, index, orderedIds, draggable = true }: ContentCardProps) {
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector((state) => Boolean(state.favorites.items[item.id]));
  const [detailOpen, setDetailOpen] = useState(false);
  // Mock items have no real page to send the user to - open an in-app detail
  // view instead of a link that goes nowhere. Real API items (once API keys
  // are configured) get an actual external link.
  const hasRealUrl = item.url !== "#";

  const [{ isDragging }, drag] = useDrag<DragItem, void, { isDragging: boolean }>({
    type: DRAG_TYPE,
    item: { id: item.id, index },
    canDrag: draggable,
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });

  const [{ isOver }, drop] = useDrop<DragItem, void, { isOver: boolean }>({
    accept: DRAG_TYPE,
    collect: (monitor) => ({ isOver: monitor.isOver() }),
    hover: (dragged) => {
      if (!draggable || dragged.id === item.id) return;
      const fromIndex = orderedIds.indexOf(dragged.id);
      const toIndex = orderedIds.indexOf(item.id);
      if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) return;

      const next = [...orderedIds];
      next.splice(fromIndex, 1);
      next.splice(toIndex, 0, dragged.id);
      dispatch(reorder({ section, fromId: dragged.id, toId: item.id, fullOrder: next }));
      dragged.index = toIndex;
    },
  });

  // Combine the drag + drop connectors into a single callback ref so the DOM
  // node is only read in the commit phase, never during render.
  const setDragDropRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (draggable) drag(drop(node));
    },
    [draggable, drag, drop]
  );

  return (
    <motion.div
      ref={setDragDropRef}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: isDragging ? 0.4 : 1, y: 0 }}
      transition={{ duration: 0.25 }}
      whileHover={{ y: -4 }}
      data-testid="content-card"
      className={clsx(
        "group flex flex-col overflow-hidden rounded-xl border bg-surface shadow-sm transition-shadow hover:shadow-md",
        isOver ? "border-indigo-400" : "border-border-color",
        draggable && "cursor-grab active:cursor-grabbing"
      )}
    >
      <div className="relative h-40 w-full overflow-hidden bg-surface-muted">
        {/* External/mock thumbnails: unoptimized to avoid remote-host config churn in a take-home */}
        <Image
          src={item.imageUrl}
          alt=""
          fill
          unoptimized
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white">
          {item.category}
        </span>
        <button
          type="button"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
          onClick={() => dispatch(toggleFavorite(item))}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow transition hover:scale-110 dark:bg-slate-900/80"
        >
          <Heart className={clsx("h-4 w-4", isFavorite && "fill-rose-500 text-rose-500")} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 font-semibold leading-snug text-foreground">{item.title}</h3>
        <p className="line-clamp-2 flex-1 text-sm text-slate-500">{item.description}</p>

        <div className="mt-1 flex items-center justify-between text-xs text-slate-400">
          <span>{item.author}</span>
          <span className="flex items-center gap-1">
            <TrendingUp className="h-3 w-3" /> {item.trendingScore}
          </span>
        </div>

        {hasRealUrl ? (
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-indigo-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-600"
          >
            {item.ctaLabel}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setDetailOpen(true)}
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-indigo-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-600"
          >
            {item.ctaLabel}
          </button>
        )}
      </div>

      <ContentDetailModal item={detailOpen ? item : null} onClose={() => setDetailOpen(false)} />
    </motion.div>
  );
}
