import {
  Hero,
  About,
  Experience,
  Projects,
  Skills,
  Contact,
} from "@/components/sections";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}
