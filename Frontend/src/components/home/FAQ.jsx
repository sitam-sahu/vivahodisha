import { useState } from "react";
import { ChevronDown } from "lucide-react";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const faqs = [
  {
    question: "How early should I book my wedding planner?",
    answer:
      "We recommend booking at least 6–12 months before your wedding to ensure the best venues and vendors are available.",
  },
  {
    question: "Do you organize destination weddings?",
    answer:
      "Yes. We organize destination weddings across Odisha including beaches, resorts and heritage venues.",
  },
  {
    question: "Can I customize my wedding package?",
    answer:
      "Absolutely. Every wedding is unique, and we tailor every package according to your budget and requirements.",
  },
  {
    question: "Do you provide photography and videography?",
    answer:
      "Yes. We work with professional photographers and cinematographers to capture every memorable moment.",
  },
];

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className="bg-[#0F0F0F] py-28"
    >
      <Container>

        <SectionTitle
          subtitle="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know before planning your dream wedding."
        />

        <div className="max-w-4xl mx-auto space-y-5">

          {faqs.map((faq, index) => (

            <div
              key={index}
              className="glass rounded-3xl overflow-hidden"
            >

              <button
                onClick={() =>
                  setOpen(open === index ? -1 : index)
                }
                className="w-full flex justify-between items-center p-6 text-left"
              >

                <h3 className="text-white text-lg font-semibold">
                  {faq.question}
                </h3>

                <ChevronDown
                  className={`text-[#E6BE8A] transition-transform ${
                    open === index ? "rotate-180" : ""
                  }`}
                />

              </button>

              {open === index && (

                <div className="px-6 pb-6 text-gray-300 leading-8">

                  {faq.answer}

                </div>

              )}

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
}

export default FAQ;