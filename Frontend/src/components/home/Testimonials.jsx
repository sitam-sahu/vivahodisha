import { motion } from "framer-motion";
import { Star } from "lucide-react";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

import coupleImage from "../../assets/images/couple.jpg";

const testimonials = [
  {
    name: "Rahul & Priya",
    city: "Bhubaneswar",
    image: coupleImage,
    review:
      "VivahOdisha transformed our dream wedding into reality. Every detail was handled perfectly, allowing us to enjoy every moment with our families.",
  },
  {
    name: "Amit & Sneha",
    city: "Cuttack",
    image: coupleImage,
    review:
      "Professional, creative and incredibly supportive. The decoration, food and hospitality exceeded our expectations.",
  },
  {
    name: "Rohan & Ananya",
    city: "Puri",
    image: coupleImage,
    review:
      "Our guests still talk about our wedding. Thank you VivahOdisha for creating memories we'll cherish forever.",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#141414] py-28"
    >
      <Container>

        <SectionTitle
          subtitle="Testimonials"
          title="What Our Happy Couples Say"
          description="Nothing makes us happier than seeing smiles on our couples' faces."
        />

        <div className="grid lg:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * .15,
                duration: .6,
              }}
              whileHover={{
                y: -8,
              }}
              className="glass rounded-[30px] p-8"
            >

              <div className="flex gap-1 mb-6">

                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="#E6BE8A"
                    className="text-[#E6BE8A]"
                  />
                ))}

              </div>

              <p className="text-gray-300 leading-8">
                "{item.review}"
              </p>

              <div className="flex items-center gap-4 mt-8">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover"
                />

                <div>

                  <h3 className="text-white font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-[#E6BE8A] text-sm">
                    {item.city}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </Container>
    </section>
  );
}

export default Testimonials;