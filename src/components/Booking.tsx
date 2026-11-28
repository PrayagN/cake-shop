"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  type Variants,
} from "framer-motion";
import {
  Baby,
  CakeSlice,
  CalendarCheck,
  Check,
  ChevronDown,
  CircleAlert,
  Clock,
  Gem,
  Heart,
  MapPin,
  PartyPopper,
  PencilRuler,
  Phone,
  Share2,
  Truck,
} from "lucide-react";
import { CAKES, IMAGERY, SITE, waLink } from "@/lib/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import RevealText from "@/components/motion/RevealText";

/* Form model */

type Fulfilment = "delivery" | "pickup";

interface BookingForm {
  name: string;
  phone: string;
  occasion: string;
  cake: string;
  weight: string;
  fulfilment: Fulfilment;
  date: string;
  message: string;
}

type Errors = Partial<Record<"name" | "phone" | "cake" | "date", string>>;

const OCCASIONS = [
  { label: "Birthday", icon: PartyPopper },
  { label: "Wedding / Engagement", icon: Gem },
  { label: "Anniversary", icon: Heart },
  { label: "Baby Shower", icon: Baby },
  { label: "Just Craving", icon: CakeSlice },
];

const WEIGHTS = ["500 g", "1 kg", "1.5 kg", "2 kg", "3 kg+ Tiered"];

const CAKE_OPTIONS = [
  ...CAKES.map((cake) => `${cake.name} (${cake.price}${cake.unit ? " " + cake.unit : ""})`),
  "Custom design from my photo",
  "Not sure yet, please suggest one",
];

const CUSTOM_STEPS = [
  {
    icon: Share2,
    title: "Send us a photo",
    text: "Any design you like, on WhatsApp.",
  },
  {
    icon: PencilRuler,
    title: "We confirm the details",
    text: "Flavour, size and price, before we start.",
  },
  {
    icon: CalendarCheck,
    title: "Pick up or delivery",
    text: "On the day you need it.",
  },
];

const rise: Variants = {
  hidden: { y: 40, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

const inputCls =
  "w-full rounded-xl border border-espresso/15 bg-white/80 px-4 py-3.5 text-[15px] text-cocoa placeholder:text-cocoa/35 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/25";

const labelCls =
  "mb-2 block text-[14px] font-medium text-cocoa/70";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-800/80">
      <CircleAlert className="h-3.5 w-3.5" />
      {message}
    </p>
  );
}

