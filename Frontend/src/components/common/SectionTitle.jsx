import { motion } from "framer-motion";

function SectionTitle({
  title,
  subtitle,
  description,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.7,
      }}
      className="text-center mb-16"
    >
      <p className="uppercase tracking-[6px] text-[#E6BE8A] text-sm font-semibold mb-3">
        {subtitle}
      </p>

      <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white">
        {title}
      </h2>

      <p className="mt-6 text-gray-300 max-w-3xl mx-auto leading-8 font-poppins">
        {description}
      </p>
    </motion.div>
  );
}

export default SectionTitle;