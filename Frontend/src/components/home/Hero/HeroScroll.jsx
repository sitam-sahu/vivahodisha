import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

function HeroScroll() {
  return (
    <motion.div
      animate={{
        y: [0, 12, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 1.8,
      }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30"
    >
      <div className="w-10 h-16 rounded-full border-2 border-[#E6BE8A] flex justify-center items-start p-2">

        <motion.div
          animate={{
            y: [0, 18, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
        >
          <ChevronDown
            size={18}
            className="text-[#E6BE8A]"
          />
        </motion.div>

      </div>
    </motion.div>
  );
}

export default HeroScroll;