import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090b] text-[#a1a1aa]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3.5">
            <img
              src="/logo.png"
              alt="ZONE ONE Your Perfect Gym Logo"
              className="h-12 w-12 rounded-md border border-[#EE1C25]/60 bg-black object-contain"
            />
            <div>
              <p className="font-display text-xl font-extrabold tracking-tight text-[#f4f3ef]">
                ZONE ONE
              </p>
              <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#FF4750] uppercase">
                Your Perfect Gym · Guwahati
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed">
            9th Floor, Mayur Heights, Bhangagarh, Guwahati, Assam – 781005.
            <br />
            Monday – Saturday: 6:00 AM – 10:00 PM · +91 78965 88664.
          </p>
        </div>

        <div>
          <p className="font-mono-tech mb-4 text-xs tracking-[0.16em] text-[#f4f3ef] uppercase">
            Navigation
          </p>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-[#f4f3ef]">About the Gym</Link></li>
            <li><Link href="/programs" className="hover:text-[#f4f3ef]">Training Programs</Link></li>
            <li><Link href="/membership" className="hover:text-[#f4f3ef]">Membership Plans</Link></li>
            <li><Link href="/schedule" className="hover:text-[#f4f3ef]">Class Schedule</Link></li>
            <li><Link href="/contact" className="hover:text-[#f4f3ef]">Book a Trial</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-mono-tech mb-4 text-xs tracking-[0.16em] text-[#f4f3ef] uppercase">
            Connect
          </p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a
                href="https://www.instagram.com/zoneonegym"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f4f3ef]"
              >
                Instagram @zoneonegym
              </a>
            </li>
            <li>
              <a href="tel:+917896588664" className="hover:text-[#f4f3ef]">
                +91 78965 88664
              </a>
            </li>
            <li><Link href="/privacy" className="hover:text-[#f4f3ef]">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 md:px-10">
          <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase">
            © 2026 ZONE ONE · GUWAHATI
          </span>
          <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase">
            STRENGTH · CONDITIONING · DISCIPLINE
          </span>
        </div>
      </div>
    </footer>
  );
}
