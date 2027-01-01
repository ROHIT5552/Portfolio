import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { SwabhimanSpotlight } from "@/components/sections/swabhiman-spotlight";
import { NewraShowcase } from "@/components/sections/newra-showcase";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <SwabhimanSpotlight />
      <NewraShowcase />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
    </>
  );
}
