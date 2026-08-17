import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroScroll from "./HeroScroll";

function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[750px] overflow-hidden"
    >
      {/* Background Image */}
      <HeroBackground />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[#0F0F0F] z-10" />

      {/* Decorative Gradient */}
      <div className="absolute top-0 left-0 w-full h-full z-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#800020]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#E6BE8A]/10 rounded-full blur-[150px]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 h-full flex items-center">
        <HeroContent />
      </div>

      {/* Scroll Indicator */}
      <HeroScroll />
    </section>
  );
}

export default Hero;