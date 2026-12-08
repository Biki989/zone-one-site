"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DISCIPLINES = [
  {
    num: "01",
    tag: "STRENGTH & HYPERTROPHY",
    title: "IRON ARCHITECTURE",
    desc: "Olympic barbells, calibrated plates, squat racks, and plate-loaded machines built for progressive overload.",
  },
  {
    num: "02",
    tag: "METABOLIC CONDITIONING",
    title: "FAT LOSS & HIIT",
    desc: "Structured high-output circuits and cardio conditioning designed to strip body fat while preserving lean muscle.",
  },
  {
    num: "03",
    tag: "1-ON-1 COACHING",
    title: "PERSONAL TRANSFORMATION",
    desc: "Dedicated floor coaches guiding form, split design, and sustainable nutrition for measurable results.",
  },
];

const GALLERY = [
  {
    src: "/gallery/floor-strength.jpg",
    alt: "Zone One member flexing on the Bhangagarh strength and cardio floor",
    code: "01",
    label: "Strength & Cardio Floor",
  },
  {
    src: "/gallery/squat-rack.jpg",
    alt: "Member performing deep barbell squats at Zone One Gym",
    code: "02",
    label: "Compound Squat Zone",
  },
  {
    src: "/gallery/physique-results.jpg",
    alt: "Zone One member conditioning and physique transformation",
    code: "03",
    label: "Physique & Conditioning",
  },
];

