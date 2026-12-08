import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Membership Plans",
  description: "Monthly, quarterly, and annual membership plans at Zone One Gym, Bhangagarh, Guwahati.",
};

export default function MembershipPage() {
  return (
    <div className="bg-[#09090b] py-20 text-[#f4f3ef] md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <p className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#FF4750] uppercase">
          Membership Plans
        </p>
        <h1 className="font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] font-black tracking-[-0.03em] uppercase">
          SIMPLE, HONEST PRICING.
        </h1>
        <p className="mt-4 max-w-xl text-sm text-[#a1a1aa]">
          Configurable demo pricing—walk in at 9th Floor, Mayur Heights, Bhangagarh for current
          seasonal offers and student discounts.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="border border-white/10 bg-[#141416] p-8">
            <p className="font-mono-tech text-xs text-[#a1a1aa] uppercase">Monthly</p>
            <p className="font-display mt-3 text-5xl font-black">₹1,500</p>
            <p className="mt-4 text-sm text-[#a1a1aa]">Full floor access + general trainer support.</p>
          </div>
          <div className="border border-[#EE1C25] bg-[#18181b] p-8">
            <p className="font-mono-tech text-xs text-[#FF4750] uppercase">Quarterly</p>
            <p className="font-display mt-3 text-5xl font-black">₹3,999</p>
            <p className="mt-4 text-sm text-[#a1a1aa]">Custom workout split + monthly check-in.</p>
          </div>
          <div className="border border-white/10 bg-[#141416] p-8">
            <p className="font-mono-tech text-xs text-[#a1a1aa] uppercase">Annual</p>
            <p className="font-display mt-3 text-5xl font-black">₹12,999</p>
            <p className="mt-4 text-sm text-[#a1a1aa]">12 months unlimited + PT priority rates.</p>
          </div>
        </div>
        <div className="mt-12">
          <Link
            href="/contact"
            className="font-mono-tech inline-flex bg-[#DC2626] px-7 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#B91C1C]"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  );
}
