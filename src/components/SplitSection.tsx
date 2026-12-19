const BENEFITS = [
  "Shared trip planner",
  "Split payments easily",
  "Exclusive group discounts",
];

export default function SplitSection() {
  return (
    <section
      id="group-trips"
      className="w-full bg-[#FFF3EE] py-[72px] lg:py-[120px]"
    >
      {/* Responsive padding so text never clips on 1280px–1366px screens */}
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-[120px]">
        <div className="flex flex-col items-center gap-[36px] lg:flex-row lg:items-center lg:gap-12 xl:gap-[80px]">
          {/* Split image: Fluid 50% on laptop, exact 560x480 on xl desktop */}
          <div className="w-full overflow-hidden rounded-[24px] shadow-lg lg:h-[420px] lg:w-1/2 lg:rounded-[28px] xl:h-[480px] xl:w-[560px] xl:shrink-0">
            <img
              src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80"
              alt="Friends hiking together in the mountains"
              className="h-[280px] w-full object-cover sm:h-[360px] lg:h-full"
            />
          </div>

          {/* Split text: Fluid 50% on laptop, exact 560px on xl desktop */}
          <div className="flex w-full flex-col items-start gap-[24px] lg:w-1/2 xl:w-[560px] xl:shrink-0">
            <div className="flex flex-col gap-[16px]">
              <p className="text-[14px] leading-[1.2] font-bold tracking-[0.10em] text-[#E8492A] uppercase">
                Group Trips
              </p>
              <h2 className="text-[30px] leading-[1.2] font-extrabold tracking-[-0.01em] text-[#1B1530] lg:text-[40px] lg:leading-[1.15] lg:tracking-[-0.015em] xl:text-[44px]">
                Make memories with the people you love
              </h2>
              <p className="text-[16px] leading-[1.6] font-normal text-[#4A4560] lg:text-[18px]">
                Plan group trips without the endless chats. Share itineraries,
                split costs and book together in minutes.
              </p>
            </div>

            <ul className="flex w-full flex-col gap-[12px]">
              {BENEFITS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-[12px] text-[16px] leading-[1.2] font-medium text-[#1B1530]"
                >
                  <span className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#E8492A]/15 text-[#E8492A]">
                    <svg
                      className="h-[12px] w-[12px]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#cta"
              className="inline-flex h-[52px] w-full items-center justify-center gap-[10px] rounded-full bg-[#E8492A] px-[28px] py-[16px] text-[16px] leading-[1.2] font-semibold text-white shadow-md shadow-orange-500/20 transition hover:bg-[#d33d20] sm:w-auto"
            >
              Start planning
              <svg
                className="h-4 w-4 shrink-0"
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
          </div>
        </div>
      </div>
    </section>
  );
}