import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaGithub,
  FaQuoteLeft,
  FaCrown,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

// Founder Image
import founder from "../../assets/images/founder.jpg";

const TeamSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#FFF9F5] py-24">
      {/* Background Glow */}
      <div className="absolute -top-32 left-0 h-80 w-80 rounded-full bg-[#7A1F3D]/10 blur-[150px]" />
      <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#7A1F3D]/10 px-5 py-2 font-semibold text-[#7A1F3D]">
            <FaCrown />
            Meet The Founder
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-[#4A1028]">
            The Vision Behind{" "}
            <span className="bg-gradient-to-r from-[#7A1F3D] to-[#D4AF37] bg-clip-text text-transparent">
              VivahOdisha
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Built with passion, innovation, and a commitment to making wedding planning in Odisha seamless, trustworthy, and unforgettable.
          </p>
        </motion.div>

        {/* Founder Card */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-white shadow-2xl"
        >
          <div className="grid lg:grid-cols-2">

            {/* Left */}
            <div className="flex flex-col items-center justify-center bg-gradient-to-br from-[#7A1F3D] via-[#5A1830] to-[#3A0D1E] p-12">

              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                src={founder}
                alt="Sitam Kumar Sahu"
                className="h-64 w-64 rounded-full border-4 border-[#D4AF37] object-cover object-top shadow-[0_0_30px_rgba(212,175,55,0.4)]"
              />

              <h3 className="mt-8 text-3xl font-bold text-white">
                Sitam Kumar Sahu
              </h3>

              <p className="mt-2 text-lg font-medium text-[#D4AF37]">
                Founder & Full Stack Developer
              </p>

              <p className="mt-2 text-sm text-white/70">
                Koraput, Odisha
              </p>

              {/* Social Links */}
              <div className="mt-8 flex gap-5">

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white/10 p-3 text-[#D4AF37] transition duration-300 hover:scale-110 hover:bg-[#D4AF37] hover:text-[#4A1028]"
                >
                  <FaLinkedin size={22} />
                </a>

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white/10 p-3 text-[#D4AF37] transition duration-300 hover:scale-110 hover:bg-[#D4AF37] hover:text-[#4A1028]"
                >
                  <FaGithub size={22} />
                </a>

                <a
                  href="mailto:your@email.com"
                  className="rounded-full bg-white/10 p-3 text-[#D4AF37] transition duration-300 hover:scale-110 hover:bg-[#D4AF37] hover:text-[#4A1028]"
                >
                  <MdEmail size={22} />
                </a>

              </div>
            </div>

            {/* Right */}
            <div className="p-12 lg:p-16">

              <FaQuoteLeft
                size={46}
                className="text-[#D4AF37]"
              />

              <h3 className="mt-6 text-3xl font-bold text-[#4A1028]">
                A Message From the Founder
              </h3>

              <p className="mt-8 text-lg leading-8 text-gray-600">
                Hello! I'm <strong>Sitam Kumar Sahu</strong>, the Founder and
                Full Stack Developer behind <strong>VivahOdisha</strong>.
              </p>

              <p className="mt-6 text-lg leading-8 text-gray-600">
                VivahOdisha was created with one simple vision—to make wedding planning across Odisha seamless, elegant, and stress-free by connecting couples and families with trusted vendors while celebrating our rich culture and traditions.
              </p>

              <p className="mt-6 text-lg leading-8 text-gray-600">
                This project reflects my passion for Full Stack Development and
                my commitment to building meaningful digital solutions that make
                a positive impact on people's lives.
              </p>

              <div className="mt-10 rounded-2xl bg-gradient-to-r from-[#7A1F3D] to-[#D4AF37] p-[1px]">

                <div className="rounded-2xl bg-white p-7">

                  <h4 className="text-xl font-bold text-[#4A1028]">
                    My Vision
                  </h4>

                  <p className="mt-4 leading-8 text-gray-600">
                    "To make VivahOdisha the most trusted wedding planning platform in Odisha by delivering exceptional service, trusted vendors, innovative solutions, and a seamless planning experience for every couple and family."
                  </p>

                </div>

              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default TeamSection;