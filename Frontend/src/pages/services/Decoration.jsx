import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaPalette,
  FaStar,
  FaLeaf,
  FaGem,
} from "react-icons/fa";

const Decoration = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      {/* Hero Section */}
      <section
        className="relative min-h-screen pt-28 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/70"></div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-5xl text-center px-6"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
            Elegant
            <span className="block text-[#D4AF37]">
              Wedding Decorations
            </span>

            <span className="block text-3xl md:text-5xl mt-3 font-semibold text-white">
              Crafted To Perfection
            </span>
          </h1>

          <p className="mt-8 text-lg md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            From royal stage decorations to floral mandaps and luxury wedding
            themes, discover Odisha's most creative decorators.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">
            <Link
              to="/decoration-listing"
              className="px-8 py-4 rounded-full bg-[#D4AF37] text-[#5E0017] font-semibold text-lg shadow-xl hover:scale-105 transition flex items-center justify-center gap-3"
            >
              Explore Decorations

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

            <button className="px-8 py-4 rounded-full border-2 border-white text-white font-semibold text-lg hover:bg-white hover:text-[#5E0017] transition flex items-center justify-center gap-3">
              <FaPhoneAlt />
              Contact Planner
            </button>
          </div>
        </motion.div>
      </section>

      {/* Why Choose */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-[#5E0017]">
              Why Choose Our Decorators?
            </h2>

            <p className="mt-4 text-gray-600">
              Professional decorators that transform your wedding into a magical celebration.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 duration-300">
              <FaPalette className="text-5xl text-[#D4AF37] mx-auto mb-5" />
              <h3 className="text-2xl font-bold text-[#5E0017]">
                Theme Decoration
              </h3>
              <p className="mt-4 text-gray-600">
                Modern, traditional, royal and destination wedding themes.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 duration-300">
              <FaLeaf className="text-5xl text-[#D4AF37] mx-auto mb-5" />
              <h3 className="text-2xl font-bold text-[#5E0017]">
                Floral Designs
              </h3>
              <p className="mt-4 text-gray-600">
                Premium floral arrangements using fresh flowers and luxury styling.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 duration-300">
              <FaGem className="text-5xl text-[#D4AF37] mx-auto mb-5" />
              <h3 className="text-2xl font-bold text-[#5E0017]">
                Luxury Experience
              </h3>
              <p className="mt-4 text-gray-600">
                Elegant décor designed to create unforgettable wedding memories.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Decoration Styles */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#5E0017]">
              Popular Decoration Styles
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">

            {[
              "Royal Palace",
              "Floral Garden",
              "Traditional Mandap",
              "Luxury Reception",
            ].map((style) => (
              <div
                key={style}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition duration-300 text-center"
              >
                <FaStar className="mx-auto text-[#D4AF37] text-4xl mb-4" />

                <h3 className="text-xl font-bold text-[#5E0017]">
                  {style}
                </h3>

                <button className="mt-6 px-6 py-3 rounded-full bg-[#5E0017] text-white hover:bg-[#7A1632] transition">
                  View Designs
                </button>
              </div>
            ))}

          </div>
        </div>
      </section>
    </div>
  );
};

export default Decoration;