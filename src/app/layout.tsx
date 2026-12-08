import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "ZONE ONE — Your Perfect Gym | Bhangagarh, Guwahati",
    template: "%s | ZONE ONE",
  },
  description:
    "Zone One — Your Perfect Gym on the 9th Floor, Mayur Heights, Bhangagarh, Guwahati. Strength training, hypertrophy, conditioning, cardio, and 1-on-1 transformation coaching.",
  openGraph: {
    title: "ZONE ONE — Your Perfect Gym | Bhangagarh, Guwahati",
    description:
      "Zone One Gym in Bhangagarh, Guwahati. 9th Floor, Mayur Heights — modern strength floor, spin bikes, and personal coaching.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#09090b] text-[#f4f3ef] antialiased selection:bg-[#DC2626] selection:text-white">
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
