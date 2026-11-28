"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Menu as MenuIcon, Phone, X } from "lucide-react";
import { NAV_LINKS, SITE, WA_DEFAULT_LINK } from "@/lib/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const drawer: Variants = {
  hidden: { clipPath: "circle(0% at calc(100% - 44px) 40px)" },
  show: {
    clipPath: "circle(150% at calc(100% - 44px) 40px)",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  },
  exit: {
    clipPath: "circle(0% at calc(100% - 44px) 40px)",
    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
  },
};

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } },
};

const item: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label="D Cakes, back to top"
      className="group inline-flex items-center gap-2.5 sm:gap-3 transition-opacity hover:opacity-90"
    >
      <div className="relative h-9 w-9 sm:h-10 sm:w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/40 bg-white p-0.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
        <Image
          src="/logo.png"
          alt="D Cakes Logo"
          width={40}
          height={40}
          unoptimized
          priority
          className="h-full w-full object-contain"
        />
      </div>
      <span className="font-display text-[1.6rem] sm:text-[1.75rem] leading-none text-cream transition-colors group-hover:text-gold">
        D Cakes<span className="text-gold">.</span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = typeof window !== "undefined" ? Math.max(0, window.scrollY) : 0;
    let ticking = false;

    const updateScroll = () => {
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 24);

      if (y <= 60) {
        setHidden(false);
      } else {
        const diff = y - lastY;
        if (diff > 8) {
          // Scrolling downwards -> hide navbar
          setHidden(true);
        } else if (diff < -8) {
          // Scrolling upwards -> show navbar
          setHidden(false);
        }
      }

      lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      window.__lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      window.__lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -90 }}
        animate={{ y: hidden && !open ? -120 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 will-change-transform"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div
            className={`mt-3 flex items-center justify-between gap-4 rounded-full px-5 py-2.5 transition-colors duration-500 sm:mt-4 ${scrolled
              ? "bg-espresso/90 shadow-[0_18px_50px_-18px_rgba(28,20,18,0.6)] backdrop-blur-lg"
              : "bg-transparent"
              }`}
          >
            <Wordmark />

            <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative overflow-hidden text-[14px] font-medium text-cream/80 transition-colors hover:text-cream"
                >
                  <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                    {link.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-y-full text-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                  >
                    {link.label}
                  </span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={WA_DEFAULT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-[14px] font-semibold text-espresso transition-colors duration-300 hover:bg-gold sm:inline-flex"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Order on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="relative z-[70] grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream backdrop-blur-md transition-colors hover:bg-cream hover:text-espresso lg:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={drawer}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 z-[60] flex flex-col bg-espresso text-cream lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
              <div className="flex items-center justify-between px-6 pt-5 sm:pt-6">
                <Wordmark onClick={() => setOpen(false)} />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream backdrop-blur-md transition-colors hover:bg-cream hover:text-espresso"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <motion.nav
                variants={list}
                initial="hidden"
                animate="show"
                className="flex flex-1 flex-col justify-center gap-2 px-6"
                aria-label="Mobile"
              >
                {NAV_LINKS.map((link) => (
                  <span key={link.href} className="overflow-hidden">
                    <motion.a
                      variants={item}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block font-display text-[clamp(2.6rem,11vw,3.6rem)] leading-[1.1] text-cream transition-colors active:text-gold"
                    >
                      {link.label}
                    </motion.a>
                  </span>
                ))}
              </motion.nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="space-y-5 px-6 pb-10"
              >
                <a
                  href={WA_DEFAULT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-cream py-4 text-[15px] font-semibold text-espresso"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                  Order on WhatsApp
                </a>
                <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-cream/60">
                  <span>{SITE.hoursShort}</span>
                  <a href={SITE.phoneHref} className="inline-flex items-center gap-2 text-cream">
                    <Phone className="h-4 w-4 text-gold" /> {SITE.phoneDisplay}
                  </a>
                </div>
              </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
