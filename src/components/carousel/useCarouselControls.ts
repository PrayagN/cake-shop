"use client";

import { useCallback, useEffect, useState } from "react";
import type { EmblaCarouselType } from "embla-carousel";

/** Shared state for Embla carousels: arrows, dots and a progress value. */
export function useCarouselControls(api: EmblaCarouselType | undefined) {
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);

  const sync = useCallback((embla: EmblaCarouselType) => {
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
    setSelected(embla.selectedScrollSnap());
    setSnaps(embla.scrollSnapList());
  }, []);

  const syncProgress = useCallback((embla: EmblaCarouselType) => {
    setProgress(Math.max(0, Math.min(1, embla.scrollProgress())));
  }, []);

  useEffect(() => {
    if (!api) return;
    sync(api);
    syncProgress(api);
    api.on("select", sync).on("reInit", sync);
    api.on("scroll", syncProgress).on("reInit", syncProgress);
    return () => {
      api.off("select", sync).off("reInit", sync);
      api.off("scroll", syncProgress).off("reInit", syncProgress);
    };
  }, [api, sync, syncProgress]);

  return {
    canPrev,
    canNext,
    selected,
    snaps,
    progress,
    prev: useCallback(() => api?.scrollPrev(), [api]),
    next: useCallback(() => api?.scrollNext(), [api]),
    goTo: useCallback((i: number) => api?.scrollTo(i), [api]),
  };
}
