"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowDown, Check, Star } from "lucide-react";
import { IMAGERY, SITE, waLink } from "@/lib/site";
import { usePrefersReducedMotion } from "@/lib/hooks";
import CakeAssembly from "@/components/hero/CakeAssembly";
import SceneBoundary from "@/components/hero/SceneBoundary";
import WhatsAppIcon from "@/components/WhatsAppIcon";

/* The WebGL cake is loaded client-side only, after the hero has painted. */
const CakeScene3D = dynamic(() => import("@/components/hero/CakeScene3D"), {
  ssr: false,
  loading: () => null,
});

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
};

const rise: Variants = {
  hidden: { y: 44, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

/* The five hand-crafted stages of the signature cake */
const CRAFT_STEPS = [
  { at: 0.02, label: "Vanilla sponge, baked that morning", short: "Sponge" },
  { at: 0.18, label: "Fresh cream between every layer", short: "Cream" },
  { at: 0.44, label: "Frosted, then Belgian ganache on top", short: "Ganache" },
  { at: 0.63, label: "Piped by hand", short: "Piping" },
  { at: 0.81, label: "Berries, pistachio and a little gold", short: "Finish" },
];

const HERO_LINES = [
  { text: "Fresh cakes,", italic: false },
  { text: "made for the days", italic: false },
  { text: "you'll remember.", italic: true },
];

const CRAFT_CAKE = "Signature Chocoflakes Truffle";
const CRAFT_PRICE = "₹750 / 1 kg";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  const [step, setStep] = useState(-1);
  const [craftActive, setCraftActive] = useState(false);
  const [finished, setFinished] = useState(false);
  const [webgl, setWebgl] = useState(false);

  /* Detect WebGL support, then mount the 3D atelier after first paint. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let supported = false;
    try {
      const probe = document.createElement("canvas");
      supported = Boolean(
        probe.getContext("webgl2") || probe.getContext("webgl")
      );
    } catch {
      supported = false;
    }
    if (!supported) return;
    const timer = window.setTimeout(() => setWebgl(true), 350);
    return () => window.clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  /* Layer 1 · background drifts slowly downward */
  const bgY = useSpring(
    useTransform(scrollYProgress, [0, 1], ["0%", "18%"]),
    { stiffness: 55, damping: 18, mass: 0.6 }
  );
  /* Layer 2 · watermark typography drifts horizontally */
  const markX = useSpring(
    useTransform(scrollYProgress, [0, 1], ["4%", "-18%"]),
    { stiffness: 50, damping: 20, mass: 0.7 }
  );

  /* Act I · opening editorial frame */
  const introOpacity = useTransform(scrollYProgress, [0.04, 0.15], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.18], [0, -70]);
  const introScale = useTransform(scrollYProgress, [0, 0.18], [1, 0.95]);

  /* Act II · the crafting timeline */
  const craftOpacity = useTransform(scrollYProgress, [0.12, 0.19], [0, 1]);
  const craft = useTransform(scrollYProgress, [0.14, 0.9], [0, 1], {
    clamp: true,
  });
  const railProgress = useSpring(
    useTransform(scrollYProgress, [0.14, 0.9], [0, 1], { clamp: true }),
    { stiffness: 120, damping: 30 }
  );

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (reduced) return;
    setCraftActive(value > 0.13);
    setFinished(value >= 0.888);
    const normalised = Math.min(1, Math.max(0, (value - 0.14) / (0.9 - 0.14)));
    const nextStep = CRAFT_STEPS.reduce(
      (acc, item, index) => (normalised >= item.at ? index : acc),
      -1
    );
    setStep(nextStep);
  });

  const activeStep = step >= 0 ? CRAFT_STEPS[step] : CRAFT_STEPS[0];

  return (
    <section
      ref={ref}
      id="top"
      className={`relative bg-espresso text-cream ${
        reduced ? "" : "h-[250svh] sm:h-[280svh] lg:h-[300svh]"
      }`}
    >
      <div
        className={`overflow-hidden ${
          reduced ? "relative min-h-[100svh]" : "sticky top-0 h-[100svh]"
        }`}
      >
        {/* Layer 1 · moody patisserie backdrop */}
        <motion.div
          style={reduced ? undefined : { y: bgY }}
          className="absolute inset-0 will-change-transform"
        >
          <div className="absolute inset-0 scale-[1.15]">
            <Image
              src={IMAGERY.heroBackground}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-30"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/60 to-espresso" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_18%,rgba(198,156,109,0.18),transparent_55%)]" />
        </motion.div>

        {/* Layer 2 · drifting watermark typography */}
        <motion.div
          aria-hidden="true"
          style={reduced ? undefined : { x: markX }}
          className="pointer-events-none absolute top-[52%] left-0 z-[1] -translate-y-1/2 whitespace-nowrap will-change-transform lg:top-1/2"
        >
          <span className="font-display text-[24vw] leading-none text-cream/[0.035] italic lg:text-[18vw]">
            Kuthuparamba, Thalassery
          </span>
        </motion.div>

        {/* ACT I · opening frame */}
        <motion.div
          style={
            reduced
              ? undefined
              : { opacity: introOpacity, y: introY, scale: introScale }
          }
          className={reduced ? "relative z-10" : "absolute inset-0 z-10"}
          aria-hidden={craftActive}
          inert={craftActive}
        >
          {/* Mobile · full-bleed cake photograph behind the copy */}
          <div className="absolute inset-0 lg:hidden">
            <Image
              src={IMAGERY.heroCake}
              alt="Signature D Cakes chocolate layer cake garnished with edible gold"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/75 to-espresso" />
          </div>

          <div className="relative mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-center px-5 pt-24 pb-20 sm:px-8 sm:pb-24 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:pt-28 lg:pb-16">
            {/* Copy */}
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-[14px] text-cream/70"
              >
                Kinavakkal, Kuthuparamba
                <span className="mx-2 text-gold">/</span>
                Open daily till 9 pm
              </motion.p>

              <h1 className="mt-5 font-display text-[clamp(3.1rem,8.4vw,7rem)] leading-[0.95] sm:mt-6">
                {HERO_LINES.map((line, i) => (
                  <span key={line.text} className="reveal-mask block">
                    <motion.span
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        delay: 0.45 + i * 0.12,
                        duration: 1.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`block ${line.italic ? "italic text-gold" : ""}`}
                    >
                      {line.text}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
              >
                <motion.p
                  variants={rise}
                  className="mt-7 max-w-md text-[16px] leading-relaxed text-cream/70 sm:text-[17px]"
                >
                  Fresh cream cakes baked to order, and custom cakes made from
                  your photo. Same-day delivery in Kuthuparamba and
                  Thalassery.
                </motion.p>

                <motion.div
                  variants={rise}
                  className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
                >
                  <a
                    href="#menu"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-cream px-7 py-4 text-[15px] font-semibold text-espresso transition-colors duration-300 hover:bg-gold"
                  >
                    See the menu
                    <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  </a>
                  <a
                    href="#book"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border border-cream/25 px-7 py-4 text-[15px] font-semibold text-cream transition-colors duration-300 hover:border-cream hover:bg-cream/10"
                  >
                    Order a custom cake
                  </a>
                </motion.div>

                <motion.a
                  variants={rise}
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex items-center gap-3 text-[14px] text-cream/70 transition-colors hover:text-cream"
                >
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </span>
                  <span>
                    <strong className="font-semibold text-cream">{SITE.rating}</strong>{" "}
                    from {SITE.reviewCount} Google reviews
                  </span>
                </motion.a>
              </motion.div>
            </div>

            {/* Desktop photo */}
            <div className="hidden lg:col-span-5 lg:block">
              <motion.div
                initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 32px 32px)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 32px 32px)" }}
                transition={{ duration: 1.4, delay: 0.55, ease: [0.76, 0, 0.24, 1] }}
                className="relative mx-auto w-full max-w-[400px] overflow-hidden rounded-t-[999px] rounded-b-[2rem]"
              >
                <motion.div
                  initial={{ scale: 1.25 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="relative aspect-[4/5.2]"
                >
                  <Image
                    src={IMAGERY.heroCake}
                    alt="Chocolate layer cake with gold leaf from D Cakes"
                    fill
                    priority
                    sizes="34vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent" />
                <p className="absolute right-0 bottom-6 left-0 text-center text-[13px] text-cream/85">
                  Chocoflakes Truffle, ₹750 / kg
                </p>
              </motion.div>
            </div>
          </div>

          {/* Scroll invitation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="absolute inset-x-0 bottom-4 z-20 flex justify-center sm:bottom-6"
          >
            <span className="flex flex-col items-center gap-2 text-[13px] text-cream/55">
              Scroll to see how it&apos;s made
              <span className="relative h-9 w-px overflow-hidden bg-cream/15">
                <span className="absolute top-0 left-0 h-3 w-px animate-scroll-dot bg-gold" />
              </span>
            </span>
          </motion.div>
        </motion.div>

        {/* ACT II · the cake-crafting stage */}
        {!reduced && (
          <motion.div
            style={{ opacity: craftOpacity }}
            className={`absolute inset-0 z-20 flex flex-col px-5 pt-20 pb-5 sm:px-8 sm:pt-24 sm:pb-6 lg:pt-28 ${
              craftActive ? "pointer-events-auto" : "pointer-events-none"
            }`}
            aria-hidden={!craftActive}
          >
            {/* Stage heading */}
            <div className="relative shrink-0 text-center">
              <p className="text-[13px] text-cream/55">How it&apos;s made</p>
              <h2 className="mt-1 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1]">
                Layer by <span className="italic text-gold">layer</span>
              </h2>

              {/* Live step readout */}
              <div className="mt-2 flex h-6 items-center justify-center overflow-hidden sm:mt-3">
                <motion.span
                  key={activeStep.short}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[14px] text-cream/70"
                >
                  {activeStep.label}
                </motion.span>
              </div>
              <div className="mx-auto mt-2 h-px w-40 overflow-hidden bg-cream/12 sm:w-56">
                <motion.div
                  style={{ scaleX: railProgress }}
                  className="h-px origin-left bg-gold"
                />
              </div>
            </div>

            {/* The cake itself, live 3D, with the illustrated version as fallback */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              {webgl ? (
                <SceneBoundary
                  fallback={
                    <CakeAssembly
                      progress={craft}
                      className="h-full max-h-[54vh] w-full max-w-[500px]"
                    />
                  }
                >
                  <div className="absolute inset-0">
                    <CakeScene3D progress={craft} active={craftActive} />
                  </div>
                </SceneBoundary>
              ) : (
                <CakeAssembly
                  progress={craft}
                  className="h-full max-h-[54vh] w-full max-w-[500px]"
                />
              )}
            </div>

            {/* Cake identity + actions */}
            <div className="relative shrink-0">
              <p className="mb-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center">
                <span className="font-display text-lg text-cream/90 sm:text-xl">
                  {CRAFT_CAKE}
                </span>
                <span className="text-[14px] text-gold">{CRAFT_PRICE}</span>
              </p>

              {finished ? (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="mx-auto flex max-w-3xl flex-col items-center gap-3 sm:flex-row sm:justify-center"
                >
                  <a
                    href={waLink(
                      `Hello D Cakes! I'd like to order the *${CRAFT_CAKE}* (${CRAFT_PRICE}). Is it available today?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-cream px-7 py-3.5 text-[15px] font-semibold text-espresso transition-colors duration-300 hover:bg-whatsapp hover:text-white sm:w-auto"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Order this cake
                  </a>
                  <a
                    href="#menu"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-cream/25 px-7 py-3.5 text-[15px] font-semibold text-cream transition-colors duration-300 hover:bg-cream/10 sm:w-auto"
                  >
                    See the full menu
                    <ArrowDown className="h-4 w-4" />
                  </a>
                </motion.div>
              ) : (
                <ol className="mx-auto flex max-w-2xl items-start justify-between gap-1">
                  {CRAFT_STEPS.map((item, index) => {
                    const done = step >= index;
                    return (
                      <li
                        key={item.short}
                        className="flex flex-1 flex-col items-center gap-1.5 text-center"
                      >
                        <span
                          className={`grid h-6 w-6 place-items-center rounded-full border text-[11px] font-semibold transition-colors duration-300 sm:h-7 sm:w-7 ${
                            done
                              ? "border-gold bg-gold text-espresso"
                              : "border-cream/20 text-cream/35"
                          }`}
                        >
                          {step > index ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            index + 1
                          )}
                        </span>
                        <span
                          className={`hidden text-[13px] transition-colors duration-300 sm:block ${
                            done ? "text-cream/75" : "text-cream/30"
                          }`}
                        >
                          {item.short}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
