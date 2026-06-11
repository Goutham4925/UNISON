import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Disciplines from "@/components/Disciplines";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Stats from "@/components/Stats";
import Marquee from "@/components/Marquee";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Disciplines />
        <Process />
        <Projects />
        <Stats />
        <Marquee />
        <CTA />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
