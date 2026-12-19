const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Blog"],
  },
  {
    title: "Support",
    links: ["Help centre", "Cancellation", "Safety", "Contact"],
  },
  {
    title: "Explore",
    links: ["Destinations", "Packages", "Group trips", "Gift cards"],
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="w-full bg-[#1B1530] text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[40px] px-[20px] pt-[56px] pb-[32px] lg:gap-[56px] lg:px-[120px] lg:pt-[80px] lg:pb-[40px]">
        {/* Footer top: Horizontal space-between on desktop (1200px inner width) */}
        <div className="flex flex-col justify-between gap-[40px] lg:flex-row lg:items-start lg:gap-12">
          {/* Brand: Fixed 320px on desktop, Gap 16px */}
          <div className="flex w-full flex-col gap-[16px] lg:w-[320px] lg:shrink-0">
            <p className="text-[26px] leading-[1.2] font-extrabold tracking-[-0.02em] text-[#FFFFFF]">
              Wanderly
            </p>
            <p className="text-[16px] leading-[1.6] font-normal text-[#FFFFFF]/70">
              Handpicked trips and stays for curious travellers.
            </p>
          </div>

          {/* Links: 3 columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:flex lg:items-start lg:gap-[64px]">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-[14px]">
                <h3 className="text-[16px] leading-[1.2] font-semibold tracking-[0em] text-[#FFFFFF]">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-[14px]">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-[16px] leading-[1.6] font-normal tracking-[0em] text-[#FFFFFF]/65 transition hover:text-[#FFFFFF]"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider: 1200px x 1px, #FFFFFF 12% */}
        <div className="h-px w-full bg-[#FFFFFF]/12" />

        {/* Copyright: Body/Small 14px, 150%, #FFFFFF 55% */}
        <p className="text-[14px] leading-[1.5] font-normal tracking-[0em] text-[#FFFFFF]/55">
          © 2026 Wanderly. All rights reserved.
        </p>
      </div>
    </footer>
  );
}