const PLANS = [
  {
    name: "Monthly Pass",
    price: "₹1,500",
    period: "/ month",
    features: [
      "Full strength & cardio floor access",
      "General floor trainer guidance",
      "Morning & evening flexibility (6AM – 10PM)",
    ],
    featured: false,
  },
  {
    name: "Quarterly Transformation",
    price: "₹3,999",
    period: "/ 3 months",
    features: [
      "Full gym & functional zone access",
      "Custom workout split & progression",
      "Monthly body composition check-in",
    ],
    featured: true,
  },
  {
    name: "Annual Elite",
    price: "₹12,999",
    period: "/ year",
    features: [
      "12 months unlimited floor access",
      "Priority personal training rates",
      "Nutrition & supplement roadmap",
    ],
    featured: false,
  },
];

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".scroll-reveal").forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* SECTION A — CINEMATIC HERO WITH GYM VIDEO */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#09090b] py-20 md:py-32">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09090b]/80 via-[#09090b]/65 to-[#09090b]" />
        <div className="relative mx-auto grid max-w-7xl items-end gap-12 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-8">
            <p className="hero-reveal font-mono-tech mb-6 flex items-center gap-3 text-xs tracking-[0.2em] text-[#FF4750] uppercase">
              <span className="inline-block h-2 w-2 rounded-full bg-[#EE1C25]" />
              Bhangagarh · Mayur Heights 9th Floor · Guwahati
            </p>
            <h1 className="hero-reveal font-display text-[clamp(3.2rem,9vw,7.2rem)] leading-[0.86] font-black tracking-[-0.04em] text-[#f4f3ef] uppercase">
              ZONE ONE
              <br />
              <span className="text-[#EE1C25]">YOUR PERFECT GYM.</span>
            </h1>
            <p className="hero-reveal mt-8 max-w-xl text-base leading-relaxed text-[#e4e4e7] md:text-lg">
              ZONE ONE is a high-discipline training ground built for strength, hypertrophy,
              and real physical transformation—backed by heavy-duty equipment and hands-on floor coaching.
            </p>
            <div className="hero-reveal mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="font-mono-tech inline-flex items-center justify-center bg-[#DC2626] px-7 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#B91C1C]"
              >
                Book a Free Trial
              </Link>
              <Link
                href="/programs"
                className="font-mono-tech inline-flex items-center justify-center border border-[#FF4750]/65 px-7 py-4 text-xs font-semibold tracking-[0.14em] text-[#FF4750] uppercase transition hover:border-[#EE1C25] hover:text-white"
              >
                Explore Training
              </Link>
            </div>
          </div>

          <div className="hero-reveal md:col-span-4">
            <div className="border border-white/15 bg-[#141416] p-7">
              <div className="flex items-center gap-4">
                <img
                  src="/logo.png"
                  alt="ZONE ONE Official Logo"
                  className="h-20 w-20 rounded-md border-2 border-[#EE1C25] bg-black object-contain"
                />
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF4750] uppercase">
                    Official Mark
                  </p>
                  <p className="font-display text-2xl font-extrabold tracking-tight text-[#f4f3ef]">
                    ZONE ONE
                  </p>
                  <p className="font-mono-tech text-xs text-[#a1a1aa]">@zoneonegym</p>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#a1a1aa] uppercase">
                    Hours
                  </p>
                  <p className="font-display mt-1 text-lg font-bold text-[#f4f3ef]">06:00 – 22:00</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#a1a1aa] uppercase">
                    Days
                  </p>
                  <p className="font-display mt-1 text-lg font-bold text-[#f4f3ef]">MON – SAT</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B — BRAND PHILOSOPHY (ARCHITECTURAL LIGHT) */}
      <section className="bg-[#f4f3ef] py-20 text-[#09090b] md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="scroll-reveal grid gap-10 border-b border-black/15 pb-14 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#B91C1C] uppercase">
                01 / Philosophy
              </p>
              <h2 className="font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[0.94] font-black tracking-[-0.03em] uppercase">
                NO SHORTCUTS. JUST CONSISTENCY, HEAVY IRON, AND MEASURABLE PROGRESS.
              </h2>
            </div>
            <div className="md:col-span-4">
              <p className="text-sm leading-relaxed text-[#52525b]">
                Every square foot of our Bhangagarh floor is laid out for serious training—whether
                you are stepping into a gym for the first time or chasing a new personal record.
              </p>
            </div>
          </div>

          {/* SECTION C — TRAINING EXPERIENCES */}
          <div className="scroll-reveal mt-14 grid gap-px border border-black/15 bg-black/15 md:grid-cols-3">
            {DISCIPLINES.map((d) => (
              <div key={d.num} className="flex flex-col justify-between bg-[#f4f3ef] p-8 md:p-10">
                <p className="font-mono-tech text-xs tracking-[0.16em] text-[#B91C1C] uppercase">
                  {d.num} — {d.tag}
                </p>
                <div className="mt-10">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight uppercase">
                    {d.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525b]">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ON THE FLOOR — REAL TRAINING & RESULTS GALLERY */}
          <div className="scroll-reveal mt-16 border-t border-black/15 pt-14">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono-tech mb-2 text-xs tracking-[0.18em] text-[#B91C1C] uppercase">
                  On The Floor
                </p>
                <h3 className="font-display text-2xl font-black tracking-tight uppercase md:text-3xl">
                  REAL TRAINING. REAL COMMUNITY.
                </h3>
              </div>
              <a
                href="https://www.instagram.com/zoneonegym"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech text-xs tracking-[0.14em] text-[#52525b] uppercase underline underline-offset-4 hover:text-[#09090b]"
              >
                @zoneonegym on Instagram →
              </a>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {GALLERY.map((item) => (
                <figure
                  key={item.code}
                  className="overflow-hidden border border-black/15 bg-white"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#141416]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between border-t border-black/10 px-5 py-3.5">
                    <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#B91C1C] uppercase">
                      {item.code}
                    </span>
                    <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[#09090b] uppercase">
                      {item.label}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D — MEMBERSHIP PLANS */}
      <section className="border-t border-white/10 bg-[#09090b] py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="scroll-reveal mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div>
              <p className="font-mono-tech mb-3 text-xs tracking-[0.18em] text-[#FF4750] uppercase">
                02 / Membership
              </p>
              <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.95] font-black tracking-[-0.03em] uppercase">
                TRANSPARENT PLANS
              </h2>
            </div>
            <Link
              href="/membership"
              className="font-mono-tech text-xs tracking-[0.14em] text-[#a1a1aa] uppercase underline underline-offset-4 hover:text-white"
            >
              Compare all plans →
            </Link>
          </div>

          <div className="scroll-reveal grid gap-6 md:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between border p-8 ${
                  plan.featured
                    ? "border-[#EE1C25] bg-[#18181b]"
                    : "border-white/10 bg-[#141416]"
                }`}
              >
                <div>
                  <p className="font-mono-tech text-xs tracking-[0.16em] text-[#FF4750] uppercase">
                    {plan.name}
                  </p>
                  <p className="font-display mt-4 text-5xl font-black tracking-tight text-[#f4f3ef]">
                    {plan.price}{" "}
                    <span className="font-mono-tech text-xs font-normal text-[#a1a1aa]">
                      {plan.period}
                    </span>
                  </p>
                  <ul className="mt-8 space-y-3 text-sm text-[#a1a1aa]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="text-[#FF4750]">→</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className={`font-mono-tech mt-8 inline-flex w-full items-center justify-center py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition ${
                    plan.featured
                      ? "bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                      : "border border-white/20 text-[#f4f3ef] hover:border-white"
                  }`}
                >
                  Select Plan
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E — FINAL CALL TO ACTION */}
      <section className="bg-[#f4f3ef] py-20 text-[#09090b] md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-end md:px-10">
          <div className="scroll-reveal">
            <p className="font-mono-tech mb-3 text-xs tracking-[0.18em] text-[#B91C1C] uppercase">
              03 / Start Today
            </p>
            <h2 className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] font-black tracking-[-0.03em] uppercase">
              YOUR NEXT REP
              <br />
              STARTS HERE.
            </h2>
          </div>
          <div className="scroll-reveal flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="font-mono-tech inline-flex items-center justify-center bg-[#09090b] px-8 py-4 text-xs font-semibold tracking-[0.14em] text-[#f4f3ef] uppercase transition hover:bg-[#27272a]"
            >
              Book Free Trial
            </Link>
            <a
              href="https://www.instagram.com/zoneonegym"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech inline-flex items-center justify-center border border-black/25 px-8 py-4 text-xs font-semibold tracking-[0.14em] text-[#09090b] uppercase transition hover:border-black"
            >
              Instagram DM
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
