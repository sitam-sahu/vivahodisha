import { motion } from "framer-motion";
import {
  Shield,
  Heart,
  Handshake,
  Sparkles,
} from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Trusted Vendors",
    description:
      "We collaborate with verified venues and experienced wedding professionals to deliver reliable, high-quality services for every celebration.",
  },
  {
    icon: Heart,
    title: "Personalized Experiences",
    description:
      "Every couple has a unique story. We create customized wedding planning experiences that reflect your traditions, style, and dreams.",
  },
  {
    icon: Handshake,
    title: "Excellence in Every Detail",
    description:
      "From the first consultation to the final celebration, we ensure every detail is thoughtfully planned to create unforgettable memories.",
  },
];

const ValuesSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#FFF9F5] py-24">
      {/* Decorative Blur */}
      <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[150px]" />
      <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-[#7A1F3D]/10 blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#7A1F3D]/10 px-5 py-2 text-[#7A1F3D] font-semibold">
            <Sparkles size={18} />
            OUR CORE VALUES
          </div>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-[#4A1028]">
            The Principles That Inspire Every
            <span className="bg-gradient-to-r from-[#7A1F3D] to-[#D4AF37] bg-clip-text text-transparent">
              {" "}
              Celebration
            </span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-gray-600">
            Every unforgettable wedding begins with thoughtful planning, trusted partnerships, and exceptional service. These values guide every celebration we help create across Odisha.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -12,
                }}
                className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-white/80 p-10 backdrop-blur-xl shadow-xl transition-all duration-500 hover:border-[#D4AF37] hover:shadow-2xl"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#7A1F3D]/5 via-transparent to-[#D4AF37]/10 opacity-0 transition duration-500 group-hover:opacity-100" />

                {/* Icon */}
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#7A1F3D]/10 transition-all duration-500 group-hover:bg-[#7A1F3D]">
                  <Icon
                    size={38}
                    className="text-[#D4AF37] transition duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Title */}
                <h3 className="relative mt-8 text-center text-3xl font-bold text-[#4A1028]">
                  {value.title}
                </h3>

                {/* Description */}
                <p className="relative mt-6 text-center leading-8 text-gray-600">
                  {value.description}
                </p>

                {/* Bottom Accent */}
                <div className="mx-auto mt-8 h-1 w-14 rounded-full bg-gradient-to-r from-[#7A1F3D] to-[#D4AF37] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-24 rounded-3xl bg-gradient-to-r from-[#7A1F3D] via-[#5A1830] to-[#3A0D1E] p-12 text-center shadow-2xl"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white">
            "Every Dream Wedding Begins With
            <span className="text-[#D4AF37]"> Perfect Planning, Trusted Partners & Beautiful Memories</span>"
          </h3>

          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-gray-300">
            We are committed to making every celebration seamless by connecting couples and families with trusted wedding professionals, elegant venues, and exceptional services across Odisha.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ValuesSection;