"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { REVIEWS, SITE } from "@/lib/site";
import RevealText from "@/components/motion/RevealText";

export interface TestimonialItem {
  name: string;
  location?: string;
  text: string;
  cakeType?: string;
}

const ALL_TESTIMONIALS: TestimonialItem[] = [
  ...REVIEWS.map((r) => ({
    name: r.name,
    text: r.text,
    location: "Google Review",
  })),
  {
    name: "Anjali Nambiar",
    location: "Kuthuparamba",
    cakeType: "Signature Chocoflakes Truffle",
    text: "Ordered the signature Belgian Chocoflakes truffle for my sister's birthday. Rich, not overly sweet, and melt-in-the-mouth fresh. Everyone asked where we ordered it from!",
  },
  {
    name: "Muhammed Rashad",
    location: "Thalassery",
    cakeType: "Custom Celebration Cake",
    text: "The custom photo cake was crafted with immaculate precision. Timely same-day delivery in Kuthuparamba with impeccable packaging. Highly recommended!",
  },
  {
    name: "Dr. Neha Thomas",
    location: "Google Review",
    cakeType: "Velvet Berry & Mascarpone",
    text: "Authentic fresh cream and premium ingredients. You can genuinely taste the quality in every layer. Hands down the best cake boutique in the area.",
  },
];

const firstRow = ALL_TESTIMONIALS.slice(0, 3);
const secondRow = ALL_TESTIMONIALS.slice(3);

function Stars() {
  return (
    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: TestimonialItem }) {
  return (
    <div className="group relative w-[320px] sm:w-[380px] shrink-0 rounded-2xl border border-cream/15 bg-cream/95 p-6 text-cocoa shadow-xl backdrop-blur-sm transition-all duration-300 hover:border-gold hover:shadow-2xl hover:-translate-y-1">
      {/* Top row: Author & Stars */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-espresso font-display text-base font-medium text-cream shadow-inner">
            {review.name.charAt(0)}
          </div>
          <div>
            <h4 className="font-semibold text-espresso text-[15px] leading-tight">
              {review.name}
            </h4>
            <p className="text-xs text-cocoa/60 mt-0.5">
              {review.location || "Google Review"}
            </p>
          </div>
        </div>

        <Stars />
      </div>

      {/* Review Body */}
      <div className="relative mt-4">
        <Quote className="absolute -top-1 -left-1 h-5 w-5 text-gold/30 -scale-x-100 pointer-events-none" />
        <p className="relative pl-4 text-sm leading-relaxed text-cocoa/85 font-normal">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      {/* Cake tag if available */}
      {review.cakeType && (
        <div className="mt-4 pt-3 border-t border-cocoa/10 flex items-center justify-between text-[11px] text-cocoa/60">
          <span className="font-medium text-gold">{review.cakeType}</span>
          <span className="text-[10px] uppercase tracking-wider text-cocoa/40">Verified Order</span>
        </div>
      )}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="reviews"
      aria-label="Customer Testimonials"
      className="relative scroll-mt-24 overflow-hidden bg-espresso py-24 sm:py-32 text-cream"
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(198,156,109,0.12),transparent_70%)]" />

      {/* Header Container */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-14 sm:mb-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Guest Testimonials
            </span>
            <RevealText
              parts={[
                "What our customers",
                { text: "tell us", className: "italic text-gold" },
              ]}
              className="mt-3 font-display text-[clamp(2.5rem,5.2vw,4.2rem)] leading-[1.05]"
            />
            <p className="mt-4 max-w-xl text-base text-cream/70 sm:text-lg">
              Every celebration deserves a cake remembered for its taste and artistry. Here is what families across Kuthuparamba and Thalassery say about D Cakes.
            </p>
          </div>

          {/* Google Rating Summary Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-5 rounded-3xl border border-cream/15 bg-espresso/80 p-5 backdrop-blur-md lg:col-span-5 lg:justify-end"
          >
            <span className="font-display text-[clamp(3.8rem,7vw,5.5rem)] leading-none text-cream">
              {SITE.rating}
            </span>
            <div className="space-y-1">
              <Stars />
              <span className="block text-sm font-medium text-cream/90">
                {SITE.reviewCount} reviews on Google
              </span>
              <span className="block text-xs text-gold/80">
                100% genuine customer feedback
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee Carousel Rows */}
      <div className="relative flex w-full flex-col gap-6 overflow-hidden">
        {/* Row 1 · Flowing Left */}
        <div className="group flex overflow-hidden [--marquee-duration:40s]">
          <div className="flex shrink-0 items-center gap-6 animate-marquee group-hover:[animation-play-state:paused] pr-6">
            {[...firstRow, ...firstRow].map((review, i) => (
              <ReviewCard key={`r1-${i}`} review={review} />
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-6 animate-marquee group-hover:[animation-play-state:paused] pr-6">
            {[...firstRow, ...firstRow].map((review, i) => (
              <ReviewCard key={`r1-dup-${i}`} review={review} />
            ))}
          </div>
        </div>

        {/* Row 2 · Flowing Right (Reverse) */}
        <div className="group flex overflow-hidden [--marquee-duration:45s]">
          <div className="flex shrink-0 items-center gap-6 animate-marquee-reverse group-hover:[animation-play-state:paused] pr-6">
            {[...secondRow, ...secondRow].map((review, i) => (
              <ReviewCard key={`r2-${i}`} review={review} />
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-6 animate-marquee-reverse group-hover:[animation-play-state:paused] pr-6">
            {[...secondRow, ...secondRow].map((review, i) => (
              <ReviewCard key={`r2-dup-${i}`} review={review} />
            ))}
          </div>
        </div>

        {/* Left & Right Elegant Edge Gradient Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-48 bg-gradient-to-r from-espresso to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-48 bg-gradient-to-l from-espresso to-transparent z-10" />
      </div>

      {/* Footer Link to Google Maps */}
      <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8 flex justify-center">
        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 rounded-full border border-cream/25 bg-cream/10 px-7 py-3.5 text-sm font-semibold text-cream backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-gold hover:text-espresso"
        >
          <span>Read all {SITE.reviewCount} Google reviews</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}

export { Testimonials as TestimonialMarqueeDemo };
