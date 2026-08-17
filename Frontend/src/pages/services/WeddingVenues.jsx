import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";

const WeddingVenues = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      {/* ================= HERO ================= */}
      <section
        className="relative min-h-screen pt-28 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/70"></div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-5xl text-center px-6"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
            Find the Perfect
            <span className="block text-[#D4AF37]">
              Wedding Venue
            </span>

            <span className="block text-3xl md:text-5xl mt-3 font-semibold text-white">
              For Your Forever
            </span>
          </h1>

          <p className="mt-8 text-lg md:text-2xl text-gray-200 leading-relaxed max-w-3xl mx-auto">
            Discover luxury banquet halls, royal palaces, elegant resorts,
            beautiful gardens, and breathtaking destination wedding venues
            across Odisha.
          </p>

          {/* Hero Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">
            {/* Explore Button */}
            <Link
  to="/Venue-listing"
  className="px-8 py-4 rounded-full bg-[#D4AF37] text-[#5E0017] font-semibold text-lg shadow-xl transition duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3"
>
  Explore Venues

  <motion.div
    animate={{ x: [0, 6, 0] }}
    transition={{
      repeat: Infinity,
      duration: 1.5,
    }}
  >
    <FaArrowRight />
  </motion.div>
</Link>

            {/* Contact Button */}
            <button className="px-8 py-4 rounded-full border-2 border-white text-white font-semibold text-lg transition duration-300 hover:bg-white hover:text-[#5E0017] flex items-center justify-center gap-3">
              <FaPhoneAlt />
              Contact Planner
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default WeddingVenues;