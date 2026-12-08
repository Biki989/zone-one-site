import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About the Gym",
  description: "About Zone One Gym in Bhangagarh, Guwahati.",
};

const FLOOR_PHOTOS = [
  {
    src: "/gallery/floor-strength.jpg",
    alt: "Zone One cardio and strength floor at Mayur Heights, Bhangagarh",
  },
  {
    src: "/gallery/squat-rack.jpg",
    alt: "Deep squat training at Zone One Gym, Guwahati",
  },
  {
    src: "/gallery/physique-results.jpg",
    alt: "Zone One member transformation and athletic conditioning",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#09090b] py-20 text-[#f4f3ef] md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <p className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#FF4750] uppercase">
          About ZONE ONE
        </p>
        <h1 className="font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] font-black tracking-[-0.03em] uppercase">
          A DISCIPLINED SPACE FOR REAL STRENGTH IN GUWAHATI.
        </h1>
        <p className="mt-8 text-lg leading-relaxed text-[#a1a1aa]">
          Located on the 9th Floor of Mayur Heights, Bhangagarh, ZONE ONE — Your Perfect Gym is
          built for individuals who take their training seriously. We combine commercial-grade free
          weights, strength machines, spin bikes, and functional conditioning with approachable floor
          coaching.
        </p>
        <div className="mt-14 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
          <div className="bg-[#141416] p-8">
            <p className="font-display text-4xl font-black text-[#FF4750]">06:00–22:00</p>
            <p className="font-mono-tech mt-2 text-xs text-[#a1a1aa] uppercase">Mon – Sat Hours</p>
          </div>
          <div className="bg-[#141416] p-8">
            <p className="font-display text-4xl font-black text-[#f4f3ef]">100%</p>
            <p className="font-mono-tech mt-2 text-xs text-[#a1a1aa] uppercase">Pro-Grade Iron</p>
          </div>
          <div className="bg-[#141416] p-8">
            <p className="font-display text-4xl font-black text-[#f4f3ef]">1-ON-1</p>
            <p className="font-mono-tech mt-2 text-xs text-[#a1a1aa] uppercase">Floor Coaching</p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {FLOOR_PHOTOS.map((photo) => (
            <div key={photo.src} className="aspect-[3/4] overflow-hidden border border-white/15 bg-[#141416]">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="font-mono-tech inline-flex bg-[#DC2626] px-7 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#B91C1C]"
          >
            Book a Free Trial
          </Link>
        </div>
      </div>
    </div>
  );
}
