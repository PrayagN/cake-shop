"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType, EmblaEventType } from "embla-carousel";
import { CAKE_CATEGORIES, CAKES, waLink, type Cake } from "@/lib/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import RevealText from "@/components/motion/RevealText";
import CarouselArrows from "@/components/carousel/CarouselArrows";
import { useCarouselControls } from "@/components/carousel/useCarouselControls";

const PARALLAX = 0.18;

function CakeSlide({ cake }: { cake: Cake }) {
  const message = `Hi D Cakes, I'd like to order the ${cake.name} (${cake.price}${cake.unit ? " " + cake.unit : ""}). Is it available?`;
  return (
    <article className="group flex h-full flex-col">
      <div className="relative overflow-hidden rounded-[24px] bg-linen">
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <div className="embla-parallax-layer absolute inset-y-0 -left-[14%] w-[128%] will-change-transform">
            <Image
              src={cake.image}
              alt={cake.alt}
              fill
              sizes="(max-width: 640px) 85vw, (max-width: 1024px) 48vw, 34vw"
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
              draggable={false}
            />
          </div>
        </div>
        {cake.badge && (
          <span className="absolute top-4 left-4 rounded-full bg-cream px-3.5 py-1.5 text-[13px] font-medium text-espresso">
            {cake.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[1.75rem] leading-[1.1] text-cocoa">{cake.name}</h3>
          <p className="shrink-0 text-right">
            <span className="text-[17px] font-semibold text-cocoa">{cake.price}</span>
            {cake.unit && <span className="block text-[12px] text-cocoa/50">{cake.unit.replace("/ ", "per ")}</span>}
          </p>
        </div>
        <p className="mt-2.5 text-[15px] leading-relaxed text-cocoa/65">{cake.description}</p>
        <p className="mt-3 text-[13px] text-cocoa/45">{cake.tags.join(" · ")}</p>
        <a
          href={waLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-[15px] font-semibold text-cocoa"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-espresso text-cream transition-colors duration-300 group-hover:bg-whatsapp">
            <WhatsAppIcon className="h-4 w-4" />
          </span>
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
            Order on WhatsApp
          </span>
        </a>
      </div>
    </article>
  );
}

export default function Menu() {
  const [active, setActive] = useState<(typeof CAKE_CATEGORIES)[number]>("All");
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
    skipSnaps: true,
  });
  const controls = useCarouselControls(emblaApi);
  const layers = useRef<HTMLElement[]>([]);

  const cakes = useMemo(
    () => (active === "All" ? CAKES : CAKES.filter((c) => c.category === active)),
    [active]
  );

  const collect = useCallback((api: EmblaCarouselType) => {
    layers.current = api
      .slideNodes()
      .map((node) => node.querySelector(".embla-parallax-layer") as HTMLElement);
  }, []);

  const tween = useCallback((api: EmblaCarouselType, event?: EmblaEventType) => {
    const progress = api.scrollProgress();
    const inView = api.slidesInView();
    const engine = api.internalEngine();
    api.scrollSnapList().forEach((snap, snapIndex) => {
      const diff = snap - progress;
      engine.slideRegistry[snapIndex].forEach((slideIndex) => {
        if (event === "scroll" && !inView.includes(slideIndex)) return;
        const layer = layers.current[slideIndex];
        if (!layer) return;
        const shift = diff * -1 * PARALLAX * 100;
        layer.style.transform = `translate3d(${shift}%, 0, 0)`;
      });
    });
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    collect(emblaApi);
    tween(emblaApi);
    emblaApi
      .on("reInit", collect)
      .on("reInit", tween)
      .on("scroll", tween)
      .on("slideFocus", tween);
    return () => {
      emblaApi
        .off("reInit", collect)
        .off("reInit", tween)
        .off("scroll", tween)
        .off("slideFocus", tween);
    };
  }, [emblaApi, collect, tween]);

  useEffect(() => {
    emblaApi?.scrollTo(0, true);
  }, [active, emblaApi]);

  return (
    <section id="menu" className="relative scroll-mt-24 overflow-clip bg-ivory pt-12 pb-32 sm:pb-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[14px] text-terra">Menu</p>
            <RevealText
              parts={["What people", { text: "keep ordering", className: "italic text-terra" }]}
              className="mt-4 font-display text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[1] text-cocoa"
            />
          </div>
          <p className="max-w-sm text-[16px] leading-relaxed text-cocoa/60">
            Eight cakes from our counter. Drag to browse, or tap a cake to
            order it on WhatsApp.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <div className="-mx-1 flex max-w-full gap-1 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Filter cakes">
            {CAKE_CATEGORIES.map((category) => {
              const isActive = active === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(category)}
                  className={`relative shrink-0 rounded-full px-4.5 py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors duration-300 ${
                    isActive ? "text-cream" : "text-cocoa/60 hover:text-cocoa"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-espresso"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
          <div className="hidden items-center gap-5 md:flex">
            <span className="text-[14px] text-cocoa/50 tabular-nums">
              {String(controls.selected + 1).padStart(2, "0")} / {String(controls.snaps.length || cakes.length).padStart(2, "0")}
            </span>
            <CarouselArrows
              onPrev={controls.prev}
              onNext={controls.next}
              canPrev={controls.canPrev}
              canNext={controls.canNext}
            />
          </div>
        </div>
      </div>

      <div className="mt-10 pl-5 sm:pl-8 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <div className="embla-viewport" ref={emblaRef}>
          <div className="flex touch-pan-y gap-5 pr-5 sm:gap-7 sm:pr-8">
            <AnimatePresence initial={false}>
              {cakes.map((cake, i) => (
                <motion.div
                  key={cake.id}
                  initial={{ opacity: 0, y: 40, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="min-w-0 shrink-0 grow-0 basis-[82%] sm:basis-[46%] lg:basis-[31%]"
                >
                  <CakeSlide cake={cake} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl items-center gap-6 px-5 sm:px-8">
        <div className="relative h-px flex-1 bg-espresso/12">
          <div
            className="absolute inset-y-0 left-0 bg-espresso transition-[width] duration-150"
            style={{ width: `${Math.max(8, controls.progress * 100)}%` }}
          />
        </div>
        <div className="md:hidden">
          <CarouselArrows
            onPrev={controls.prev}
            onNext={controls.next}
            canPrev={controls.canPrev}
            canNext={controls.canNext}
          />
        </div>
      </div>
    </section>
  );
}
