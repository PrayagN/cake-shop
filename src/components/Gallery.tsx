"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { GALLERY } from "@/lib/site";
import { usePrefersReducedMotion } from "@/lib/hooks";
import InstagramIcon from "@/components/InstagramIcon";
import { SITE } from "@/lib/site";

export default function Gallery() {
  const reduced = usePrefersReducedMotion();
  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    reduced
      ? []
      : [
        AutoScroll({
          speed: 0.9,
          startDelay: 600,
          stopOnInteraction: false,
          stopOnMouseEnter: true,
        }),
      ]
  );

  return (
    <section aria-label="Cakes from our counter" className="relative bg-espresso pt-28 pb-10 text-cream sm:pt-36">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1]"
        >
          From the counter
          <span className="block text-cream/40 italic">this month</span>
        </motion.h2>
        <a
          href={SITE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[15px] text-cream/70 transition-colors hover:text-cream"
        >
          <InstagramIcon className="h-4 w-4" />
          More on Instagram
        </a>
      </div>

      <div className="embla-viewport mt-12" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {[...GALLERY, ...GALLERY].map((photo, i) => (
            <div key={i} className={`min-w-0 shrink-0 grow-0 pl-4 sm:pl-5 ${photo.w}`}>
              <motion.div
                initial={{ clipPath: "inset(0% 0% 100% 0% round 20px)" }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0% round 20px)" }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: (i % GALLERY.length) * 0.06, ease: [0.76, 0, 0.24, 1] }}
                className={`group relative overflow-hidden rounded-[20px] ${i % 2 ? "aspect-[3/4] sm:mt-14" : "aspect-[4/5]"}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 60vw, 380px"
                  draggable={false}
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
