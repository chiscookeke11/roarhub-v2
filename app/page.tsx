import About from "@/components/About";
import Hero from "@/components/Hero";
import OurPillars from "@/components/OurPillars";
import WhoWeAre from "@/components/WhoWeAre";



export default function Home() {
  return (
    <div className="w-full  font-barlow " >

      <Hero />
      <About />
      <WhoWeAre />
      <OurPillars />
    </div>
  )
}