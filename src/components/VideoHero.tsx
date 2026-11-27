"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import {
  ArrowDown,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import { usePrefersReducedMotion } from "@/lib/hooks";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const VIDEO_SRC = "/Chef_pouring_chocolate_on_cake_6ddfea17.mp4";
const POSTER_SRC = "/hero-video-poster.jpg";

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.25,
    },
  },
};

const rise: Variants = {
  hidden: { y: 28, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

const HERO_LINES = [
  { text: "Fresh cakes,", italic: false },
  { text: "made for the days", italic: false },
  { text: "you'll remember.", italic: true },
];

export default function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    if (reduced) {
      video.pause();
    } else {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Handled via pause event
        });
      }
    }

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, [reduced]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
    } else {
      video.play().catch(() => { });
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const restartVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => { });
  };

  return (
    <section
      id="top"
      aria-label="Welcome to D Cakes"
      className="relative min-h-[100svh] w-full overflow-hidden bg-espresso text-cream selection:bg-gold selection:text-espresso"
    >
      {/* Full-Screen Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          autoPlay={!reduced}
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-center scale-[1.02] transition-transform duration-1000 ease-out"
        />

        {/* Cinematic Scrims & Lighting Overlays for Text Legibility while keeping video vibrant */}
        {/* Top bar vignette for navbar clarity */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-espresso/90 via-espresso/50 to-transparent" />

        {/* Left-to-right gradient to ensure text readability on the left while keeping the chocolate pour clearly visible on the right */}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-transparent sm:bg-gradient-to-r sm:from-espresso/95 sm:via-espresso/70 sm:to-espresso/25" />

        {/* Bottom fade into the rest of the page */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-espresso via-espresso/80 to-transparent" />

        {/* Warm golden ambient glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_35%,rgba(198,156,109,0.18),transparent_60%)]" />

        {/* Grain overlay */}
        <div className="grain-overlay opacity-25" aria-hidden="true" />
      </div>

      {/* Main Content Area: Floating over the Full-Screen Video */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-between px-5 pt-28 pb-8 sm:px-8 sm:pt-32 lg:pt-36 lg:pb-10">
        {/* Center Grid: Editorial Copy */}
        <div className="my-auto max-w-2xl lg:max-w-3xl">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col"
          >
            {/* Location & Status Pill */}
            <motion.div
              variants={rise}
              className="inline-flex w-fit items-center gap-2.5 rounded-full border border-gold/30 bg-espresso/70 px-4 py-1.5 shadow-lg backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              <span className="text-xs font-medium tracking-wider text-cream/90 uppercase">
                Kinavakkal, Kuthuparamba
              </span>
              <span className="text-gold/60">/</span>
              <span className="text-xs text-cream/70">{SITE.hoursShort}</span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="mt-5 font-display text-[clamp(2.9rem,7.5vw,5.8rem)] leading-[0.96] tracking-tight">
              {HERO_LINES.map((line, i) => (
                <span key={line.text} className="reveal-mask block">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      delay: 0.15 + i * 0.12,
                      duration: 1.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`block ${line.italic
                      ? "italic text-gold font-normal drop-shadow-[0_2px_24px_rgba(198,156,109,0.35)]"
                      : "text-cream drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)]"
                      }`}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Editorial Description */}
            <motion.p
              variants={rise}
              className="mt-6 max-w-xl text-base leading-relaxed text-cream/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)] sm:text-lg"
            >
              Fresh cream cakes baked to order, and bespoke cakes handcrafted with
              rich Belgian chocolate ganache. Same-day delivery across
              Kuthuparamba and Thalassery.
            </motion.p>

            {/* Action Buttons */}
            {/* <motion.div
              variants={rise}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href="#menu"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-cream px-8 py-4 text-[15px] font-semibold text-espresso shadow-xl transition-all duration-300 hover:bg-gold hover:shadow-gold/25"
              >
                Explore the Menu
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-cream/30 bg-espresso/60 px-7 py-4 text-[15px] font-semibold text-cream shadow-lg backdrop-blur-md transition-all duration-300 hover:border-gold hover:bg-gold/15"
              >
                Order a Custom Cake
              </a>

              <a
                href={waLink(
                  "Hello D Cakes! I would like to enquire about ordering a cake today."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-whatsapp/40 bg-whatsapp/20 px-6 py-4 text-[15px] font-medium text-cream shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-whatsapp hover:text-white sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </motion.div> */}

            {/* Google Reviews & Quality Badges */}
            <motion.div
              variants={rise}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-cream/15"
            >
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm text-cream/80 transition-colors hover:text-cream"
              >
                <span className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </span>
                <span>
                  <strong className="font-semibold text-cream">
                    {SITE.rating}
                  </strong>{" "}
                  from {SITE.reviewCount} Google reviews
                </span>
              </a>

              <span className="hidden sm:inline text-cream/25">•</span>

              <span className="inline-flex items-center gap-1.5 text-xs text-cream/75">
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                Pure Belgian Ganache
              </span>

              <span className="hidden sm:inline text-cream/25">•</span>

              <span className="inline-flex items-center gap-1.5 text-xs text-cream/75">
                100% Eggless Available
              </span>
            </motion.div>
          </motion.div>
        </div>
        {/* Bottom Bar: Video Playback Dock & Scroll Invitation */}

      </div>
    </section>
  );
}
