import { GiBigDiamondRing } from "react-icons/gi";
import { motion } from "framer-motion";
import {
  Calendar,
  Store,
  CreditCard,
} from "lucide-react";

const steps = [
  {
    id: "01",
    icon: Calendar,
    title: "Tell Us Your Dream Wedding",
    description:
      "Share your wedding vision, budget, preferred location, and style so we can personalize your planning experience.",
  },
  {
    id: "02",
    icon: Store,
    title: "Discover Premium Vendors",
    description:
      "Explore Odisha's trusted venues, decorators, caterers, photographers, makeup artists, entertainment, and more.",
  },
  {
    id: "03",
    icon: CreditCard,
    title: "Book With Confidence",
    description:
      "Compare services, view portfolios and reviews, and secure the perfect vendors for your special day.",
  },
  {
    id: "04",
    icon: GiBigDiamondRing,
    title: "Enjoy Your Celebration",
    description:
      "Celebrate with confidence while experienced professionals handle every detail, creating unforgettable memories.",
  },
];

const HowItWorks = () => {
  return (
    <section className="relative overflow-hidden bg-[#FFF9F5] py-24">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#7A1F3D]/10 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-[#7A1F3D]/10 px-5 py-2 font-semibold tracking-wide text-[#7A1F3D]">
            HOW IT WORKS
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-[#4A1028]">
            Plan Your Dream Wedding
            <span className="bg-gradient-to-r from-[#7A1F3D] to-[#D4AF37] bg-clip-text text-transparent">
              {" "}
              In 4 Simple Steps
            </span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-gray-600">
            VivahOdisha simplifies wedding planning by connecting couples and families with trusted vendors and exceptional services across Odisha.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-24">
          {/* Desktop Connecting Line */}
          <div className="absolute top-12 left-[12%] right-[12%] hidden lg:block h-1 bg-gradient-to-r from-[#7A1F3D] via-[#D4AF37] to-[#7A1F3D]" />

          <div className="grid gap-12 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    y: -10,
                  }}
                  className="group relative text-center"
                >
                  {/* Step Number */}
                  <div className="absolute -top-5 right-6 text-6xl font-extrabold text-[#D4AF37]/15">
                    {step.id}
                  </div>

                  {/* Circle */}
                  <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#D4AF37]/40 bg-white shadow-xl transition-all duration-500 group-hover:border-[#D4AF37] group-hover:bg-[#7A1F3D]">
                    <Icon
                      size={40}
                      className="text-[#7A1F3D] transition duration-500 group-hover:text-[#D4AF37]"
                    />
                  </div>

                  {/* Card */}
                  <div className="mt-8 rounded-3xl border border-[#D4AF37]/20 bg-white/80 p-8 backdrop-blur-xl shadow-lg transition-all duration-500 group-hover:-translate-y-2 group-hover:border-[#D4AF37] group-hover:shadow-2xl">
                    <h3 className="text-2xl font-bold text-[#4A1028]">
                      {step.title}
                    </h3>

                    <p className="mt-5 leading-7 text-gray-600">
                      {step.description}
                    </p>

                    {/* Bottom Line */}
                    <div className="mx-auto mt-8 h-1 w-14 rounded-full bg-gradient-to-r from-[#7A1F3D] to-[#D4AF37] transition-all duration-500 group-hover:w-full" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;