import { motion } from "framer-motion";
import Container from "../../common/Container";
import HeroButtons from "./HeroButtons";

function HeroContent() {
  return (
    <Container className="relative z-20 h-screen flex items-center">
      <div className="max-w-4xl">

        <motion.span
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-block mb-6 px-5 py-2 rounded-full border border-[#E6BE8A]/40 bg-white/10 backdrop-blur-md text-[#E6BE8A] uppercase tracking-[5px] text-xs md:text-sm font-semibold"
        >
          Odisha's Luxury Wedding Planner
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-playfair font-bold text-white leading-[1.05]
                     text-5xl
                     sm:text-6xl
                     md:text-7xl
                     lg:text-8xl"
        >
          Celebrate Love.
          <br />

          <span className="text-[#E6BE8A]">
            Celebrate Forever.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-8 max-w-2xl text-gray-200 leading-8
                     text-base
                     md:text-lg
                     font-poppins"
        >
          VivahOdisha creates unforgettable wedding experiences inspired by
          Odisha's rich heritage, royal elegance and modern luxury. From
          venue selection to your final celebration, we craft every detail
          with perfection.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <HeroButtons />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-3 gap-10 max-w-xl"
        >

          <div>
            <h2 className="text-[#E6BE8A] text-3xl md:text-4xl font-bold">
              500+
            </h2>

            <p className="text-gray-300 mt-2 text-sm font-poppins">
              Weddings Planned
            </p>
          </div>

          <div>
            <h2 className="text-[#E6BE8A] text-3xl md:text-4xl font-bold">
              12+
            </h2>

            <p className="text-gray-300 mt-2 text-sm font-poppins">
              Premium Cities
            </p>
          </div>

          <div>
            <h2 className="text-[#E6BE8A] text-3xl md:text-4xl font-bold">
              100%
            </h2>

            <p className="text-gray-300 mt-2 text-sm font-poppins">
              Happy Couples
            </p>
          </div>

        </motion.div>

      </div>
    </Container>
  );
}

export default HeroContent;