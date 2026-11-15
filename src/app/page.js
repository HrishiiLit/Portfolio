import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import CpProfiles from "@/components/sections/CpProfiles";
import Contact from "@/components/sections/Contact";
import CommandPalette from "@/components/ui/CommandPalette";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <CpProfiles />
      <Contact />
      <CommandPalette />
    </>
  );
}
