const FEATURES = [
  {
    title: "Curated destinations",
    description:
      "Every place on our list is visited and reviewed by our own travel team.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    title: "Secure booking",
    description:
      "Pay safely and get instant confirmation, with free cancellation on most trips.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    title: "24/7 support",
    description:
      "Our travel experts are one call away, wherever you are in the world.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18.364 5.636A9 9 0 015.636 18.364m12.728-12.728A9 9 0 005.636 18.364m12.728-12.728L12 12m0 0l-6.364 6.364M12 12v8m0-8V4"
        />
      </svg>
    ),
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="w-full bg-white py-[72px] lg:py-[120px]">
      <div className="mx-auto max-w-[1440px] px-[20px] lg:px-[120px]">
        {/* Heading: 720px centered on desktop */}
        <div className="mx-auto flex max-w-[350px] flex-col items-center gap-[12px] text-center lg:max-w-[720px] lg:gap-[16px]">
          <p className="text-[14px] leading-[1.2] font-bold tracking-[0.10em] text-[#E8492A] uppercase">
            Why Wanderly
          </p>
          <h2 className="text-[30px] leading-[1.2] font-extrabold tracking-[-0.01em] text-[#1B1530] lg:text-[44px] lg:leading-[1.15] lg:tracking-[-0.015em]">
            Travel made simple, from start to finish
          </h2>
          <p className="text-[16px] leading-[1.6] font-normal text-[#4A4560]">
            We take care of the details so you can focus on making memories.
          </p>
        </div>

        {/* Cards: Gap 24px, mt 36px mobile / 56px desktop */}
        <div className="mt-[36px] grid grid-cols-1 gap-[24px] md:grid-cols-3 lg:mt-[56px]">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-[16px] rounded-[20px] border border-[#EEEAF4] bg-[#FFFFFF] p-[32px] shadow-[0_4px_20px_rgba(27,21,48,0.04)] transition hover:border-[#E8492A]/30 hover:shadow-[0_8px_28px_rgba(27,21,48,0.08)]"
            >
              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-[#FFF3EE] text-[#E8492A]">
                {feature.icon}
              </div>

              <h3 className="text-[22px] leading-[1.3] font-extrabold tracking-[-0.005em] text-[#1B1530]">
                {feature.title}
              </h3>

              <p className="text-[16px] leading-[1.6] font-normal text-[#4A4560]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}