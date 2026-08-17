import { motion } from "framer-motion";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

import aboutImage from "../../assets/images/about.jpg";
import coupleImage from "../../assets/images/couple.jpg";

const images = [
  {
    image: aboutImage,
    title: "Royal Wedding",
  },
  {
    image: coupleImage,
    title: "Traditional Ceremony",
  },
  {
    image: aboutImage,
    title: "Luxury Decoration",
  },
  {
    image: coupleImage,
    title: "Wedding Celebration",
  },
  {
    image: aboutImage,
    title: "Premium Venue",
  },
  {
    image: coupleImage,
    title: "Memorable Moments",
  },
];

function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-[#0F0F0F] py-28"
    >
      <Container>

        <SectionTitle
          subtitle="Wedding Gallery"
          title="Moments We Cherish Forever"
          description="Every wedding tells a unique story. Explore some of our most beautiful celebrations."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {images.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, scale: .9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * .1,
              }}
              whileHover={{
                scale: 1.03,
              }}
              className="relative overflow-hidden rounded-[28px] group cursor-pointer"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[380px] object-cover transition duration-500 group-hover:scale-110"
              />

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/90
                  via-black/30
                  to-transparent
                  opacity-0
                  group-hover:opacity-100
                  transition
                  duration-500
                "
              />

              <div
                className="
                  absolute
                  bottom-8
                  left-8
                  opacity-0
                  group-hover:opacity-100
                  transition
                  duration-500
                "
              >

                <h3 className="text-white font-playfair text-3xl">
                  {item.title}
                </h3>

                <div className="w-20 h-[2px] bg-[#E6BE8A] mt-3"></div>

              </div>

            </motion.div>

          ))}

        </div>

      </Container>
    </section>
  );
}

export default Gallery;