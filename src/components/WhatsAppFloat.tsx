"use client";

import { motion } from "framer-motion";
import { WA_DEFAULT_LINK } from "@/lib/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";

/**
 * Floating WhatsApp concierge, compact thumb-friendly orb on mobile;
 * on desktop it expands on hover to reveal a "Chat with D Cakes" label.
 */
export default function WhatsAppFloat() {
  return (
    <motion.a
      href={WA_DEFAULT_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with D Cakes on WhatsApp"
      initial={{ opacity: 0, scale: 0, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: 1.6,
        type: "spring",
        stiffness: 220,
        damping: 16,
      }}
      className="group fixed right-5 bottom-5 z-50 flex items-center sm:right-6 sm:bottom-6"
    >
      {/* Expanding label, desktop only */}
      <span className="pointer-events-none mr-3 hidden max-w-0 items-center overflow-hidden rounded-full border border-gold/40 bg-espresso/90 py-2.5 text-[14px] font-medium whitespace-nowrap text-cream opacity-0 shadow-xl backdrop-blur-md transition-all duration-500 ease-out group-hover:max-w-[220px] group-hover:px-5 group-hover:opacity-100 md:inline-flex">
        Chat with D Cakes
      </span>

      {/* Orb */}
      <span className="relative grid h-14 w-14 place-items-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-whatsapp/50 animate-pulse-ring"
        />
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_16px_40px_-10px_rgba(37,211,102,0.65)] ring-2 ring-gold/70 ring-offset-2 ring-offset-ivory transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
          <WhatsAppIcon className="h-7 w-7" />
        </span>
      </span>
    </motion.a>
  );
}
