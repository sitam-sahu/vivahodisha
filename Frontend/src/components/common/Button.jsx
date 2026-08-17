import { motion } from "framer-motion";

function Button({
  children,
  variant = "primary",
  type = "button",
  className = "",
  ...props
}) {
  const styles = {
    primary:
      "bg-gradient-to-r from-[#800020] to-[#E6BE8A] text-white shadow-xl hover:shadow-2xl",

    secondary:
      "border-2 border-[#E6BE8A] text-[#E6BE8A] bg-transparent hover:bg-[#E6BE8A] hover:text-[#800020]",
  };

  return (
    <motion.button
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.97,
      }}
      transition={{
        duration: 0.2,
      }}
      type={type}
      className={`
        px-8
        py-3
        rounded-full
        font-poppins
        font-medium
        transition-all
        duration-300
        ${styles[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default Button;