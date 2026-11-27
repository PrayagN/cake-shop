"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Section-to-section transition: the incoming section slides up over the
 * previous one as a rounded card, growing to full width and flattening
 * its corners as it reaches the top of the viewport. `from` is the
 * colour of the section underneath, which shows behind the corners.
 */
export default function SectionTransition({
  from,
  children,
  className = "",
}: {
  from: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.15"],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });
  const inset = useTransform(p, [0, 1], ["3.5%", "0%"]);
  const radius = useTransform(p, [0, 1], [56, 0]);
  const y = useTransform(p, [0, 1], [70, 0]);

  return (
    <div
      ref={ref}
      style={{ backgroundColor: from }}
      className={`relative z-10 -mt-14 ${className}`}
    >
      <motion.div
        style={
          reduced
            ? undefined
            : {
                marginLeft: inset,
                marginRight: inset,
                borderTopLeftRadius: radius,
                borderTopRightRadius: radius,
                y,
              }
        }
        className="relative overflow-clip shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.35)] will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
