import { motion } from "framer-motion";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

import aboutImage from "../../assets/images/about.jpg";

function About() {
  return (
    <section
      id="about"
      className="bg-[#0F0F0F] py-28"
    >
      <Container>

        <SectionTitle
          subtitle="Our Story"
          title="Where Tradition Meets Luxury"
          description="VivahOdisha brings together Odisha's rich cultural heritage with modern luxury to create unforgettable weddings tailored to your dreams."
        />

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >

            <img
              src={aboutImage}
              alt="About VivahOdisha"
              className="rounded-[30px] shadow-2xl object-cover w-full h-[650px]"
            />

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >

            <h2 className="font-playfair text-5xl text-white font-bold leading-tight">

              Creating

              <span className="text-[#E6BE8A]">
                {" "}Timeless Memories
              </span>

            </h2>

            <p className="mt-8 text-gray-300 leading-8">

              Every wedding is a once-in-a-lifetime celebration.

              At VivahOdisha we blend elegance, culture,
              creativity and flawless planning to deliver
              memorable experiences from engagement to reception.

            </p>

            <p className="mt-6 text-gray-400 leading-8">

              Whether you dream of a royal palace wedding,
              a beach celebration or an intimate traditional
              ceremony, our experienced planners ensure
              every detail reflects your love story.

            </p>

            <div className="grid grid-cols-2 gap-8 mt-12">

              <div className="glass p-8 rounded-3xl">

                <h3 className="text-[#E6BE8A] text-4xl font-bold">
                  500+
                </h3>

                <p className="mt-2 text-gray-300">
                  Weddings Planned
                </p>

              </div>

              <div className="glass p-8 rounded-3xl">

                <h3 className="text-[#E6BE8A] text-4xl font-bold">
                  100%
                </h3>

                <p className="mt-2 text-gray-300">
                  Happy Couples
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </Container>
    </section>
  );
}

export default About;