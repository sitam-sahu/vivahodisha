import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaUtensils,
  FaConciergeBell,
  FaGlassCheers,
  FaStar,
} from "react-icons/fa";

const Catering = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      {/* ================= HERO ================= */}
      <section
        className="relative min-h-screen pt-28 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/70"></div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-5xl text-center px-6"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
            Delicious
            <span className="block text-[#D4AF37]">
              Wedding Catering
            </span>

            <span className="block text-3xl md:text-5xl mt-3 font-semibold text-white">
              Crafted For Every Celebration
            </span>
          </h1>

          <p className="mt-8 text-lg md:text-2xl text-gray-200 leading-relaxed max-w-3xl mx-auto">
            Discover Odisha's finest catering services offering traditional,
            multi-cuisine, vegetarian, non-vegetarian, and luxury buffet
            experiences for your special day.
          </p>

          {/* Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">
            <Link
              to="/catering-listing"
              className="px-8 py-4 rounded-full bg-[#D4AF37] text-[#5E0017] font-semibold text-lg shadow-xl transition duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3"
            >
              Explore Catering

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

            <button className="px-8 py-4 rounded-full border-2 border-white text-white font-semibold text-lg transition duration-300 hover:bg-white hover:text-[#5E0017] flex items-center justify-center gap-3">
              <FaPhoneAlt />
              Contact Planner
            </button>
          </div>
        </motion.div>
      </section>

      {/* ================= SERVICES ================= */}

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-[#5E0017]">
              Catering Services We Offer
            </h2>

            <p className="text-gray-600 mt-4">
              Premium food experiences tailored for every wedding celebration.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 transition">
              <FaUtensils className="text-5xl text-[#D4AF37] mx-auto mb-5" />

              <h3 className="text-2xl font-bold text-[#5E0017]">
                Multi Cuisine
              </h3>

              <p className="mt-4 text-gray-600">
                Indian, Chinese, Continental and regional delicacies prepared
                by expert chefs.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 transition">
              <FaGlassCheers className="text-5xl text-[#D4AF37] mx-auto mb-5" />

              <h3 className="text-2xl font-bold text-[#5E0017]">
                Live Counters
              </h3>

              <p className="mt-4 text-gray-600">
                Chaat, BBQ, Mocktails, Desserts and interactive food stations.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 transition">
              <FaConciergeBell className="text-5xl text-[#D4AF37] mx-auto mb-5" />

              <h3 className="text-2xl font-bold text-[#5E0017]">
                Luxury Buffet
              </h3>

              <p className="mt-4 text-gray-600">
                Elegant buffet arrangements with professional serving staff.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= CATEGORIES ================= */}

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#5E0017]">
              Popular Catering Packages
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">

            {[
              "Traditional Odia",
              "Veg Special",
              "Royal Buffet",
              "Premium Multi Cuisine",
            ].map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition"
              >
                <FaStar className="mx-auto text-[#D4AF37] text-4xl mb-4" />

                <h3 className="text-xl font-bold text-[#5E0017]">
                  {item}
                </h3>

                <button className="mt-6 px-6 py-3 rounded-full bg-[#5E0017] text-white hover:bg-[#7A1632] transition">
                  View Menu
                </button>
              </div>
            ))}

          </div>
        </div>
      </section>
    </div>
  );
};

export default Catering;