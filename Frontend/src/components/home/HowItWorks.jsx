import { motion } from "framer-motion";
import {
  CalendarDays,
  ClipboardCheck,
  HeartHandshake,
  PartyPopper,
} from "lucide-react";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const steps = [
  {
    icon: CalendarDays,
    title: "Consultation",
    description:
      "Meet our wedding experts and share your vision, budget and expectations.",
  },
  {
    icon: ClipboardCheck,
    title: "Planning",
    description:
      "We design every detail including venue, décor, catering and entertainment.",
  },
  {
    icon: HeartHandshake,
    title: "Execution",
    description:
      "Our experienced team coordinates every moment so you enjoy a stress-free celebration.",
  },
  {
    icon: PartyPopper,
    title: "Celebrate",
    description:
      "Create unforgettable memories with your loved ones while we handle everything.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[#0F0F0F] py-28"
    >
      <Container>

        <SectionTitle
          subtitle="How It Works"
          title="Your Dream Wedding In Four Simple Steps"
          description="We transform your ideas into unforgettable celebrations through a smooth and transparent planning process."
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.6,
                }}
                className="
                  glass
                  rounded-[30px]
                  p-8
                  text-center
                  relative
                  overflow-hidden
                "
              >

                <div
                  className="
                    absolute
                    top-0
                    left-0
                    h-1
                    w-full
                    bg-gradient-to-r
                    from-[#800020]
                    to-[#E6BE8A]
                  "
                />

                <div
                  className="
                    mx-auto
                    mb-8
                    w-20
                    h-20
                    rounded-full
                    bg-gradient-to-br
                    from-[#800020]
                    to-[#E6BE8A]
                    flex
                    items-center
                    justify-center
                  "
                >
                  <Icon
                    size={34}
                    className="text-white"
                  />
                </div>

                <span
                  className="
                    text-[#E6BE8A]
                    text-sm
                    uppercase
                    tracking-[4px]
                    font-semibold
                  "
                >
                  Step {index + 1}
                </span>

                <h3
                  className="
                    mt-4
                    text-2xl
                    text-white
                    font-playfair
                  "
                >
                  {step.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-gray-300
                    leading-8
                  "
                >
                  {step.description}
                </p>

              </motion.div>
            );

          })}

        </div>

      </Container>
    </section>
  );
}

export default HowItWorks;