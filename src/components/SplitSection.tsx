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
      {/* Container: max 1200px inner content (1440 - 2*120) */}
      <div className="mx-auto max-w-[1440px] px-[20px] lg:px-[120px]">
        {/* Split content: Horizontal on desktop, Gap 80px */}
        <div className="flex flex-col items-center gap-[36px] lg:flex-row lg:items-center lg:gap-[80px]">
          {/* Split image: 560x480, Radius 28px on desktop */}
          <div className="w-full overflow-hidden rounded-[24px] shadow-lg lg:h-[480px] lg:w-[560px] lg:shrink-0 lg:rounded-[28px]">
            <img
              src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80"
              alt="Friends hiking together in the mountains"
              className="h-[280px] w-full object-cover sm:h-[360px] lg:h-full"
            />
          </div>

          {/* Split text: 560px wide, Vertical, Gap 24px */}
          <div className="flex w-full flex-col items-start gap-[24px] lg:w-[560px] lg:shrink-0">
            {/* Heading group: Gap 16px */}
            <div className="flex flex-col gap-[16px]">
              <p className="text-[14px] leading-[1.2] font-bold tracking-[0.10em] text-[#E8492A] uppercase">
                Group Trips
              </p>
              <h2 className="text-[30px] leading-[1.2] font-extrabold tracking-[-0.01em] text-[#1B1530] lg:text-[44px] lg:leading-[1.15] lg:tracking-[-0.015em]">
                Make memories with the people you love
              </h2>
              <p className="text-[16px] leading-[1.6] font-normal text-[#4A4560] lg:text-[18px]">
                Plan group trips without the endless chats. Share itineraries,
                split costs and book together in minutes.
              </p>
            </div>

            {/* List */}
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

            {/* Button / Primary: #E8492A, 194x52, Radius 999px, Padding 16px 28px, Gap 10px, Label 16px SemiBold */}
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