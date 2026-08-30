import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import EnterpriseFit from "@/components/EnterpriseFit";
import Proof from "@/components/Proof";
import WorkSection from "@/components/WorkCard";
import DemoSection from "@/components/DemoSection";
import HowItWorks from "@/components/HowItWorks";
import EvalSummary from "@/components/EvalSummary";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <EnterpriseFit />
        <Proof />
        <WorkSection />
        <DemoSection />
        <HowItWorks />
        <EvalSummary />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
