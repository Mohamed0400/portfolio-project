import { createFileRoute } from "@tanstack/react-router";
import { StarField } from "@/components/portfolio/StarField";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { SkillsHorizontal } from "@/components/portfolio/SkillsHorizontal";
import { ToolBelt } from "@/components/portfolio/ToolBelt";
import { Projects } from "@/components/portfolio/Projects";
import { Creative } from "@/components/portfolio/Creative";
import { CVSection } from "@/components/portfolio/CVSection";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <StarField />
      <Nav />
      <Hero />
      <About />
      <SkillsHorizontal />
      <ToolBelt />
      <Projects />
      <Creative />
      <CVSection />
      <Contact />
    </main>
  );
}
