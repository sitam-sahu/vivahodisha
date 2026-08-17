import { motion } from "framer-motion";
import {
  Camera,
  UtensilsCrossed,
  Music2,
  Building2,
  Sparkles,
  Car,
} from "lucide-react";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const services = [
  {
    icon: Building2,
    title: "Venue Selection",
    description:
      "Luxury palaces, resorts, beaches and destination venues across Odisha.",
  },
  {
    icon: Sparkles,
    title: "Wedding Decoration",
    description:
      "Royal floral themes, stage decoration and premium lighting experiences.",
  },
  {
    icon: UtensilsCrossed,
    title: "Luxury Catering",
    description:
      "Authentic Odia cuisine together with multi-cuisine premium dining.",
  },
  {
    icon: Camera,
    title: "Photography",
    description:
      "Pre-wedding, cinematic wedding films and candid photography.",
  },
  {
    icon: Music2,
    title: "Entertainment",
    description:
      "DJ, live music, celebrity performances and cultural events.",
  },
  {
    icon: Car,
    title: "Hospitality",
    description:
      "Guest management, luxury transportation and accommodation services.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="bg-[#141414] py-28"
    >
      <Container>

        <SectionTitle
          subtitle="Premium Services"
          title="Everything You Need For Your Dream Wedding"
          description="From planning to celebration, VivahOdisha provides complete wedding management with elegance and perfection."
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.6,
                }}
                whileHover={{
                  y: -10,
                }}
                className="
                  glass
                  rounded-[30px]
                  p-10
                  border
                  border-[#E6BE8A]/20
                  hover:border-[#E6BE8A]
                  transition-all
                  duration-300
                "
              >

                <div
                  className="
                    w-16
                    h-16
                    rounded-2xl
                    bg-gradient-to-br
                    from-[#800020]
                    to-[#E6BE8A]
                    flex
                    items-center
                    justify-center
                    mb-8
                  "
                >
                  <Icon
                    size={30}
                    className="text-white"
                  />
                </div>

                <h3
                  className="
                    text-2xl
                    font-playfair
                    text-white
                    mb-4
                  "
                >
                  {service.title}
                </h3>

                <p
                  className="
                    text-gray-300
                    leading-8
                    font-poppins
                  "
                >
                  {service.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </Container>
    </section>
  );
}

export default Services;