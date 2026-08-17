import { motion } from "framer-motion";
import { HeartHandshake, ShieldCheck, Sparkles, Award } from "lucide-react";

const features = [
  {
    icon: <HeartHandshake className="w-6 h-6 text-[#D4AF37]" />,
    title: "Wedding Planning Excellence",
    description:
      "We believe every successful marriage begins with trust, compatibility, and shared values.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />,
    title: "Trusted Vendors",
    description:
      "Partnering with verified venues and professional wedding service providers across Odisha to ensure quality, reliability, and peace of mind.",
  },
  {
    icon: <Sparkles className="w-6 h-6 text-[#D4AF37]" />,
    title: "Modern Meets Tradition",
    description:
      "Blending Odisha's cultural heritage with modern technology to simplify your matrimonial journey.",
  },
];

const StorySection = () => {
  return (
    <section className="relative overflow-hidden bg-[#FFF9F5] py-28">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#7A1F3D]/10 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
           <div className="group relative overflow-hidden rounded-[2rem] border border-[#D4AF37]/20 shadow-[0_25px_70px_rgba(74,16,40,0.18)]">
    <img
        src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80"
        alt="Couple"
        className="h-[600px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
</div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 right-6 rounded-2xl border border-[#D4AF37]/20 bg-white/90 backdrop-blur-xl p-6 shadow-[0_20px_50px_rgba(74,16,40,0.15)]"
            >
              <div className="flex items-center gap-2">
    <Award className="text-[#D4AF37]" size={22} />

    <h3 className="text-2xl font-bold text-[#7A1F3D]">
        Trusted Across Odisha
    </h3>
</div>
              <p className="text-gray-600 mt-2 text-sm">
                Turning your dream wedding into reality with trusted vendors, elegant planning, and unforgettable celebrations.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-5 py-2 rounded-full bg-[#7A1F3D]/10 text-[#7A1F3D] font-semibold tracking-wide">
              OUR STORY
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-[#4A1028]">
              Crafting Dream Wedding,
              <br />
              <span className="bg-gradient-to-r from-[#7A1F3D] to-[#D4AF37] bg-clip-text text-transparent">
                The Odisha Way
              </span>
            </h2>

            <p className="mt-8 text-lg text-gray-600 leading-8">
              VivahOdisha was created with a simple vision—to make wedding planning across Odisha effortless, elegant, and memorable. Our platform connects couples and families with trusted venues, decorators, caterers, photographers, transportation, hotels, DJs, makeup artists, and other professional wedding services, all in one place.
            </p>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              We believe every wedding deserves thoughtful planning and flawless execution. By combining Odisha's rich cultural traditions with modern technology, we simplify every step of your wedding journey, helping you create unforgettable celebrations with confidence and peace of mind.
            </p>

            {/* Feature Cards */}
            <div className="mt-10 space-y-5">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="group flex items-start gap-4 rounded-2xl border border-[#D4AF37]/20 bg-white/80 backdrop-blur-xl p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-2xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#7A1F3D]/10 group-hover:bg-[#7A1F3D] transition-all duration-300">
                    <div className="group-hover:text-white">
                      {feature.icon}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-[#4A1028]">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-gray-600 leading-7">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;