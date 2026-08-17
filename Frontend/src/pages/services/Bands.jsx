import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaMusic,
  FaDrum,
  FaCompactDisc,
  FaStar,
} from "react-icons/fa";

const Bands = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0]">

      {/* Hero Section */}
      <section
        className="relative min-h-screen pt-28 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1600&q=80')",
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
            Wedding
            <span className="block text-[#D4AF37]">
              Bands & DJs
            </span>

            <span className="block text-3xl md:text-5xl mt-3 font-semibold text-white">
              Make Every Celebration Unforgettable
            </span>
          </h1>

          <p className="mt-8 text-lg md:text-2xl text-gray-200 leading-relaxed max-w-3xl mx-auto">
            Hire professional DJs, wedding bands, live musicians and sound
            systems to create an unforgettable wedding celebration.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">

            <Link
              to="/bands-listing"
              className="px-8 py-4 rounded-full bg-[#D4AF37] text-[#5E0017] font-semibold text-lg shadow-xl hover:scale-105 transition flex items-center justify-center gap-3"
            >
              Explore Bands

              <motion.div
                animate={{ x: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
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

      {/* Services */}

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-[#5E0017]">
              Entertainment Services
            </h2>

            <p className="mt-4 text-gray-600">
              Bring energy and excitement to every wedding event.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 transition">
              <FaMusic className="text-5xl text-[#D4AF37] mx-auto mb-5" />

              <h3 className="text-2xl font-bold text-[#5E0017]">
                Professional DJs
              </h3>

              <p className="mt-4 text-gray-600">
                High-energy DJs with premium sound systems and lighting.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 transition">
              <FaDrum className="text-5xl text-[#D4AF37] mx-auto mb-5" />

              <h3 className="text-2xl font-bold text-[#5E0017]">
                Wedding Bands
              </h3>

              <p className="mt-4 text-gray-600">
                Traditional and modern bands for baraat and wedding events.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 text-center hover:-translate-y-2 transition">
              <FaCompactDisc className="text-5xl text-[#D4AF37] mx-auto mb-5" />

              <h3 className="text-2xl font-bold text-[#5E0017]">
                Live Music
              </h3>

              <p className="mt-4 text-gray-600">
                Live singers, instrumentalists and orchestra performances.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Packages */}

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#5E0017]">
              Popular Entertainment Packages
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">

            {[
              "DJ Night",
              "Wedding Band",
              "Live Orchestra",
              "Premium DJ & Lights",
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
                  Explore
                </button>
              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
};

export default Bands;