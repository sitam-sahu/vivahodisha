import AboutHero from "../components/about/AboutHero";
import StorySection from "../components/about/StorySection";
import WhyChooseUs from "../components/about/WhyChooseUs";
import MissionVision from "../components/about/MissionVision";
import StatsSection from "../components/about/StatsSection";
import HowItWorks from "../components/about/HowItWorks";
import ValuesSection from "../components/about/ValuesSection";
import TeamSection from "../components/about/TeamSection";
import CTASection from "../components/about/CTASection";

const About = () => {
  return (
    <main className="bg-[#FFF9F5] overflow-hidden">
      <AboutHero />
      <StorySection />
      <WhyChooseUs />
      <MissionVision />
      <StatsSection />
      <HowItWorks />
      <ValuesSection />
      <TeamSection />
      <CTASection />
    </main>
  );
};

export default About;