"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { IMAGERY, SITE } from "@/lib/site";
import { usePrefersReducedMotion } from "@/lib/hooks";
import RevealText from "@/components/motion/RevealText";

const POINTS = [
  {
    title: "Real fresh cream",
    text: "Not the non-dairy kind. Good chocolate, real butter, seasonal fruit.",
  },
  {
    title: "Made from your photo",
    text: "Show us a design you like and we'll match it as closely as we can.",
  },
  {
    title: "Same-day delivery",
    text: "Across Kuthuparamba and Thalassery. Or come in, sit down, have a slice.",
  },
  {
    title: SITE.priceRange,
    text: "Most 1 kg cakes are under ₹1,000. Custom work goes up to ₹1,600.",
  },
];

function Photo({
  src,
  alt,
  caption,
  y,
  className,
}: {
  src: string;
  alt: string;
  caption: string;
  y?: MotionValue<number>;
  className: string;
}) {
  return (
    <motion.figure style={y ? { y } : undefined} className={`will-change-transform ${className}`}>
      <motion.div
        initial={{ clipPath: "inset(18% 18% 18% 18% round 28px)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
        className="group relative overflow-hidden rounded-[28px]"
      >
        <motion.div
          initial={{ scale: 1.3 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/5] w-full"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 70vw, 30vw"
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
          />
        </motion.div>
      </motion.div>
      <figcaption className="mt-3 text-[13px] text-cocoa/55">{caption}</figcaption>
    </motion.figure>
  );
}

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useSpring(useTransform(scrollYProgress, [0, 1], [60, -60]), { stiffness: 60, damping: 20 });
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [160, -40]), { stiffness: 55, damping: 20 });
  const y3 = useSpring(useTransform(scrollYProgress, [0, 1], [40, -120]), { stiffness: 60, damping: 20 });
  const ys = [y1, y2, y3];

  return (
    <section ref={ref} id="story" className="relative overflow-clip bg-ivory pt-32 pb-28 sm:pt-40 sm:pb-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[14px] text-terra">About us</p>
          <RevealText
            parts={["A small cake shop", { text: "in Kinavakkal.", className: "italic text-terra" }]}
            className="mt-4 font-display text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[1] text-cocoa"
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mt-7 max-w-lg text-[17px] leading-relaxed text-cocoa/70">
              You&apos;ll find us in the Assainar Haji Shopping Complex on the
              Kinavakkal-Vengad road. Every cake is made to order, so what you
              take home was put together that day.
            </p>
            <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-cocoa/70">
              Families around Kuthuparamba and Thalassery have been ordering
              their birthday and wedding cakes from us for years. That&apos;s
              how we got to {SITE.rating} stars on Google.
            </p>
          </motion.div>

          <dl className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {POINTS.map((point, i) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-espresso/15 pt-5"
              >
                <dt className="font-display text-[1.6rem] leading-tight text-cocoa">{point.title}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-cocoa/65">{point.text}</dd>
              </motion.div>
            ))}
          </dl>
        </div>

        <div className="relative flex flex-col">
          {IMAGERY.story.map((card, i) => (
            <Photo
              key={card.caption}
              src={card.src}
              alt={card.alt}
              caption={card.caption}
              y={reduced ? undefined : ys[i]}
              className={
                i === 0
                  ? "w-[76%] self-start"
                  : i === 1
                    ? "z-10 -mt-16 w-[66%] self-end"
                    : "-mt-10 w-[60%] self-start lg:ml-12"
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
