import Hero from "@/components/sections/Hero";
import PainPoints from "@/components/sections/PainPoints";
import SolutionGrid from "@/components/sections/SolutionGrid";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FooterCTA from "@/components/sections/FooterCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <PainPoints />
      <SolutionGrid />
      <Testimonials />
      <Pricing />
      <FooterCTA />
    </main>
  );
}
