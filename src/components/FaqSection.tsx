"use client";

import { useState } from "react";

const FAQS = [
  {
    question: "How do I book a trip?",
    answer:
      "Choose a destination, pick your dates and number of travellers, then confirm your booking. You will get an instant confirmation email with all the details.",
  },
  {
    question: "Can I cancel or change my booking?",
    answer:
      "Yes, most packages include flexible cancellation and date change policies. You can manage your booking directly from your account dashboard.",
  },
  {
    question: "Are flights included in packages?",
    answer:
      "Some packages include round-trip flights while others are land-only so you can book flights separately. Each package clearly lists what is included.",
  },
  {
    question: "Do you offer travel insurance?",
    answer:
      "Yes, you can add comprehensive travel insurance during checkout covering medical emergencies, trip cancellations, and lost baggage.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full bg-white py-[72px] lg:py-[120px]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[32px] px-[20px] lg:gap-[48px] lg:px-[120px]">
        {/* Heading: Fixed 720px on desktop, Gap 16px */}
        <div className="flex w-full flex-col items-center gap-[16px] text-center lg:w-[720px]">
          <p className="text-[14px] leading-[1.2] font-bold tracking-[0.10em] text-[#E8492A] uppercase">
            FAQ
          </p>
          <h2 className="text-[30px] leading-[1.2] font-extrabold tracking-[-0.01em] text-[#1B1530] lg:text-[44px] lg:leading-[1.15] lg:tracking-[-0.015em]">
            Frequently asked questions
          </h2>
          <p className="text-[16px] leading-[1.6] font-normal text-[#4A4560] lg:text-[18px]">
            Everything you need to know before you book.
          </p>
        </div>

        {/* Accordion: Fixed 800px on desktop, Gap 16px */}
        <div className="flex w-full flex-col gap-[16px] lg:w-[800px]">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`rounded-[20px] border transition ${
                  isOpen
                    ? "border-[#FFF3EE] bg-[#FFF3EE]"
                    : "border-[#EEEAF4] bg-white hover:border-[#EEEAF4]/80"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className={`flex w-full items-center justify-between gap-[16px] px-[20px] pt-[20px] text-left lg:pr-[24px] lg:pl-[28px] lg:pt-[24px] ${
                    isOpen ? "pb-[12px]" : "pb-[20px] lg:pb-[24px]"
                  }`}
                >
                  <span className="text-[16px] leading-[1.4] font-semibold tracking-[0em] text-[#1B1530] lg:text-[18px]">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full text-lg leading-none font-medium transition ${
                      isOpen
                        ? "bg-[#E8492A] text-white"
                        : "bg-[#FFF3EE] text-[#E8492A]"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-[20px] pb-[20px] text-[16px] leading-[1.6] font-normal tracking-[0em] text-[#4A4560] lg:pr-[24px] lg:pb-[24px] lg:pl-[28px]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}