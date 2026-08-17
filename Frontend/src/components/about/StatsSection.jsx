import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  Users,
  HeartHandshake,
  ShieldCheck,
  MapPinned,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    number: 10000,
    suffix: "+",
    title: "Happy Couples",
    description: "Helping couples create unforgettable wedding celebrations.",
  },
  {
    icon: HeartHandshake,
    number: 2500,
    suffix: "+",
    title: "Weddings Planned",
    description: "Successfully planned with trusted vendors and seamless coordination.",
  },
  {
    icon: ShieldCheck,
    number: 100,
    suffix: "%",
    title: "Verified Vendors",
    description: "Partnering with trusted venues and professional wedding experts.",
  },
  {
    icon: MapPinned,
    number: 30,
    suffix: "+",
    title: "Districts Covered",
    description: "Connecting couples with premium wedding services across Odisha.",
  },
];

const StatsSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-24 bg-gradient-to-br from-[#3A0D1E] via-[#5A1830] to-[#7A1F3D]"
    >
      {/* Decorative Glow */}
      <div className="absolute top-0 left-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-white/5 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-[#D4AF37]/20 px-5 py-2 text-[#F4D77B] font-semibold tracking-wide border border-[#D4AF37]/30">
            OUR IMPACT
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white">
            Numbers That Reflect 
            <span className="bg-gradient-to-r from-[#FFD86B] to-[#D4AF37] bg-clip-text text-transparent">
              {" "}
              Excellence
            </span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-gray-300">
            Every successful wedding we help plan reflects our commitment to delivering exceptional experiences, trusted vendors, and unforgettable celebrations across Odisha.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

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
                  y: -10,
                  scale: 1.03,
                }}
                className="group rounded-3xl border border-[#D4AF37]/20 bg-white/10 backdrop-blur-xl p-8 text-center shadow-xl transition-all duration-500 hover:border-[#D4AF37]/60"
              >
                {/* Icon */}
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#D4AF37]/15 transition duration-500 group-hover:bg-[#D4AF37]">
                  <Icon
                    size={38}
                    className="text-[#D4AF37] transition duration-500 group-hover:text-[#4A1028]"
                  />
                </div>

                {/* Number */}
                <h3 className="mt-8 text-5xl font-bold text-white">
                  {inView ? (
                    <CountUp
                      end={item.number}
                      duration={2.5}
                      separator=","
                    />
                  ) : (
                    0
                  )}
                  <span className="text-[#D4AF37]">{item.suffix}</span>
                </h3>

                {/* Title */}
                <h4 className="mt-4 text-2xl font-semibold text-white">
                  {item.title}
                </h4>

                {/* Description */}
                <p className="mt-4 leading-7 text-gray-300">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="mx-auto mt-8 h-1 w-14 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFD86B] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;