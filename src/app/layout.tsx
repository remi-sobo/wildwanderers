import type { Metadata } from "next";
import { fraunces, jakarta } from "./fonts";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Atmosphere from "@/components/site/Atmosphere";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://wildwanderers.life"),
  title: "Wild Wanderers | Outdoor coaching for kids and adults",
  description:
    "An outdoor program for boys 5 to 13 starting on the Baylands, pop-up sessions for kids, and fitness training for adults, with Coach Gabe on the Peninsula.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="relative flex min-h-screen flex-col">
        <SmoothScroll>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
        {/* Spans the whole document, above the section fills, below the nav. */}
        <Atmosphere />
      </body>
    </html>
  );
}
