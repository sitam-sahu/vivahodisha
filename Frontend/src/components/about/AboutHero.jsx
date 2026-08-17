import { motion } from "framer-motion";
import { ArrowRight, Heart, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const AboutHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=2000&q=80')",
        }}
      />

      {/* Burgundy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3a0d1e]/80 via-[#5b1530]/75 to-[#1d0b12]/90" />

      {/* Decorative Blur */}
      <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-[#d4af37]/20 blur-[120px]" />
      <div className="absolute bottom-10 right-20 h-72 w-72 rounded-full bg-[#7A1F3D]/30 blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-center gap-2 text-sm text-[#F5E6B3]/80"
        >
          <Link
            to="/"
            className="transition hover:text-[#FFD86B]"
          >
            Home
          </Link>

          <span>/</span>

          <span className="text-[#FFD86B] font-medium">
            About
          </span>
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-white/10 backdrop-blur-xl px-5 py-2 text-[#F5E6B3]"
        >
          <Heart
            size={16}
            className="fill-[#d4af37] text-[#d4af37]"
          />

          Odisha's Trusted Wedding Planning Platform
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-10 text-5xl md:text-7xl font-bold leading-tight"
        >
          <span className="text-white">
            Every Beautiful Journey
          </span>

          <br />

          <span className="bg-gradient-to-r from-[#FFD86B] via-[#F4C430] to-[#D4AF37] bg-clip-text text-transparent">
            Begins With The Perfect Plan
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
          className="mx-auto mt-10 max-w-2xl text-lg md:text-xl leading-8 text-gray-200"
        >
          VivahOdisha is a modern wedding planning platform committed to
          transforming dream weddings into unforgettable celebrations across
          Odisha. We connect couples and families with trusted venues,
          decorators, caterers, photographers, DJs, transportation, hotels,
          and other premium wedding services, ensuring every celebration is
          planned seamlessly from beginning to end.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="mt-14 flex flex-col sm:flex-row justify-center gap-5"
        >
          <button
            className="rounded-full bg-gradient-to-r from-[#d4af37] to-[#FFD86B]
            px-8 py-4 font-semibold text-[#4A1028]
            shadow-lg shadow-[#d4af37]/20
            transition-all duration-300
            hover:scale-105 hover:shadow-2xl hover:shadow-[#d4af37]/40"
          >
            Start Your Journey
          </button>

          <button
            className="group flex items-center justify-center gap-2 rounded-full
            border border-[#d4af37]/40
            bg-white/10
            px-8 py-4
            text-white
            backdrop-blur-xl
            transition-all duration-300
            hover:bg-white/20 hover:border-[#FFD86B]"
          >
            Learn More

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          y: [0, 10, 0],
        }}
        transition={{
          delay: 1,
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#F5E6B3]"
      >
        <div className="flex flex-col items-center gap-2 text-sm">
          <span>Scroll to Explore</span>
          <ChevronDown size={24} />
        </div>
      </motion.div>
    </section>
  );
};

export default AboutHero;