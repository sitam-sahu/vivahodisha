import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="relative overflow-hidden py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#3A0D1E] via-[#5A1830] to-[#7A1F3D]" />

      {/* Decorative Blurs */}
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#D4AF37]/20 blur-[140px]" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-white/5 blur-[140px]" />
      <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-[180px]" />

      {/* Decorative Rings */}
      <div className="absolute top-12 right-16 h-40 w-40 rounded-full border border-[#D4AF37]/10" />
      <div className="absolute bottom-16 left-16 h-52 w-52 rounded-full border border-white/5" />

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-white/10 px-5 py-2 backdrop-blur-xl"
        >
          <Sparkles className="text-[#D4AF37]" size={18} />
          <span className="text-[#F4D77B] font-medium">
            Begin Planning Your Dream Wedding
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-8 text-4xl md:text-6xl font-bold leading-tight text-white"
        >
          Creating Weddings
          <br />

          <span className="bg-gradient-to-r from-[#FFD86B] via-[#F4C430] to-[#D4AF37] bg-clip-text text-transparent">
            That Last Forever
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-300"
        >
          Join couples and families across Odisha who trust VivahOdisha to discover trusted venues, professional vendors, and seamless wedding planning services—all in one place.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          <Link
            to="/register"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFD86B] px-8 py-4 text-lg font-semibold text-[#4A1028] shadow-xl transition-all duration-300 hover:scale-105"
          >
            Create Free Account

            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <Link
            to="/profiles"
            className="group inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/40 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
          >
            <Heart
              size={20}
              className="text-[#D4AF37] transition-transform duration-300 group-hover:scale-110"
            />

            Browse Profiles
          </Link>
        </motion.div>

        {/* Bottom Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 h-[2px] w-40 rounded-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
        />

        {/* Footer Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-sm tracking-wide text-gray-400"
        >
          Trusted • Secure • Made for Odisha
        </motion.p>
      </div>
    </section>
  );
};

export default CTASection;