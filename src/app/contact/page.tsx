"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("Strength & Muscle");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, goal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Something went wrong.");
        return;
      }
      setStatus("success");
      setMessage(data.message);
      setName("");
      setPhone("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again or DM @zoneonegym.");
    }
  }

  return (
    <div className="bg-[#09090b] py-20 text-[#f4f3ef] md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-6">
          <p className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#FF4750] uppercase">
            Book a Free Trial
          </p>
          <h1 className="font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.92] font-black tracking-[-0.03em] uppercase">
            STEP ONTO THE FLOOR.
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-[#a1a1aa]">
            9th Floor, Mayur Heights, Bhangagarh, Guwahati, Assam – 781005
            <br />
            Monday – Saturday: 6:00 AM – 10:00 PM · +91 78965 88664
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://www.instagram.com/zoneonegym"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech inline-flex border border-[#FF4750]/65 px-6 py-3.5 text-xs tracking-[0.14em] text-[#FF4750] uppercase transition hover:border-[#EE1C25] hover:text-white"
            >
              DM @zoneonegym on Instagram
            </a>
            <a
              href="tel:+917896588664"
              className="font-mono-tech inline-flex border border-white/20 px-6 py-3.5 text-xs tracking-[0.14em] text-[#f4f3ef] uppercase transition hover:border-white"
            >
              Call +91 78965 88664
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-white/15 bg-[#141416] p-8 md:col-span-6"
        >
          <div className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="font-mono-tech mb-2 block text-xs text-[#a1a1aa] uppercase"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-white outline-none focus:border-[#EE1C25]"
              />
            </div>
            <div>
              <label
                htmlFor="contact-phone"
                className="font-mono-tech mb-2 block text-xs text-[#a1a1aa] uppercase"
              >
                Phone Number
              </label>
              <input
                id="contact-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 78XXX XXXXX"
                className="w-full border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-white outline-none focus:border-[#EE1C25]"
              />
            </div>
            <div>
              <label
                htmlFor="contact-goal"
                className="font-mono-tech mb-2 block text-xs text-[#a1a1aa] uppercase"
              >
                Primary Goal
              </label>
              <select
                id="contact-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-white outline-none focus:border-[#EE1C25]"
              >
                <option>Strength &amp; Muscle</option>
                <option>Fat Loss &amp; Conditioning</option>
                <option>Personal Training</option>
                <option>General Fitness</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="font-mono-tech w-full cursor-pointer bg-[#DC2626] py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#B91C1C] disabled:opacity-50"
            >
              {status === "loading" ? "Submitting..." : "Request Trial Session"}
            </button>
            {message && (
              <p
                className={`text-sm ${
                  status === "success" ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
