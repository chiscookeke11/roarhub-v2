import About from "@/components/About";
import Hero from "@/components/Hero";
import OurEcosystem from "@/components/OurEcosystem";
import OurPillars from "@/components/OurPillars";
import WhoWeAre from "@/components/WhoWeAre";
import Team from "../components/Team";
import CTASection from "@/components/CTASection";
import Blog from "@/components/Blog";
import ScrollingText from "@/components/ScrollingText";



export default function Home() {
  return (
    <div className="w-full  font-barlow " >

      <Hero />
      <About />
      <WhoWeAre />
      <OurPillars />
      <OurEcosystem />
      <Team />
      <Blog />
      <CTASection />
      <ScrollingText />
    </div>
  )
}