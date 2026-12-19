"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Destinations", href: "#features" },
  { label: "Packages", href: "#group-trips" },
  { label: "About", href: "#faq" },
  { label: "Contact", href: "#footer" },
];

export default function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section
      className="relative w-full overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(135deg, #FF8A4C 0%, #FF4F7B 52%, #8B5CF6 100%)",
      }}
    >
      {/* Subtle decorative glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

      <div className="mx-auto max-w-[1440px]">
        {/* Header: Mobile 390x71 | Laptop px-10 | Desktop 1440x109 px-120px */}
        <header className="relative flex h-[71px] items-center justify-between px-5 py-5 md:px-10 lg:h-[109px] lg:py-[28px] xl:px-[120px]">
          <Link
            href="/"
            className="inline-flex h-[31px] w-[119px] items-center text-[24px] leading-none font-bold tracking-tight text-white"
          >
            Wanderly
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-white/90 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="#cta"
            className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#1B1530] shadow-sm transition hover:bg-white/90 md:inline-flex"
          >
            Book now
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/15 md:hidden"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>

          {/* Mobile Dropdown */}
          {mobileMenuOpen && (
            <div className="absolute top-[71px] right-5 left-5 z-30 rounded-2xl bg-white p-5 text-[#1B1530] shadow-xl md:hidden">
              <div className="flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-medium text-[#4A4560] hover:text-[#FF4F7B]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#cta"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-1 inline-flex justify-center rounded-full bg-gradient-to-r from-[#FF8A4C] to-[#FF4F7B] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Book now
                </a>
              </div>
            </div>
          )}
        </header>

        {/* Hero Content: Responsive padding so nothing clips on 1366px laptops */}
        <div className="flex flex-col items-center justify-between gap-[40px] px-5 pt-[12px] pb-[56px] md:px-10 lg:min-h-[572px] lg:flex-row lg:items-center lg:gap-10 lg:pt-[32px] lg:pb-[104px] xl:px-[120px]">
          {/* Hero Text: Fluid on laptop, 580px on xl desktop */}
          <div className="flex w-full max-w-[350px] flex-col items-start gap-[24px] lg:w-[50%] lg:max-w-[580px] lg:shrink-0 lg:gap-[28px]">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              Over 120 destinations worldwide
            </span>

            <h1 className="text-[38px] leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl xl:text-[60px]">
              Discover the world, one trip at a time
            </h1>

            <p className="text-[16px] leading-[1.6] text-white/90 lg:text-lg">
              Handpicked stays, local guides and flexible plans. Everything you
              need for your next adventure, in one place.
            </p>

            <a
              href="#features"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#1B1530] shadow-lg shadow-black/10 transition hover:scale-[1.02] hover:bg-white/95 sm:w-auto"
            >
              Plan my trip
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14m-6-6 6 6-6 6"
                />
              </svg>
            </a>

            {/* Stats */}
            <div className="flex w-full items-center justify-between gap-4 border-t border-white/20 pt-5 sm:justify-start sm:gap-10">
              <div>
                <p className="text-2xl font-extrabold text-white sm:text-3xl">
                  120+
                </p>
                <p className="text-xs text-white/80">Destinations</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white sm:text-3xl">
                  12k+
                </p>
                <p className="text-xs text-white/80">Happy travellers</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white sm:text-3xl">
                  4.9
                </p>
                <p className="text-xs text-white/80">Average rating</p>
              </div>
            </div>
          </div>

          {/* Hero Images Collage: Fluid on laptop (46%), exact 560x540 on xl desktop */}
          <div className="relative mx-auto h-[338px] w-full max-w-[350px] lg:mx-0 lg:h-[460px] lg:w-[46%] lg:max-w-[560px] xl:h-[540px] xl:w-[560px]">
            {/* Tall Left Image: Mountain Hiker */}
            <div className="absolute top-[16px] left-0 h-[225px] w-[48%] overflow-hidden rounded-[20px] border-[3px] border-white/90 shadow-2xl shadow-black/20 lg:top-[30px] lg:h-[300px] lg:rounded-[24px] lg:border-4 xl:h-[350px]">
              <img
                src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80"
                alt="Mountain hiker enjoying scenic view"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Top-Right Image: Tropical Beach */}
            <div className="absolute top-0 right-0 h-[140px] w-[48%] overflow-hidden rounded-[20px] border-[3px] border-white/90 shadow-2xl shadow-black/20 lg:h-[195px] lg:rounded-[24px] lg:border-4 xl:h-[225px]">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
                alt="Tropical turquoise beach"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Bottom-Right Circle: Coastal Town */}
            <div className="absolute right-[4px] bottom-[8px] h-[160px] w-[160px] overflow-hidden rounded-full border-[3px] border-white/90 shadow-2xl shadow-black/20 lg:right-[10px] lg:bottom-[15px] lg:h-[220px] lg:w-[220px] lg:border-4 xl:h-[260px] xl:w-[260px]">
              <img
                src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80"
                alt="Colorful coastal village"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating Rating Card */}
            <div className="absolute bottom-[18px] left-[4px] z-10 flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 text-[#1B1530] shadow-xl lg:bottom-[50px] lg:left-[12px] lg:gap-3 lg:px-4 lg:py-3 xl:bottom-[65px] xl:left-[18px]">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-500 lg:h-10 lg:w-10">
                <svg
                  className="h-4 w-4 fill-current lg:h-5 lg:w-5"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs leading-none font-bold lg:text-sm">
                  4.9 rating
                </p>
                <p className="mt-1 text-[11px] text-[#4A4560] lg:text-xs">
                  12k+ happy travellers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}