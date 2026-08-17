import { motion } from "framer-motion";
import {
  ShieldCheck,
  BadgeCheck,
  Search,
  HeartHandshake,
  Smartphone,
  Users,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Wedding Partners",
    description:
      "Work with verified venues and professional wedding vendors to ensure every detail of your special day is handled with care.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Vendors",
    description:
      "Discover trusted decorators, caterers, photographers, makeup artists, DJs, transportation providers, and more across Odisha.",
  },
  {
    icon: Search,
    title: "Smart Vendor Search",
    description:
      "Easily find the perfect wedding services using advanced filters based on location, budget, style, and availability.",
  },
  {
    icon: HeartHandshake,
    title: "Complete Wedding Planning",
    description:
      "Plan every stage of your wedding—from venue booking and décor to catering, entertainment, and guest accommodations—all in one place.",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description:
      "Manage your wedding plans anytime, anywhere with a seamless experience across desktop, tablet, and mobile devices.",
  },
  {
    icon: Users,
    title: "Odisha's Trusted Wedding Platform",
    description:
      "Built to celebrate Odisha's traditions while connecting couples and families with trusted wedding professionals across the state.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#FFF9F5] to-white overflow-hidden">
      {/* Background Blur */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-[140px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#7A1F3D]/10 rounded-full blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-[#7A1F3D]/10 px-5 py-2 text-[#7A1F3D] font-semibold tracking-wide">
            WHY CHOOSE US
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-[#4A1028]">
            Why Thousands Trust
            <br />
            <span className="bg-gradient-to-r from-[#7A1F3D] to-[#D4AF37] bg-clip-text text-transparent">
              VivahOdisha
            </span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 leading-8">
            We combine Odisha's rich traditions with modern technology to provide a trusted, seamless, and memorable wedding planning experience for every couple and family.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-white/80 backdrop-blur-xl p-8 shadow-lg transition-all duration-500 hover:border-[#D4AF37] hover:shadow-2xl"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#7A1F3D]/5 via-transparent to-[#D4AF37]/10 opacity-0 transition duration-500 group-hover:opacity-100" />

                {/* Icon */}
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-[#7A1F3D]/10 transition-all duration-500 group-hover:bg-[#7A1F3D]">
                  <Icon
                    size={30}
                    className="text-[#D4AF37] transition duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <h3 className="relative mt-8 text-2xl font-bold text-[#4A1028]">
                  {feature.title}
                </h3>

                <p className="relative mt-4 text-gray-600 leading-7">
                  {feature.description}
                </p>

                {/* Bottom Line */}
                <div className="relative mt-8 h-1 w-14 rounded-full bg-gradient-to-r from-[#7A1F3D] to-[#D4AF37] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;