"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import type { EmblaCarouselType, EmblaEventType } from "embla-carousel";
import { ArrowUpRight, Star } from "lucide-react";
import { REVIEWS, SITE } from "@/lib/site";
import { usePrefersReducedMotion } from "@/lib/hooks";
import RevealText from "@/components/motion/RevealText";
import CarouselArrows from "@/components/carousel/CarouselArrows";
import { useCarouselControls } from "@/components/carousel/useCarouselControls";

const TWEEN = 0.6;
const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

/* Reviews are shown twice so the looping carousel always has enough slides. */
const SLIDES = [...REVIEWS, ...REVIEWS];

function Stars() {
  return (
    <span className="flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-gold text-gold" />
      ))}
    </span>
  );
}

export default function Reviews() {
  const reduced = usePrefersReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center", skipSnaps: false },
    reduced ? [] : [Autoplay({ delay: 6000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );
  const controls = useCarouselControls(emblaApi);
  const factor = useRef(0);
  const nodes = useRef<HTMLElement[]>([]);

  const setup = useCallback((api: EmblaCarouselType) => {
    nodes.current = api.slideNodes().map((n) => n.querySelector(".tween-node") as HTMLElement);
    factor.current = TWEEN * api.scrollSnapList().length;
  }, []);

  const tween = useCallback((api: EmblaCarouselType, event?: EmblaEventType) => {
    const engine = api.internalEngine();
    const progress = api.scrollProgress();
    const inView = api.slidesInView();
    const isScroll = event === "scroll";

    api.scrollSnapList().forEach((snap, snapIndex) => {
      let diff = snap - progress;
      engine.slideRegistry[snapIndex].forEach((slideIndex) => {
        if (isScroll && !inView.includes(slideIndex)) return;
        if (engine.options.loop) {
          engine.slideLooper.loopPoints.forEach((loopItem) => {
            const target = loopItem.target();
            if (slideIndex === loopItem.index && target !== 0) {
              const sign = Math.sign(target);
              if (sign === -1) diff = snap - (1 + progress);
              if (sign === 1) diff = snap + (1 - progress);
            }
          });
        }
        const t = clamp(1 - Math.abs(diff * factor.current), 0, 1);
        const node = nodes.current[slideIndex];
        if (!node) return;
        node.style.transform = `scale(${0.86 + t * 0.14})`;
        node.style.opacity = String(0.35 + t * 0.65);
      });
    });
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    setup(emblaApi);
    tween(emblaApi);
    emblaApi.on("reInit", setup).on("reInit", tween).on("scroll", tween).on("slideFocus", tween);
    return () => {
      emblaApi.off("reInit", setup).off("reInit", tween).off("scroll", tween).off("slideFocus", tween);
    };
  }, [emblaApi, setup, tween]);

  const dots = REVIEWS.length;
  const activeDot = controls.selected % dots;

  return (
    <section id="reviews" className="relative scroll-mt-24 overflow-clip bg-espresso pt-24 pb-32 text-cream sm:pt-32 sm:pb-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[14px] text-gold">Reviews</p>
            <RevealText
              parts={["What our customers", { text: "tell us", className: "italic text-gold" }]}
              className="mt-4 font-display text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[1]"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-end gap-5 lg:col-span-5 lg:justify-end"
          >
            <span className="font-display text-[clamp(4.5rem,9vw,7rem)] leading-[0.8]">{SITE.rating}</span>
            <span className="pb-1">
              <Stars />
              <span className="mt-2 block text-[14px] text-cream/60">
                {SITE.reviewCount} reviews on Google
              </span>
            </span>
          </motion.div>
        </div>
      </div>

      <div className="embla-viewport mt-16" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {SLIDES.map((review, i) => (
            <div key={i} className="min-w-0 shrink-0 grow-0 basis-[88%] px-2.5 sm:basis-[64%] lg:basis-[46%]">
              <figure className="tween-node flex h-full flex-col rounded-[28px] bg-cream p-8 text-cocoa will-change-transform sm:p-11">
                <Stars />
                <blockquote className="mt-6 flex-1 font-display text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.3]">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3 text-[15px]">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-espresso font-display text-lg text-cream">
                    {review.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold">{review.name}</span>
                    <span className="text-[13px] text-cocoa/55">Google review</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 sm:px-8">
        <div className="flex items-center gap-2">
          {Array.from({ length: dots }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => controls.goTo(i)}
              aria-label={`Go to review ${i + 1}`}
              className="group grid h-6 place-items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${
                  activeDot === i ? "w-10 bg-gold" : "w-1.5 bg-cream/30 group-hover:bg-cream/60"
                }`}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-5">
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-[15px] text-cream/70 transition-colors hover:text-cream sm:inline-flex"
          >
            Read all reviews
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <CarouselArrows tone="dark" onPrev={controls.prev} onNext={controls.next} />
        </div>
      </div>
    </section>
  );
}