export default function Booking() {
  const [form, setForm] = useState<BookingForm>({
    name: "",
    phone: "",
    occasion: "Birthday",
    cake: "",
    weight: "1 kg",
    fulfilment: "delivery",
    date: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [waUrl, setWaUrl] = useState("");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const now = new Date();
    const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    setMinDate(iso);
  }, []);

  const set = <K extends keyof BookingForm>(key: K, value: BookingForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please share your name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    const validPhone =
      /^[6-9]\d{9}$/.test(digits) || /^91[6-9]\d{9}$/.test(digits);
    if (!validPhone) {
      next.phone = "Enter a valid 10-digit mobile number.";
    }
    if (!form.cake) {
      next.cake = "Pick a cake or choose a custom design.";
    }
    if (!form.date) {
      next.date = "Choose a delivery / pickup date.";
    } else if (minDate && form.date < minDate) {
      next.date = "Please choose today or a future date.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const prettyDate = () => {
    try {
      return new Date(`${form.date}T00:00:00`).toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return form.date;
    }
  };

  const buildMessage = () =>
    [
      "*New cake order, D Cakes*",
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Occasion: ${form.occasion}`,
      `Cake: ${form.cake}`,
      `Weight: ${form.weight}`,
      `Fulfilment: ${form.fulfilment === "delivery" ? "Home Delivery" : "In-Store Pickup"
      }`,
      `Date: ${prettyDate()}`,
      form.message.trim() ? `Message on Cake: "${form.message.trim()}"` : "",
      "",
      "Please confirm availability & timing. Thank you!",
    ]
      .filter((line) => line !== "")
      .join("\n");

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    const url = waLink(buildMessage());
    setWaUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const reset = () => {
    setSubmitted(false);
    setForm({
      name: "",
      phone: "",
      occasion: "Birthday",
      cake: "",
      weight: "1 kg",
      fulfilment: "delivery",
      date: "",
      message: "",
    });
    setErrors({});
  };

  return (
    <section id="book" className="relative scroll-mt-24 overflow-clip bg-ivory pt-32 pb-28 sm:pt-40 sm:pb-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[14px] text-terra">Order</p>
          <RevealText
            parts={["Book a cake,", { text: "we'll confirm on WhatsApp", className: "italic text-terra" }]}
            className="mt-4 font-display text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[1] text-cocoa"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Left · boutique information */}
          <motion.aside
            id="custom"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
            className="relative scroll-mt-28 overflow-hidden rounded-[2rem] bg-espresso p-8 text-cream sm:p-10 lg:col-span-2"
          >
            <motion.h3
              variants={rise}
              className="font-display text-[2.2rem] leading-[1.05]"
            >
              Good to know
            </motion.h3>

            <motion.ul variants={rise} className="mt-8 space-y-5 text-[15px]">
              <li className="flex gap-3.5">
                <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold">{SITE.hours}</p>
                </div>
              </li>
              <li className="flex gap-3.5">
                <Truck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold">Dine in, takeaway or delivery</p>
                  <p className="mt-0.5 text-cream/55">
                    Same-day or scheduled, in Kuthuparamba and Thalassery
                  </p>
                </div>
              </li>
              <li className="flex gap-3.5">
                <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                <div>
                  <a
                    href={SITE.phoneHref}
                    className="font-semibold underline-offset-4 transition-colors hover:text-gold hover:underline"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <p className="mt-0.5 text-cream/55">
                    Call us if you need it today
                  </p>
                </div>
              </li>
              <li className="flex gap-3.5">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                <p className="leading-relaxed text-cream/70">
                  {SITE.addressShort}
                </p>
              </li>
            </motion.ul>

            <motion.div
              variants={rise}
              className="mt-9 border-t border-cream/10 pt-8"
            >
              <p className="font-display text-[1.7rem] leading-tight">
                Custom cakes
              </p>
              <ol className="mt-5 space-y-5">
                {CUSTOM_STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/40 text-gold">
                      <step.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-cream/55">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </motion.div>

            <motion.div
              variants={rise}
              className="relative mt-9 h-32 overflow-hidden rounded-2xl border border-cream/10"
            >
              <Image
                src={IMAGERY.bookingTable}
                alt="Elegant celebration dessert table styled by D Cakes"
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 to-transparent" />
              <p className="absolute bottom-3 left-4 text-[13px] text-cream/85">
                Weddings · Milestones · Birthdays
              </p>
            </motion.div>
          </motion.aside>

          {/* Right · interactive booking form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[2rem] border border-espresso/10 bg-[#fffdf9] p-5 sm:p-8 md:p-10 shadow-[0_35px_80px_-35px_rgba(36,27,24,0.35)] lg:col-span-3"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-[560px] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 220,
                      damping: 14,
                      delay: 0.15,
                    }}
                    className="grid h-20 w-20 place-items-center rounded-full border border-gold/50 bg-gold/15 text-gold"
                  >
                    <Check className="h-9 w-9" />
                  </motion.span>
                  <h3 className="mt-7 font-display text-4xl text-cocoa sm:text-5xl">
                    Almost done
                  </h3>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-cocoa/65">
                    We&apos;ve opened WhatsApp with your order written out.
                    Press send and we&apos;ll reply to confirm.
                  </p>

                  <dl className="mt-8 grid w-full max-w-md grid-cols-2 gap-x-6 gap-y-3 rounded-2xl border border-espresso/10 bg-ivory p-6 text-left text-sm">
                    <dt className="text-cocoa/50">Name</dt>
                    <dd className="font-semibold text-cocoa">{form.name}</dd>
                    <dt className="text-cocoa/50">Occasion</dt>
                    <dd className="font-semibold text-cocoa">{form.occasion}</dd>
                    <dt className="text-cocoa/50">Cake</dt>
                    <dd className="font-semibold text-cocoa">
                      {form.cake.split(" (")[0]}
                    </dd>
                    <dt className="text-cocoa/50">Weight</dt>
                    <dd className="font-semibold text-cocoa">{form.weight}</dd>
                    <dt className="text-cocoa/50">Fulfilment</dt>
                    <dd className="font-semibold text-cocoa">
                      {form.fulfilment === "delivery"
                        ? "Home Delivery"
                        : "In-Store Pickup"}
                    </dd>
                    <dt className="text-cocoa/50">Date</dt>
                    <dd className="font-semibold text-cocoa">{prettyDate()}</dd>
                  </dl>

                  <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3 w-full sm:w-auto">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-3.5 text-[14.5px] sm:text-[15px] font-semibold text-white transition-opacity duration-300 hover:opacity-90"
                    >
                      <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                      <span>Open WhatsApp again</span>
                    </a>
                    <button
                      type="button"
                      onClick={reset}
                      className="rounded-full border border-espresso/20 px-6 py-3.5 text-[14.5px] sm:text-[15px] font-semibold text-cocoa transition-colors hover:border-espresso"
                    >
                      Start a new order
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45 }}
                  onSubmit={onSubmit}
                  noValidate
                  className="space-y-7"
                >
                  {/* Name & phone */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className={labelCls}>
                        Your Name
                      </label>
                      <input
                        id="bk-name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Ananya Nair"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        className={inputCls}
                      />
                      <FieldError message={errors.name} />
                    </div>
                    <div>
                      <label htmlFor="bk-phone" className={labelCls}>
                        Phone Number
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="10-digit mobile"
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        className={inputCls}
                      />
                      <FieldError message={errors.phone} />
                    </div>
                  </div>

                  {/* Occasion */}
                  <fieldset>
                    <legend className={labelCls}>Occasion</legend>
                    <div className="flex flex-wrap gap-2">
                      {OCCASIONS.map((occasion) => {
                        const active = form.occasion === occasion.label;
                        return (
                          <button
                            key={occasion.label}
                            type="button"
                            aria-pressed={active}
                            onClick={() => set("occasion", occasion.label)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all duration-300 ${active
                              ? "border-espresso bg-espresso text-cream shadow-[0_10px_25px_-10px_rgba(28,20,18,0.5)]"
                              : "border-espresso/15 text-cocoa/65 hover:border-gold hover:text-cocoa"
                              }`}
                          >
                            <occasion.icon
                              className={`h-3.5 w-3.5 ${active ? "text-gold" : "text-terra"}`}
                            />
                            {occasion.label}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Cake & weight */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-cake" className={labelCls}>
                        Cake / Flavour
                      </label>
                      <div className="relative">
                        <select
                          id="bk-cake"
                          value={form.cake}
                          onChange={(e) => set("cake", e.target.value)}
                          className={`${inputCls} appearance-none pr-11 ${form.cake ? "" : "text-cocoa/40"}`}
                        >
                          <option value="" disabled>
                            Select from the menu
                          </option>
                          {CAKE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-cocoa/45" />
                      </div>
                      <FieldError message={errors.cake} />
                    </div>
                    <fieldset>
                      <legend className={labelCls}>Weight</legend>
                      <div className="flex flex-wrap gap-2">
                        {WEIGHTS.map((weight) => {
                          const active = form.weight === weight;
                          return (
                            <button
                              key={weight}
                              type="button"
                              aria-pressed={active}
                              onClick={() => set("weight", weight)}
                              className={`rounded-full border px-3.5 py-2 text-[12px] font-bold transition-all duration-300 ${active
                                ? "border-espresso bg-espresso text-cream"
                                : "border-espresso/15 text-cocoa/65 hover:border-gold hover:text-cocoa"
                                }`}
                            >
                              {weight}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  </div>

                  {/* Fulfilment + date */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <fieldset>
                      <legend className={labelCls}>Fulfilment</legend>
                      <div className="relative grid grid-cols-2 rounded-full border border-espresso/15 bg-linen p-1">
                        {(
                          [
                            { value: "delivery", label: "Home Delivery" },
                            { value: "pickup", label: "In-Store Pickup" },
                          ] as const
                        ).map((option) => {
                          const active = form.fulfilment === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              aria-pressed={active}
                              onClick={() => set("fulfilment", option.value)}
                              className={`relative z-10 rounded-full py-2.5 text-[14px] font-medium transition-colors duration-300 ${active ? "text-cream" : "text-cocoa/60"
                                }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="fulfilment-pill"
                                  transition={{
                                    type: "spring",
                                    stiffness: 340,
                                    damping: 30,
                                  }}
                                  className="absolute inset-0 -z-10 rounded-full bg-espresso"
                                />
                              )}
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                    <div>
                      <label htmlFor="bk-date" className={labelCls}>
                        Delivery / Pickup Date
                      </label>
                      <input
                        id="bk-date"
                        type="date"
                        min={minDate}
                        value={form.date}
                        onChange={(e) => set("date", e.target.value)}
                        className={`${inputCls} ${form.date ? "" : "text-cocoa/40"}`}
                      />
                      <FieldError message={errors.date} />
                    </div>
                  </div>

                  {/* Message on cake */}
                  <div>
                    <div className="flex items-baseline justify-between">
                      <label htmlFor="bk-message" className={labelCls}>
                        Message on Cake{" "}
                        <span className="font-medium normal-case tracking-normal text-cocoa/40">
                          (optional)
                        </span>
                      </label>
                      <span className="text-[11px] text-cocoa/40">
                        {form.message.length}/40
                      </span>
                    </div>
                    <input
                      id="bk-message"
                      type="text"
                      maxLength={40}
                      placeholder="e.g. Happy Birthday Ammu"
                      value={form.message}
                      onChange={(e) => set("message", e.target.value)}
                      className={inputCls}
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-espresso px-4 py-3.5 text-[14.5px] font-semibold text-cream transition-all duration-300 hover:bg-whatsapp active:scale-[0.99] sm:gap-3 sm:px-6 sm:py-4.5 sm:text-[16px]"
                  >
                    <WhatsAppIcon className="h-4.5 w-4.5 shrink-0 transition-transform duration-300 group-hover:scale-110 sm:h-5 sm:w-5" />
                    <span className="text-center leading-snug">
                      Send order request on WhatsApp
                    </span>
                  </button>
                  <p className="text-center text-[12px] leading-relaxed text-black">
                    Nothing is final until we reply on WhatsApp to confirm.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
