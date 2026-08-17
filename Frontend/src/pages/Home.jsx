import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Services from "../components/home/Services";
import HowItWorks from "../components/home/HowItWorks";
import Packages from "../components/home/Packages";
import Gallery from "../components/home/Gallery";
import Testimonials from "../components/home/Testimonials";
import FAQ from "../components/home/FAQ";
import Contact from "../components/home/Contact";
import Footer from "../components/home/Footer";

function Home() {
  return (
    <div className="pt-20 overflow-x-hidden">
      <Hero />
      <About />
      <Services />
      <HowItWorks />
      <Packages />
      <Gallery />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default Home;