import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0] pt-24">

      {/* Hero */}

      <section className="bg-gradient-to-r from-[#5E0017] to-[#800020] py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black text-white"
          >
            Contact Us
          </motion.h1>

          <p className="text-gray-200 text-lg mt-6 max-w-3xl mx-auto">
            We'd love to help you plan your dream wedding. Get in touch with our
            team for bookings, enquiries or wedding planning assistance.
          </p>

        </div>

      </section>

      {/* Contact Section */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">

          {/* Contact Form */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl p-10"
          >

            <h2 className="text-3xl font-bold text-[#5E0017] mb-8">
              Send Us a Message
            </h2>

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-xl px-5 py-4 outline-none focus:border-[#5E0017]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-xl px-5 py-4 outline-none focus:border-[#5E0017]"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-xl px-5 py-4 outline-none focus:border-[#5E0017]"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border rounded-xl px-5 py-4 outline-none focus:border-[#5E0017]"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full border rounded-xl px-5 py-4 outline-none resize-none focus:border-[#5E0017]"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-[#5E0017] text-white py-4 rounded-xl font-semibold hover:bg-[#7A1632] transition"
              >
                Send Message
              </button>

            </form>

          </motion.div>

          {/* Contact Details */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >

            <div className="bg-white rounded-3xl shadow-xl p-8 flex gap-5">

              <div className="w-16 h-16 rounded-full bg-[#5E0017] flex items-center justify-center text-white text-2xl">
                <FaPhoneAlt />
              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#5E0017]">
                  Phone
                </h3>

                <p className="text-gray-600 mt-2">
                  +91 9876543210
                </p>

                <p className="text-gray-600">
                  +91 9123456789
                </p>

              </div>

            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 flex gap-5">

              <div className="w-16 h-16 rounded-full bg-[#5E0017] flex items-center justify-center text-white text-2xl">
                <FaEnvelope />
              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#5E0017]">
                  Email
                </h3>

                <p className="text-gray-600 mt-2">
                  contact@vivahodisha.com
                </p>

                <p className="text-gray-600">
                  support@vivahodisha.com
                </p>

              </div>

            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 flex gap-5">

              <div className="w-16 h-16 rounded-full bg-[#5E0017] flex items-center justify-center text-white text-2xl">
                <FaMapMarkerAlt />
              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#5E0017]">
                  Office
                </h3>

                <p className="text-gray-600 mt-2">
                  Bhubaneswar,
                </p>

                <p className="text-gray-600">
                  Odisha, India
                </p>

              </div>

            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 flex gap-5">

              <div className="w-16 h-16 rounded-full bg-[#5E0017] flex items-center justify-center text-white text-2xl">
                <FaClock />
              </div>

              <div>

                <h3 className="text-2xl font-bold text-[#5E0017]">
                  Working Hours
                </h3>

                <p className="text-gray-600 mt-2">
                  Monday - Saturday
                </p>

                <p className="text-gray-600">
                  9:00 AM - 8:00 PM
                </p>

              </div>

            </div>

            {/* Social */}

            <div className="bg-white rounded-3xl shadow-xl p-8">

              <h3 className="text-2xl font-bold text-[#5E0017] mb-6">
                Follow Us
              </h3>

              <div className="flex gap-5">

                <a
                  href="#"
                  className="w-14 h-14 rounded-full bg-[#5E0017] text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#5E0017] transition"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="#"
                  className="w-14 h-14 rounded-full bg-[#5E0017] text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#5E0017] transition"
                >
                  <FaInstagram />
                </a>

                <a
                  href="#"
                  className="w-14 h-14 rounded-full bg-[#5E0017] text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#5E0017] transition"
                >
                  <FaYoutube />
                </a>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

    </div>
  );
};

export default Contact;