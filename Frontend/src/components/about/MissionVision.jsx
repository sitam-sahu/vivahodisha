import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

const MissionVision = () => {
  return (
    <section className="relative overflow-hidden bg-[#FFF9F5] py-24">
      {/* Background Blur */}
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-[#7A1F3D]/10 blur-[140px]" />
      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[140px]" />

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
            OUR PURPOSE
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-[#4A1028]">
            Mission &
            <span className="bg-gradient-to-r from-[#7A1F3D] to-[#D4AF37] bg-clip-text text-transparent">
              {" "}Vision
            </span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-gray-600">
            We are committed to creating unforgettable wedding experiences through trusted vendors, innovative planning, and the timeless traditions of Odisha.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-20 grid gap-10 lg:grid-cols-2">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-white/80 backdrop-blur-xl p-10 shadow-xl transition-all duration-500 hover:border-[#D4AF37] hover:shadow-2xl"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#7A1F3D]/5 via-transparent to-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition duration-500" />

            {/* Icon */}
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-[#7A1F3D] shadow-lg">
              <Target size={38} className="text-[#D4AF37]" />
            </div>

            <h3 className="relative mt-8 text-3xl font-bold text-[#4A1028]">
              Our Mission
            </h3>

            <p className="relative mt-6 text-gray-600 leading-8">
              Our mission is to make wedding planning effortless, elegant, and stress-free by connecting couples and families with trusted wedding vendors and exceptional services across Odisha.
            </p>

            <p className="relative mt-5 text-gray-600 leading-8">
              Through innovative technology, personalized planning, and a commitment to Odisha's rich cultural traditions, we strive to create memorable wedding celebrations that reflect every couple's unique vision and story.
            </p>

            <div className="relative mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-[#7A1F3D] to-[#D4AF37] transition-all duration-500 group-hover:w-full" />
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#7A1F3D] via-[#5A1830] to-[#3A0D1E] p-10 text-white shadow-xl transition-all duration-500 hover:shadow-2xl"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition duration-500" />

            {/* Icon */}
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-[#D4AF37]/20 backdrop-blur-lg border border-[#D4AF37]/40">
              <Eye size={38} className="text-[#D4AF37]" />
            </div>

            <h3 className="relative mt-8 text-3xl font-bold">
              Our Vision
            </h3>

            <p className="relative mt-6 leading-8 text-gray-200">
              Our vision is to become Odisha's leading wedding planning platform, where every couple can effortlessly plan their dream wedding with trusted vendors, personalized services, and seamless coordination.
            </p>

            <p className="relative mt-5 leading-8 text-gray-200">
              By blending innovation with Odisha's timeless wedding traditions, we aim to redefine the wedding planning experience, creating unforgettable celebrations and lasting memories for every family.
            </p>

            <div className="relative mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-[#D4AF37] to-white transition-all duration-500 group-hover:w-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;