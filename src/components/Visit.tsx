"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { NAV_LINKS, SITE, WA_DEFAULT_LINK } from "@/lib/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";
import RevealText from "@/components/motion/RevealText";
import { usePrefersReducedMotion } from "@/lib/hooks";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-4 border-t border-espresso/12 py-5 text-[16px]">
      <dt className="text-cocoa/50">{label}</dt>
      <dd className="text-cocoa">{children}</dd>
    </div>
  );
}

export default function Visit() {
  const footerRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const markY = useTransform(scrollYProgress, [0, 1], ["45%", "0%"]);
  const markOpacity = useTransform(scrollYProgress, [0.2, 0.9], [0, 1]);

  return (
    <>
      <section id="visit" className="relative scroll-mt-24 bg-linen pt-28 pb-32 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[14px] text-terra">Visit</p>
          <RevealText
            parts={["Come and", { text: "say hello", className: "italic text-terra" }]}
            className="mt-4 font-display text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[1] text-cocoa"
          />

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <dl>
                <Row label="Address">
                  Assainar Haji Shopping Complex Mosque, Kinavakkal-Vengad Rd,
                  near Kinavakkal, Kuthuparamba, Thalassery, Kerala 670643
                </Row>
                <Row label="Hours">{SITE.hours}</Row>
                <Row label="Phone">
                  <a href={SITE.phoneHref} className="underline decoration-cocoa/25 underline-offset-4 transition-colors hover:decoration-cocoa">
                    {SITE.phoneDisplay}
                  </a>
                </Row>
                <Row label="Services">Dine in, takeaway, same-day and scheduled delivery</Row>
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-espresso px-6 py-4 text-[15px] font-semibold text-cream transition-colors duration-300 hover:bg-cocoa"
                >
                  Open in Google Maps
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-espresso/20 px-6 py-4 text-[15px] font-semibold text-cocoa transition-colors duration-300 hover:border-espresso"
                >
                  <Phone className="h-4 w-4" />
                  Call us
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ clipPath: "inset(10% 10% 10% 10% round 28px)", opacity: 0.4 }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
              className="relative min-h-[380px] overflow-hidden rounded-[28px] lg:col-span-7"
            >
              <iframe
                src={SITE.mapsEmbed}
                title="Map showing D Cakes in Kinavakkal, Kuthuparamba"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0 grayscale-[30%] sepia-[12%]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <footer ref={footerRef} className="relative overflow-clip bg-espresso text-cream">
        <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div>
              <a
                href="#top"
                className="group mb-5 inline-flex items-center gap-3 transition-opacity hover:opacity-90"
                aria-label="D Cakes, back to top"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/40 bg-white p-1 shadow-md transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/logo.png"
                    alt="D Cakes Logo"
                    width={48}
                    height={48}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="font-display text-[1.75rem] leading-none text-cream transition-colors group-hover:text-gold">
                  D Cakes<span className="text-gold">.</span>
                </span>
              </a>
              <p className="max-w-xs text-[16px] leading-relaxed text-cream/65">
                Fresh cream cakes and custom celebration cakes in Kuthuparamba.
                Rated {SITE.rating} on Google by {SITE.reviewCount} customers.
              </p>
              <div className="mt-6 flex gap-2.5">
                {[
                  { href: SITE.instagram, label: "Instagram", icon: <InstagramIcon className="h-4.5 w-4.5" /> },
                  { href: WA_DEFAULT_LINK, label: "WhatsApp", icon: <WhatsAppIcon className="h-4.5 w-4.5" /> },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`D Cakes on ${s.label}`}
                    className="grid h-11 w-11 place-items-center rounded-full bg-cream/8 text-cream/80 transition-colors duration-300 hover:bg-cream hover:text-espresso"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            <nav aria-label="Footer">
              <p className="text-[14px] text-cream/45">Pages</p>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-[16px] text-cream/80 transition-colors hover:text-gold">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-[14px] text-cream/45">Find us</p>
              <address className="mt-4 text-[16px] leading-relaxed text-cream/80 not-italic">
                Kinavakkal-Vengad Rd, Kuthuparamba
                <br />
                Thalassery, Kerala 670643
              </address>
              <p className="mt-3 text-[16px] text-cream/80">{SITE.hours}</p>
              <a href={SITE.phoneHref} className="mt-1 block text-[16px] text-cream transition-colors hover:text-gold">
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-3 border-t border-cream/10 pt-6 text-[13px] text-cream/40 sm:flex-row">
            <p>© {new Date().getFullYear()} D Cakes, Kuthuparamba</p>
            <a href="#top" className="transition-colors hover:text-cream">Back to top ↑</a>
          </div>
        </div>

        <motion.p
          aria-hidden="true"
          style={reduced ? undefined : { y: markY, opacity: markOpacity }}
          className="pointer-events-none mt-6 text-center font-display text-[27vw] leading-[0.78] tracking-[-0.03em] text-cream/[0.07] select-none"
        >
          D Cakes
        </motion.p>
      </footer>
    </>
  );
}
