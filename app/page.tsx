import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import DemoSection from "@/components/DemoSection";
import HowItWorks from "@/components/HowItWorks";
import EvalSummary from "@/components/EvalSummary";
import WorkSection from "@/components/WorkCard";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <DemoSection />
        <HowItWorks />
        <EvalSummary />
        <WorkSection />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
