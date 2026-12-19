export default function CtaSection() {
  return (
    <section
      id="cta"
      className="w-full bg-white px-[20px] pb-[72px] lg:px-[120px] lg:pb-[120px]"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* CTA box: Fill(1200px) x Hug(385px), Radius 32px, Padding 80px 64px, Gap 20px */}
        <div
          className="relative flex flex-col items-center justify-center gap-[20px] overflow-hidden rounded-[24px] px-[24px] py-[48px] text-center lg:min-h-[385px] lg:rounded-[32px] lg:px-[64px] lg:py-[80px]"
          style={{
            background:
              "linear-gradient(135deg, #FF7A45 0%, #FF4F7B 50%, #8B5CF6 100%)",
          }}
        >
          {/* Decor circles */}
          <div className="pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full bg-white/15 blur-2xl lg:h-72 lg:w-72" />
          <div className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-white/15 blur-2xl lg:h-72 lg:w-72" />

          {/* Title: max-w-640px, Desktop/H2 (44px, 800, 115%, -1.5%) */}
          <h2 className="relative z-10 w-full max-w-[640px] text-[30px] leading-[1.2] font-extrabold tracking-[-0.01em] text-[#FFFFFF] lg:text-[44px] lg:leading-[1.15] lg:tracking-[-0.015em]">
            Ready for your next adventure?
          </h2>

          {/* Description: max-w-640px, Body/Large (18px, 400, 160%) */}
          <p className="relative z-10 w-full max-w-[640px] text-[16px] leading-[1.6] font-normal text-[#FFFFFF]/90 lg:text-[18px]">
            Join 12,000+ travellers who plan smarter with Wanderly.
          </p>

          {/* Button / Secondary: #FFFFFF, 1px #EEEAF4 border, 16px 28px padding, 10px gap */}
          <a
            href="#features"
            className="relative z-10 mt-2 inline-flex h-[54px] w-full items-center justify-center gap-[10px] rounded-full border border-[#EEEAF4] bg-[#FFFFFF] px-[28px] py-[16px] text-[16px] leading-[1.2] font-semibold text-[#1B1530] shadow-sm transition hover:scale-[1.02] hover:bg-white/95 sm:w-auto"
          >
            <span>Get started</span>
            <svg
              className="h-[16px] w-[16px] shrink-0 text-[#1B1530]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 12h14m-6-6 6 6-6 6"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}