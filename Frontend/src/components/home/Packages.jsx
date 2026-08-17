import { motion } from "framer-motion";
import { Check } from "lucide-react";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";

const packages = [
  {
    name: "Classic",
    price: "₹2.5L",
    popular: false,
    features: [
      "Venue Decoration",
      "Photography",
      "Basic Catering",
      "Guest Management",
      "Bridal Entry",
    ],
  },
  {
    name: "Royal",
    price: "₹5L",
    popular: true,
    features: [
      "Luxury Decoration",
      "Premium Photography",
      "Multi Cuisine Catering",
      "Entertainment",
      "Hospitality",
    ],
  },
  {
    name: "Maharaja",
    price: "₹9L",
    popular: false,
    features: [
      "Royal Palace Theme",
      "Luxury Catering",
      "Celebrity DJ",
      "Luxury Hospitality",
      "Premium Photography",
    ],
  },
  {
    name: "Destination",
    price: "Custom",
    popular: false,
    features: [
      "Beach Wedding",
      "Resort Booking",
      "Travel Management",
      "Luxury Stay",
      "Complete Planning",
    ],
  },
];

function Packages() {
  return (
    <section
      id="packages"
      className="bg-[#141414] py-28"
    >
      <Container>

        <SectionTitle
          subtitle="Wedding Packages"
          title="Luxury Packages For Every Celebration"
          description="Choose the perfect wedding package designed to make your special day unforgettable."
        />

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

          {packages.map((pkg, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.12,
                duration: .6,
              }}
              whileHover={{
                y: -12,
              }}
              className={`
                relative
                rounded-[30px]
                p-8
                glass
                border
                transition-all
                duration-300
                ${
                  pkg.popular
                    ? "border-[#E6BE8A] scale-105"
                    : "border-[#E6BE8A]/20"
                }
              `}
            >

              {pkg.popular && (

                <div
                  className="
                    absolute
                    top-5
                    right-5
                    bg-gradient-to-r
                    from-[#800020]
                    to-[#E6BE8A]
                    text-white
                    text-xs
                    px-4
                    py-2
                    rounded-full
                  "
                >
                  Most Popular
                </div>

              )}

              <h3
                className="
                  font-playfair
                  text-3xl
                  text-white
                "
              >
                {pkg.name}
              </h3>

              <h2
                className="
                  text-[#E6BE8A]
                  text-5xl
                  font-bold
                  mt-8
                "
              >
                {pkg.price}
              </h2>

              <div className="mt-10 space-y-4">

                {pkg.features.map((feature, i) => (

                  <div
                    key={i}
                    className="flex items-center gap-3"
                  >

                    <Check
                      size={18}
                      className="text-[#E6BE8A]"
                    />

                    <span className="text-gray-300">
                      {feature}
                    </span>

                  </div>

                ))}

              </div>

              <Button
                className="mt-10 w-full"
              >
                Book Now
              </Button>

            </motion.div>

          ))}

        </div>

      </Container>
    </section>
  );
}

export default Packages;