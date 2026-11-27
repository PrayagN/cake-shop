"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

export default function CarouselArrows({
  onPrev,
  onNext,
  canPrev = true,
  canNext = true,
  tone = "light",
}: {
  onPrev: () => void;
  onNext: () => void;
  canPrev?: boolean;
  canNext?: boolean;
  tone?: "light" | "dark";
}) {
  const base =
    tone === "light"
      ? "border-espresso/15 text-cocoa hover:bg-espresso hover:text-cream hover:border-espresso"
      : "border-cream/20 text-cream hover:bg-cream hover:text-espresso hover:border-cream";
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label="Previous"
        className={`grid h-12 w-12 place-items-center rounded-full border transition-all duration-300 active:scale-95 disabled:pointer-events-none disabled:opacity-30 ${base}`}
      >
        <ArrowLeft className="h-4.5 w-4.5" />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        aria-label="Next"
        className={`grid h-12 w-12 place-items-center rounded-full border transition-all duration-300 active:scale-95 disabled:pointer-events-none disabled:opacity-30 ${base}`}
      >
        <ArrowRight className="h-4.5 w-4.5" />
      </button>
    </div>
  );
}
