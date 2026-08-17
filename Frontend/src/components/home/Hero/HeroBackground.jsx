import { motion } from "framer-motion";
import heroImage from "../../../assets/images/hero/hero.jpg";

function HeroBackground() {
  return (
    <motion.div
      initial={{ scale: 1.15 }}
      animate={{ scale: 1 }}
      transition={{
        duration: 2,
        ease: "easeOut",
      }}
      className="absolute inset-0"
    >
      <img
        src={heroImage}
        alt="VivahOdisha"
        className="w-full h-full object-cover"
      />

      {/* Burgundy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-[#800020]/45 to-black/70"></div>

      {/* Gold Glow */}
      <div className="absolute -top-60 -right-60 w-[700px] h-[700px] rounded-full bg-[#E6BE8A]/10 blur-[160px]"></div>

      {/* Burgundy Glow */}
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#800020]/20 blur-[150px]"></div>
    </motion.div>
  );
}

export default HeroBackground;